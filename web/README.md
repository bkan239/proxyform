# ProxyForm landing page

Scroll-story presentation built with Vite + React + TypeScript + Tailwind + Framer Motion.

## Development

Terminal 1 — backend:

```bash
cd ..   # proxyform/
./run.sh
```

Terminal 2 — frontend with hot reload (proxies `/api` to port 8000):

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Production build

```bash
npm install
npm run build
```

Output goes to `../static/landing/`. FastAPI serves it at `GET /` — no Node required at demo time once built.

## Sections

1. Hero — slogan + connector diagram
2. Problem — the 16-field form
3. Idea — agent-to-agent token handoff
4. How it works — three scroll-pinned stages (setup, paperwork, guarantor)
5. Theater — MacBook mockup with scripted negotiation replay
6. Proof strip — demo stats
7. Get your agent — live registration wired to `POST /api/register`
