YUKK FOREX SIGNAL v2.2.0 — HYBRID AI + TECHNICAL ANALYSIS

PACKAGE FILES
- index.html: frontend, analysis UI and PWA install metadata
- worker.js: Cloudflare Worker backend with Hybrid AI review
- manifest.webmanifest, sw.js, icons/: PWA and app icon assets

HYBRID AI ENGINE
- Technical analysis remains deterministic: EMA 9/21/50, RSI, ATR, swing structure, BOS/liquidity sweep and FVG checks.
- OpenAI Responses API reviews the technical facts for XAUUSD, BTCUSD and NAS100.
- AI can CONFIRM or VETO the technical direction. It cannot reverse the technical side or modify entry, SL, TP1, TP2 or TP3.
- Signals require the technical score threshold and (when configured) an AI confirmation. Weak/conflicting setups become NO TRADE.
- AI confidence is a heuristic review score, NOT a win probability or guarantee.
- One combined AI request reviews the three markets during scheduled scans. Reviews are cached for 15 minutes to limit usage. Twelve Data polling/cache cadence is unchanged.
- If OPENAI_API_KEY is missing or the AI provider fails, the website clearly indicates AI is unavailable; the existing technical-only analysis remains available. With an API key configured, signal creation is fail-closed when AI review cannot confirm the setup.

CLOUDFLARE SETUP
1. Keep the existing D1 binding DB and all existing secrets/bindings.
2. Add an OpenAI API key as a Worker secret (never put it in index.html):
   npx wrangler secret put OPENAI_API_KEY
3. Optional model override:
   npx wrangler secret put OPENAI_MODEL
   Default model: gpt-6.2-astra
4. Deploy worker.js to the existing Worker.
5. Upload index.html, manifest.webmanifest, sw.js and icons/ to the same GitHub Pages folder.
6. Keep existing Cron trigger and Twelve Data API key. No extra Twelve Data polling is introduced.

SECURITY / OPERATING NOTES
- OpenAI API billing is separate from ChatGPT subscription billing.
- Do not share or paste API keys in chat or frontend code.
- The AI receives only supplied numerical technical-analysis facts; it is instructed not to invent live prices, news, volume or chart patterns.
- AI outputs are fallible. Verify signals and use independent risk controls. No trading outcome is guaranteed.
- Package is not deployed automatically. Deployment and adding the OPENAI_API_KEY secret are still required.
