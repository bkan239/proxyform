"""LLM client for the hackathon gateway; falls back to mock mode without a key."""
import json
import os
import re
import asyncio
from typing import Optional

from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("LLM_API_KEY", "")
BASE_URL = os.getenv("LLM_BASE_URL", "https://20.223.175.10.nip.io")
MODEL = os.getenv("LLM_MODEL", "gpt-5.4-mini")

enabled = bool(API_KEY)

_client = None
if enabled:
    from openai import OpenAI
    _client = OpenAI(api_key=API_KEY, base_url=BASE_URL)


def _extract_json(text: str) -> dict:
    text = text.strip()
    m = re.search(r"```(?:json)?\s*(.*?)```", text, re.S)
    if m:
        text = m.group(1).strip()
    start = text.find("{")
    end = text.rfind("}")
    if start != -1 and end != -1:
        text = text[start:end + 1]
    return json.loads(text)


async def chat(system: str, user: str, want_json: bool = False, temperature: float = 0.7) -> Optional[object]:
    """One LLM call. Returns str, or dict when want_json. None on failure."""
    if not enabled:
        return None
    def _call():
        r = _client.chat.completions.create(
            model=MODEL,
            temperature=temperature,
            messages=[{"role": "system", "content": system},
                      {"role": "user", "content": user}],
        )
        return r.choices[0].message.content or ""
    for attempt in range(3):
        try:
            out = await asyncio.get_event_loop().run_in_executor(None, _call)
            if want_json:
                return _extract_json(out)
            return out.strip()
        except Exception as e:
            if attempt == 2:
                print(f"[llm] giving up: {e}")
                return None
            await asyncio.sleep(1.0)
