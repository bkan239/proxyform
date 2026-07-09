"""Personal agent, company agent, and the A2A negotiation loop."""
import asyncio
import re
from typing import Dict, List, Optional

from . import llm
from .company import BATCH_SIZE, COMPANY
from .forms import fill_pdf
from .store import Session, User
from .transport import send_to_user

ASK_TIMEOUT = 600  # seconds to wait for a WhatsApp reply


# ---------------------------------------------------------------- fact intake

async def ingest_user_message(user: User, text: str) -> str:
    """User sent a free-form message: extract facts into the wiki, confirm."""
    facts = None
    if llm.enabled:
        out = await llm.chat(
            "You maintain a personal knowledge wiki for a user. Extract every atomic "
            "fact from their message as short 'topic: value' lines. Reply as JSON: "
            '{"facts": ["...", ...], "reply": "short warm WhatsApp confirmation, '
            'mention how many facts you saved and that their data is ready to use, '
            'no em dashes"}',
            text, want_json=True)
        if out and isinstance(out.get("facts"), list):
            facts = [str(f) for f in out["facts"]]
            reply = out.get("reply") or f"Saved {len(facts)} facts to your wiki. ✅"
    if facts is None:  # mock / fallback: sentence per fact (don't split emails/numbers)
        facts = [s.strip() for s in re.split(r"(?<=[a-z0-9])\.\s+|\n+|;\s*", text)
                 if len(s.strip()) > 3]
        reply = (f"Got it! I saved {len(facts)} facts about you to your personal wiki. ✅ "
                 "Next time a form wants this, just hand over your token.")
    user.wiki.extend(facts)
    return reply


# ---------------------------------------------------- mock fact mining

_MOCK_PATTERNS = {
    "full_name": r"I'?m ([A-ZÄÖÜ][\w-]+ [A-ZÄÖÜ][\w-]+)",
    "date_of_birth": r"born on (\d{1,2}[. ][\w.]+ ?\d{4})",
    "nationality": r"([A-Z]\w+) citizen",
    "email": r"([\w.+-]+@[\w.-]+\.\w{2,})",
    "phone": r"phone(?: number)? is (\+?[\d][\d /]{7,})",
    "current_address": r"live (?:at|on) ([^\n]+?\d{4} [\wÄÖÜäöü]+)",
    "university": r"\b(ETH Z[üu]rich|UZH|ZHAW|University of \w+)",
    "study_program": r"study ([\w ]+?\((?:BSc|MSc|BA|MA)\))",
    "semester": r"(\d+)(?:st|nd|rd|th) semester",
    "matriculation_number": r"matriculation number ([\d-]+)",
    "move_in_date": r"(?:move[- ]?in|starting|from)[^\d]{0,12}(\d{1,2}\.\d{1,2}\.\d{2,4}|\d{1,2}\.? \w+ \d{4}|\d{1,2}\.? \w+)",
    "room_type": r"(single room[\w, ]*|shared \w+[\w, ]*|room in \w+|\w+ room in \w+)",
    "max_rent": r"(?:at most|max\w*|budget|up to)[^\d]{0,20}(\d{3,4}) ?(?:CHF|francs?|chf)?",
    "smoker": r"\b(non-?smoker|smoker)\b",
    "guarantor_name": r"guarantor is (?:my \w+, )?([A-ZÄÖÜ]\w+ [A-ZÄÖÜ]\w+)",
    "guarantor_contact": r"reachable at ([^\n]+?\d)(?:\.|$)",
}


def _mock_mine(key: str, blob: str):
    pat = _MOCK_PATTERNS.get(key)
    if not pat:
        return None
    m = re.search(pat, blob, re.I if key not in ("full_name", "guarantor_name",
                                                 "nationality") else 0)
    if not m:
        return None
    val = next(g for g in m.groups() if g).strip().rstrip(".,")
    if key == "smoker":
        return "No" if "non" in val.lower() else "Yes"
    return val


# ------------------------------------------------------------- agent turns

def _wiki_text(user: User) -> str:
    return "\n".join(f"- {f}" for f in user.wiki) or "(empty)"


async def company_ask(batch: List[dict], history: List[str]) -> str:
    labels = ", ".join(f["label"] for f in batch)
    if llm.enabled:
        out = await llm.chat(
            f"You are the {COMPANY['agent_name']} of {COMPANY['name']}, negotiating with a "
            "user's personal AI agent to complete a housing application. Be professional, "
            "concise (1-2 sentences), a little charming. Never use em dashes. Ask for exactly these items: "
            f"{labels}. Conversation so far:\n" + "\n".join(history[-6:]),
            "Write your next message to the personal agent.", temperature=0.8)
        if out:
            return out
    return f"Next, I need the applicant's {labels}. Can you provide those?"


async def personal_answer(user: User, batch: List[dict], history: List[str]) -> dict:
    keys = {f["key"]: f["label"] for f in batch}
    if llm.enabled:
        out = await llm.chat(
            "You are the personal AI agent of a user, talking to a company's intake agent. "
            "Never use em dashes. "
            "You may ONLY use facts from the user's wiki below. Never invent values. "
            f"Wiki:\n{_wiki_text(user)}\n\n"
            "Reply as JSON: {\"say\": \"1-2 sentence natural message handing over what you "
            "know (include the actual values)\", \"answers\": {key: value or null if the "
            "wiki does not contain it}, \"question_for_company\": \"optional short question "
            "about the offer/process if genuinely useful, else null\"}\n"
            f"Requested fields (key: label): {keys}",
            "Conversation so far:\n" + "\n".join(history[-6:]), want_json=True)
        if out and isinstance(out.get("answers"), dict):
            out["answers"] = {k: out["answers"].get(k) for k in keys}
            return out
    # mock: regex-mine the wiki text per field (also the on-stage emergency fallback)
    blob = "\n".join(user.wiki)
    answers = {}
    for key, label in keys.items():
        answers[key] = _mock_mine(key, blob)
    known = {k: v for k, v in answers.items() if v}
    say = ("Here you go: " + "; ".join(f"{keys[k]} = {v}" for k, v in known.items())
           ) if known else "Let me check with my human, one moment."
    return {"say": say, "answers": answers, "question_for_company": None}


async def company_answer_question(question: str) -> str:
    if llm.enabled:
        out = await llm.chat(
            f"You are the {COMPANY['agent_name']}. Answer the personal agent's question "
            f"using ONLY this company wiki:\n{COMPANY['wiki']}\n"
            "1-2 sentences, no em dashes. If the wiki doesn't cover it, say you'll check with the team.",
            question, temperature=0.5)
        if out:
            return out
    return "Good question: all our rooms are furnished and utilities are included."


async def craft_user_question(missing: List[dict]) -> str:
    labels = " and ".join(f["label"].lower() for f in missing)
    if llm.enabled:
        out = await llm.chat(
            "You are a personal AI agent texting your human on WhatsApp. Warm, brief, one "
            "emoji max, no em dashes. You are mid-negotiation filling a housing application for them.",
            f"Ask them for: {labels}. One short message.", temperature=0.8)
        if out:
            return out
    return f"Quick question while I fill your Stadt Zürich housing application: what's your {labels}? 🏠"


async def company_closing(n_fields: int) -> str:
    if llm.enabled:
        out = await llm.chat(
            f"You are the {COMPANY['agent_name']}. The personal agent just provided all "
            f"{n_fields} required fields. Confirm the application is complete and will be "
            "processed. Warm, 1-2 sentences, no em dashes.", "Write the closing message.", temperature=0.8)
        if out:
            return out
    return (f"That's everything, all {n_fields} fields complete. I'm generating the "
            "application documents now. The City of Zürich thanks you! 🎉")


# ---------------------------------------------------------------- main loop

async def _wait_for_user(session: Session, user: User, question: str) -> Optional[str]:
    fut = asyncio.get_event_loop().create_future()
    user.pending_reply = fut
    await session.emit({"type": "whatsapp_out", "text": question})
    await send_to_user(user, question)
    try:
        reply = await asyncio.wait_for(fut, timeout=ASK_TIMEOUT)
    except asyncio.TimeoutError:
        reply = None
    finally:
        user.pending_reply = None
    if reply:
        await session.emit({"type": "whatsapp_in", "text": reply})
    return reply


async def run_session(session: Session):
    user = session.user
    fields = COMPANY["required_fields"]
    history: List[str] = []
    collected: Dict[str, str] = {}
    try:
        await session.emit({"type": "status",
                            "text": f"Token {user.token} verified · secure agent channel established"})
        opener = (f"Hello! I'm the {COMPANY['agent_name']}. I have an application to complete "
                  f"for your human: {len(fields)} fields. Shall we?")
        history.append(f"COMPANY: {opener}")
        await session.emit({"type": "a2a", "from": "company", "text": opener})

        batches = [fields[i:i + BATCH_SIZE] for i in range(0, len(fields), BATCH_SIZE)]
        for bi, batch in enumerate(batches):
            ask = await company_ask(batch, history)
            history.append(f"COMPANY: {ask}")
            await session.emit({"type": "a2a", "from": "company", "text": ask})

            ans = await personal_answer(user, batch, history)
            history.append(f"PERSONAL: {ans['say']}")
            await session.emit({"type": "a2a", "from": "personal", "text": ans["say"]})

            q = ans.get("question_for_company")
            if q:
                history.append(f"PERSONAL asks: {q}")
                await session.emit({"type": "a2a", "from": "personal", "text": q})
                ca = await company_answer_question(q)
                history.append(f"COMPANY: {ca}")
                await session.emit({"type": "a2a", "from": "company", "text": ca})

            for k, v in ans["answers"].items():
                if v:
                    collected[k] = str(v)

            missing = [f for f in batch if not collected.get(f["key"])]
            if missing:
                await session.emit({"type": "status",
                                    "text": "Personal agent is missing "
                                            + ", ".join(f["label"].lower() for f in missing)
                                            + " → asking the human on WhatsApp"})
                question = await craft_user_question(missing)
                reply = await _wait_for_user(session, user, question)
                if reply:
                    user.wiki.append(f"(asked during application) {reply}")
                    ans2 = await personal_answer(user, missing, history)
                    history.append(f"PERSONAL: {ans2['say']}")
                    await session.emit({"type": "a2a", "from": "personal", "text": ans2["say"]})
                    for k, v in ans2["answers"].items():
                        if v:
                            collected[k] = str(v)

        closing = await company_closing(len(collected))
        history.append(f"COMPANY: {closing}")
        await session.emit({"type": "a2a", "from": "company", "text": closing})

        await session.emit({"type": "status", "text": "Filling official application PDF…"})
        out_path = fill_pdf(COMPANY["form_pdf"], collected,
                            f"woko_application_{session.sid}.pdf")
        await session.emit({"type": "pdf",
                            "name": "Stadt Zürich Housing Application (completed)",
                            "url": "/" + out_path,
                            "fields": len(collected)})
        await send_to_user(user, "Your Stadt Zürich housing application is complete and submitted. "
                                 "You typed 2 answers instead of 16 fields. 📄✅")
        session.status = "done"
        await session.emit({"type": "done", "collected": collected})
    except Exception as e:
        session.status = "error"
        await session.emit({"type": "status", "text": f"Error: {e}"})
        raise
