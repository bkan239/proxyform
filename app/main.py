"""ProxyForm — FastAPI app: pages, API, Twilio webhook, SSE theater stream."""
import asyncio
import json

from fastapi import FastAPI, Form, Request
from fastapi.responses import (FileResponse, JSONResponse, PlainTextResponse,
                               StreamingResponse)
from fastapi.staticfiles import StaticFiles

from . import agents, llm, transport
from .company import COMPANY
from .store import SESSIONS, USERS, create_session, create_user, user_by_token

app = FastAPI(title="ProxyForm")


# ------------------------------------------------------------------- pages

def _page(name: str):
    return FileResponse(f"static/{name}.html")

@app.get("/")
async def index():
    return _page("index")

@app.get("/apply")
async def apply_page():
    return _page("apply")

@app.get("/theater")
async def theater_page():
    return _page("theater")

@app.get("/phone")
async def phone_page():
    return _page("phone")


# --------------------------------------------------------------------- api

@app.post("/api/register")
async def register(body: dict):
    phone = str(body.get("phone", "")).strip()
    if not phone:
        return JSONResponse({"error": "phone required"}, status_code=400)
    existed = phone in USERS
    user = create_user(phone)
    if not existed:
        await transport.send_to_user(
            user,
            f"Hey, I'm your ProxyForm agent. 👋 From now on, I fill forms so you don't.\n\n"
            f"Your token: {user.token}\n\n"
            "Tell me about yourself (just write or paste anything — I'll remember it forever).")
    return {"phone": phone, "token": user.token,
            "whatsapp": "twilio" if transport.twilio_enabled else "simulated"}


@app.post("/api/apply")
async def apply(body: dict):
    token = str(body.get("token", "")).strip()
    user = user_by_token(token)
    if not user:
        return JSONResponse({"error": "unknown token"}, status_code=404)
    session = create_session(user, COMPANY["id"])
    asyncio.create_task(agents.run_session(session))
    return {"session": session.sid}


@app.get("/api/events/{sid}")
async def events(sid: str):
    session = SESSIONS.get(sid)
    if not session:
        return JSONResponse({"error": "unknown session"}, status_code=404)

    async def stream():
        i = 0
        while True:
            async with session.cond:
                while i >= len(session.events):
                    try:
                        await asyncio.wait_for(session.cond.wait(), timeout=15)
                    except asyncio.TimeoutError:
                        break
                new = session.events[i:]
                i = len(session.events)
            for ev in new:
                yield f"data: {json.dumps(ev)}\n\n"
                if ev.get("type") == "done":
                    return
            if not new:
                yield ": keepalive\n\n"

    return StreamingResponse(stream(), media_type="text/event-stream",
                             headers={"Cache-Control": "no-cache"})


# --------------------------------------------- inbound messages (both paths)

async def _handle_incoming(phone: str, text: str):
    user = USERS.get(phone)
    if not user:
        return "No account for this number — register at the ProxyForm page first."
    user.feed_add("user", text)
    if user.pending_reply and not user.pending_reply.done():
        user.pending_reply.set_result(text)
        return None  # the session loop responds
    reply = await agents.ingest_user_message(user, text)
    await transport.send_to_user(user, reply)
    return None


@app.post("/webhook/twilio")
async def twilio_webhook(From: str = Form(""), Body: str = Form("")):
    phone = From.replace("whatsapp:", "")
    await _handle_incoming(phone, Body)
    return PlainTextResponse(
        '<?xml version="1.0" encoding="UTF-8"?><Response></Response>',
        media_type="application/xml")


@app.post("/api/phone/send")
async def phone_send(body: dict):
    phone = str(body.get("phone", "")).strip()
    text = str(body.get("text", "")).strip()
    if not phone or not text:
        return JSONResponse({"error": "phone and text required"}, status_code=400)
    err = await _handle_incoming(phone, text)
    return {"ok": err is None, "error": err}


@app.get("/api/phone/feed")
async def phone_feed(phone: str):
    user = USERS.get(phone)
    return {"feed": user.feed if user else [], "registered": user is not None}


@app.get("/api/wiki")
async def wiki(phone: str):
    user = USERS.get(phone)
    return {"wiki": user.wiki if user else []}


@app.get("/api/status")
async def status():
    return {"llm": llm.enabled, "model": llm.MODEL,
            "twilio": transport.twilio_enabled,
            "users": len(USERS), "sessions": len(SESSIONS)}


app.mount("/out", StaticFiles(directory="out", check_dir=False), name="out")
app.mount("/static", StaticFiles(directory="static"), name="static")
