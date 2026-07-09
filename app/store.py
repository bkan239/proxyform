"""In-memory state: users, tokens, sessions, event feeds."""
import asyncio
import secrets
import time
from typing import Dict, List, Optional


class User:
    def __init__(self, phone: str):
        self.phone = phone
        self.token = "PXF-" + secrets.token_hex(2).upper()
        self.wiki: List[str] = []          # facts, one per line
        self.feed: List[dict] = []         # simulated-phone chat feed
        self.pending_reply: Optional[asyncio.Future] = None

    def feed_add(self, direction: str, text: str):
        self.feed.append({"dir": direction, "text": text, "ts": time.time()})


class Session:
    def __init__(self, sid: str, user: User, company_id: str):
        self.sid = sid
        self.user = user
        self.company_id = company_id
        self.events: List[dict] = []
        self.cond = asyncio.Condition()
        self.status = "running"

    async def emit(self, ev: dict):
        async with self.cond:
            self.events.append(ev)
            self.cond.notify_all()


USERS: Dict[str, User] = {}            # phone -> User
TOKENS: Dict[str, str] = {}            # token -> phone
SESSIONS: Dict[str, Session] = {}      # sid -> Session


def create_user(phone: str) -> User:
    if phone in USERS:
        return USERS[phone]
    u = User(phone)
    USERS[phone] = u
    TOKENS[u.token] = phone
    return u


def user_by_token(token: str) -> Optional[User]:
    phone = TOKENS.get(token.strip().upper())
    return USERS.get(phone) if phone else None


def create_session(user: User, company_id: str) -> Session:
    sid = secrets.token_hex(4)
    s = Session(sid, user, company_id)
    SESSIONS[sid] = s
    return s
