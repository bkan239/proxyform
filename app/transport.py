"""Outbound messaging to the user: Twilio WhatsApp if configured, and always
the simulated phone feed (so the demo works with or without real WhatsApp)."""
import asyncio
import os

from dotenv import load_dotenv

from .store import User

load_dotenv()

TWILIO_SID = os.getenv("TWILIO_ACCOUNT_SID", "")
TWILIO_TOKEN = os.getenv("TWILIO_AUTH_TOKEN", "")
TWILIO_FROM = os.getenv("TWILIO_WHATSAPP_FROM", "whatsapp:+14155238886")

twilio_enabled = bool(TWILIO_SID and TWILIO_TOKEN)

_client = None
if twilio_enabled:
    from twilio.rest import Client
    _client = Client(TWILIO_SID, TWILIO_TOKEN)


async def send_to_user(user: User, text: str):
    user.feed_add("agent", text)
    if twilio_enabled:
        to = user.phone if user.phone.startswith("whatsapp:") else "whatsapp:" + user.phone
        def _send():
            try:
                _client.messages.create(from_=TWILIO_FROM, to=to, body=text)
            except Exception as e:
                print(f"[twilio] send failed: {e}")
        await asyncio.get_event_loop().run_in_executor(None, _send)
