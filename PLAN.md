# ProxyForm — Plan

**Hackathon:** Beyond the Form · ETH SPH · deadline **20:15** (submission on loops.house/beyond-the-form)
**Pitch in one line:** *You never fill a form again. Your agent does — and when it doesn't know something, it just texts you.*

## Concept

Every **user** gets a personal AI agent + an "LLM wiki" (a living knowledge base about them). Every **company** hosts a counterpart agent + its own wiki (what the application needs, which forms to fill, house rules).

When a user applies somewhere, they don't fill the form — they hand over their **ProxyForm token**. The two agents negotiate:

```
User ──WhatsApp──► Personal Agent ◄──A2A conversation──► Company Agent ──► filled PDFs
                        │                                      │
                   user wiki (facts                       company wiki (required
                   about the user)                        fields, forms, policies)
```

- Personal agent doesn't know something → **asks the user on WhatsApp**, saves the answer to the wiki forever.
- Company agent doesn't know something → escalates to a **worker on Slack** *(stretch goal — cut if time runs out)*.
- The agent-to-agent conversation is **streamed live to a "theater" webpage** — that's the demo centerpiece.
- At the end: the **completed, filled PDF forms** appear for download.

## Demo script (90 seconds)

1. User registers on our page with just a **phone number** → instantly gets a WhatsApp greeting from their agent.
2. User pastes a premade "about me" blob into WhatsApp (contains everything **except 1–3 facts**). Agent confirms: "Got it, I know you now."
3. User goes to the application (housing / estate — see *Decision needed*), and instead of a 6-page form pastes their **token**.
4. **Theater view on the projector:** the two agents talk — company agent asks, personal agent answers from the wiki, field by field.
5. Personal agent hits a gap → user's phone **buzzes on WhatsApp**: "What's your move-in date?" → user replies → conversation continues.
6. *(Stretch)* Company agent hits a gap → Slack ping to a "worker".
7. Finale: filled PDFs render on screen. "That form took 0 minutes of your life."

## Architecture (all in this repo, one FastAPI process)

- **Backend** — FastAPI, in-memory store (no DB). Endpoints:
  - `POST /register` (phone) → creates user, agent, wiki, token; triggers WhatsApp greeting
  - `POST /whatsapp/webhook` — inbound WhatsApp (Twilio); routes to the personal agent (wiki writes + answering pending questions)
  - `POST /apply` (token) → kicks off the A2A negotiation loop
  - `GET /theater/{session}` — **SSE stream** of the agent conversation for the theater page
  - `GET /results/{session}` — filled PDFs
- **A2A loop** — plain orchestration in Python: company agent (one LLM call per turn, with company wiki + required-field checklist as context) ⇄ personal agent (LLM call with user wiki as context, plus a tool/flag "ASK_USER" that pauses the loop and fires a WhatsApp message; loop resumes on webhook reply).
- **Wikis** — just markdown/JSON blobs per user/company, edited by the LLM (append facts). Simple = demoable ("here's Boris's wiki growing live").
- **Form filling** — **already proven working** (see *De-risked* below): `pypdf` fills real IRS AcroForm PDFs; field semantics extracted from the embedded XFA captions; field→wiki mapping done by one LLM call per form (precomputed at build time, cached as JSON).
- **Frontend** — 3 pages, stylish, dark, minimal: (1) landing + phone registration, (2) company application page with token input, (3) **theater** (chat bubbles left/right = two agents, WhatsApp interjections highlighted, PDF finale). Plain HTML/JS + SSE served by FastAPI — no build step, no framework risk. (Lovable credits optional for the landing page only.)
- **LLM** — hackathon gateway `https://20.223.175.10.nip.io`, model `gpt-5.4-mini` everywhere (fast + cheap; A2A loops eat tokens).

## De-risked already (tested on this machine)

- IRS forms (SS-4, 56, 1041, 4868, 8822, 706, 5495) are fillable AcroForms; `pypdf` fill verified end-to-end.
- Field names are opaque (`f1_2[0]`) **but** each PDF embeds XFA captions with the human-readable question per field — extraction script works. So mapping = LLM sees "f1_2: Legal name of entity…" and matches wiki facts. Works for *any* IRS form.
- Gateway is a LiteLLM proxy, reachable, standard OpenAI SDK.

## Decision needed #1 — which application do we demo?

| Option | Pros | Cons |
|---|---|---|
| **A. WOKO/JUWO housing (Zürich)** | Every ETH student in the room feels the pain → originality + impact points | Their form is a web form / flat PDF — we must run CommonForms on it or rebuild it as a fillable PDF (extra ~20 min, untested) |
| **B. IRS estate settlement** | Sponsor (EverSettled) alignment; forms already downloaded, parsed, fill-tested; "5 forms fill at once" fan-out is a strong finale | Less relatable to the room than housing |

**Recommendation:** B for the pipeline (zero risk), and *tell the story* as universal — or A if CommonForms works on the WOKO PDF within 15 minutes of trying. The whole pipeline is form-agnostic, so this is swappable until ~19:30.

## Decision needed #2 — real WhatsApp or simulated?

- **Real:** Twilio WhatsApp **Sandbox** (fastest legit path: free account → sandbox number → send "join <code>" from the demo phone → webhook via ngrok). ~30 min if it goes smoothly. Huge wow when the phone actually buzzes.
- **Fallback (build it anyway):** a WhatsApp-styled web chat at `/phone` opened on the demo phone's browser — pixel-styled like WhatsApp, works offline, zero external risk. The theater view doesn't care which one feeds it.

**Recommendation:** one person spikes Twilio for max 30 min; fallback is built regardless and the backend abstracts "send_to_user()" so we can swap.

## Cut list (in order, if time runs short)

1. Slack worker escalation (already agreed: leave out, or fake it as a scripted theater event)
2. Real WhatsApp → simulated phone page
3. Multiple forms → one form filled beautifully
4. Wiki-growing visualization → static wiki view

## Work split (~2h build, hard stop 20:00 to submit + prep pitch)

| Who | What |
|---|---|
| **Claude (me)** | Backend skeleton + A2A loop + SSE theater + PDF fill pipeline + wiki logic — the full vertical slice with simulated WhatsApp |
| **Teammate 1** | Twilio WhatsApp sandbox spike (30 min cap) → then frontend polish (landing, theater styling) or Lovable landing |
| **Teammate 2 (Boris?)** | Premade "about me" text (with the 1–3 planted gaps), company wiki content, demo phone setup, pitch deck / 90-sec script, submission on loops.house |

## Timeline

- **18:15** plan pushed, key in `.env`, roles clear
- **18:45** vertical slice: register → paste blob → A2A loop runs → one PDF fills (all simulated UI)
- **19:15** theater page streams live; WhatsApp path decided (real or simulated); pizza in parallel 🍕
- **19:45** polish: styling, planted-gap flow rehearsed end-to-end, PDFs finale
- **20:00** freeze. Push, record fallback screen-video of a working run, submit on loops.house
- **20:15** deadline · **20:20** pitch (90 s)

## Rules to respect

- Fake data only (no real personal data) — invent the demo persona.
- Don't commit the API key (`.env` is gitignored).
