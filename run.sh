#!/bin/bash
# ProxyForm dev server. Add --tunnel to also expose a public URL via cloudflared.
cd "$(dirname "$0")"
# needs TLS 1.3 for the LLM gateway — use a modern python (see README)
PY=${PY:-.venv/bin/python}
[ -x "$PY" ] || PY=python3
"$PY" scripts/make_housing_pdf.py
if [ "$1" = "--tunnel" ]; then
  cloudflared tunnel --url http://localhost:8000 &
fi
"$PY" -m uvicorn app.main:app --host 0.0.0.0 --port 8000
