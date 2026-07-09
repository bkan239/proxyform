#!/bin/bash
# ProxyForm dev server. Add --tunnel to also expose a public URL via cloudflared.
cd "$(dirname "$0")"
python3 scripts/make_housing_pdf.py
if [ "$1" = "--tunnel" ]; then
  cloudflared tunnel --url http://localhost:8000 &
fi
python3 -m uvicorn app.main:app --host 0.0.0.0 --port 8000
