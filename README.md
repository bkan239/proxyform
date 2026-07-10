<div align="center">

# ProxyForm

**Say it once. We'll say it everywhere.**

*You never fill a form again. Your agent does, and when it doesn't know something, it just texts you.*

🥈 **2nd place** at [Beyond the Form](https://www.sph.ethz.ch/) · AI Hackathon, Student Project House, ETH Zürich · July 2026 · sponsored by EverSettled

`FastAPI` · `OpenAI-compatible LLM` · `Twilio WhatsApp` · `pypdf` · built in ~3 hours

</div>

---

## The idea

Every form ever asks the same questions. Name. Address. Date of birth. You have typed your own address a thousand times, and the form does not care.

ProxyForm flips it around:

1. **Tell it once.** You register with just a phone number. A personal AI agent appears in your WhatsApp. Write it anything about yourself; it keeps a private, growing fact wiki about you.
2. **Hand over a token.** When an institution needs your data, you don't fill their form. You paste your ProxyForm token (`PXF-XXXX`) into their page.
3. **The agents talk.** The institution runs its own agent that knows its forms and requirements. The two agents negotiate field by field. If your agent is missing a fact, your phone buzzes once. Your answer is saved forever, so no form will ever ask you that again.

The output is real, completed paperwork: a filled AcroForm PDF, generated while you watch the negotiation live.

## What the demo looks like

The demo institution is a replica of the **Stadt Zürich housing application** (16 required fields, built with the city's actual design tokens).

| Step | What happens |
|---|---|
| 1 | Register on the landing page → your agent greets you in WhatsApp with your token |
| 2 | Paste a paragraph about yourself → the agent extracts ~15 atomic facts into your wiki |
| 3 | Paste your token into the city's application page instead of typing 16 fields |
| 4 | **Agent theater**: watch the city's intake agent and your personal agent negotiate live |
| 5 | Your agent hits a gap (move-in date, room preference) → WhatsApp buzzes → you answer in one sentence |
| 6 | The completed, signed-ready PDF appears. 16 fields filled, 2 answers typed, 0 forms seen |

## Architecture

```mermaid
flowchart LR
    U["👤 User"] <-- "WhatsApp (Twilio)<br/>or built-in simulator" --> P["Personal Agent"]
    P <-- "A2A negotiation" --> C["Company Agent"]
    P --- W["user wiki<br/>(facts, grows with every chat)"]
    C --- V["company wiki<br/>(rules, required fields, form)"]
    C --> F["pypdf fills the real<br/>AcroForm PDF"]
    P -. "live feed" .-> T["Agent Theater<br/>(audience view)"]
```

- **`app/agents.py`** · the agent-to-agent loop. The company agent requests fields in batches; the personal agent answers strictly from the wiki (never invents values). Unknown facts pause the loop, fire a WhatsApp question, and resume on reply, writing the answer back into the wiki.
- **`app/forms.py`** · fills any AcroForm PDF. Validated on real IRS forms too: their opaque field names (`f1_2[0]`) are resolved by extracting the human-readable captions embedded in the XFA template (see [PLAN.md](PLAN.md)).
- **`app/llm.py`** · any OpenAI-compatible endpoint. With no API key, a deterministic regex-based mock runs the identical flow, which doubled as our on-stage emergency fallback.
- **`app/transport.py`** · one `send_to_user()` behind which real WhatsApp (Twilio sandbox) and the pixel-faithful simulator at `/phone` are interchangeable.
- **`static/theater.html`** · the live negotiation view, paced for an audience. Uses short polling because tunnels buffer SSE streams.

## Run it

```bash
# Python 3.10+ with OpenSSL required (LLM gateways often need TLS 1.3;
# Apple's system python3.9/LibreSSL fails with "tlsv1 alert internal error")
python3.13 -m venv .venv && .venv/bin/pip install -r requirements.txt
cp .env.example .env        # add an LLM key, or leave empty for mock mode
./run.sh                    # → http://localhost:8000
```

The pages:

| Route | What it is |
|---|---|
| `/` | Landing page (scroll story, built from `web/`) |
| `/apply` | The institution's application page (standalone, plays the "company") |
| `/theater?s=<session>` | Live agent negotiation (opens automatically after applying) |
| `/phone` | WhatsApp simulator (used automatically when Twilio is not configured) |

To expose it publicly (and for the Twilio webhook):

```bash
./run.sh --tunnel           # requires cloudflared
```

### Rebuilding the landing page

The landing at `/` is built from `web/` (React + Vite); the compiled assets are committed under `static/landing/` so the app runs without Node. After editing the frontend:

```bash
cd web && npm install && npm run build
```

## Real WhatsApp (Twilio sandbox)

1. Twilio Console → Messaging → Try it out → **Send a WhatsApp message**.
2. From your phone, send `join <sandbox-code>` to the sandbox number.
3. Put `TWILIO_ACCOUNT_SID` / `TWILIO_AUTH_TOKEN` in `.env` and restart.
4. In **Sandbox settings**, set *"When a message comes in"* to `https://<your-tunnel>/webhook/twilio` (POST).

Without Twilio credentials, everything runs against the simulator at `/phone`.

> ⚠️ Twilio **trial** accounts have a hard limit of 50 WhatsApp messages per day. We learned this live on stage, mid-pitch, in front of the jury. Rehearse responsibly or upgrade the account.

## Hackathon notes

Built in roughly three hours during *Beyond the Form* (ETH Zürich, 9 July 2026). The event's theme: use AI to turn painful, form-heavy interactions with institutions into something a normal person can get through. ProxyForm took **2nd place**.

Everything here is demo quality by design: in-memory storage, one hard-coded institution, fake persona data only. The original battle plan, including the IRS estate-form pipeline that validates the "any form" claim, lives in [PLAN.md](PLAN.md).

<div align="center">

*The form finally bends to the person.*

</div>
