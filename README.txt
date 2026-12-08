YUKK FOREX SIGNAL v2.3.0 — AUTO HYBRID AI + SMART SIGNAL REPLACEMENT

PACKAGE FILES
- index.html: frontend, analysis UI and PWA install metadata
- worker.js: Cloudflare Worker backend with scheduled Auto AI analysis
- manifest.webmanifest, sw.js, icons/: PWA and app icon assets

AUTO HYBRID AI ENGINE
- Cloudflare scheduled() runs scanAll() automatically when the Worker Cron trigger fires.
- The scan checks XAUUSD, BTCUSD and NAS100 independently using the existing market-data cache.
- Technical analysis remains deterministic: EMA 9/21/50, RSI, ATR, swing structure, BOS/liquidity sweep and FVG checks.
- OpenAI Responses API reviews the technical facts. AI can CONFIRM or VETO the technical direction; it cannot reverse the technical side or modify entry, SL, TP1, TP2 or TP3.
- Weak/conflicting setups remain WAIT / NO TRADE. Signals require the technical score threshold and AI confirmation when OPENAI_API_KEY is configured.
- AI review cache key now includes each market's candle timestamp. Repeated scans of the same candle reuse the cached review; a new candle can receive a fresh review.
- Existing Twelve Data 10-minute cache/polling cadence is unchanged; no extra Twelve Data polling is introduced.

AI SMART SIGNAL REPLACEMENT
- Each symbol has its own active signal slot. XAUUSD, BTCUSD and NAS100 do not replace one another.
- If a symbol already has an active signal that has not reached TP1, TP2 or TP3, a replacement is allowed only when the new setup is AI-confirmed (when configured) and its technical score is at least 10 points higher than the active signal's score.
- If the new setup does not meet that threshold, the existing active signal remains open.
- Existing post-TP replacement behavior is retained. Near-identical repeats and same-direction duplicates remain suppressed unless they qualify for the +10-point smart replacement.
- Replaced signals are closed as CLOSED_REPLACED, logged as REPLACED, and are not counted as TP wins or SL losses.
- Telegram receives a separate ACTIVE SIGNAL REPLACED alert and a normal new-signal alert.

CLOUDFLARE SETUP
1. Keep the existing D1 binding DB and all existing secrets/bindings.
2. Add/keep the OpenAI API key as a Worker secret (never put it in index.html):
   npx wrangler secret put OPENAI_API_KEY
3. Optional model override:
   npx wrangler secret put OPENAI_MODEL
   Default model: gpt-6.2-astra
4. Deploy the new worker.js to the existing Worker.
5. Upload index.html, manifest.webmanifest, sw.js and icons/ to the same GitHub Pages folder.
6. Confirm the existing Cron trigger is configured as */5 * * * * (every 5 minutes). The scheduled analysis will not run automatically without a Cron trigger.
7. Keep the existing Twelve Data API key and Telegram secrets/bindings.

SECURITY / OPERATING NOTES
- OpenAI API billing is separate from ChatGPT subscription billing.
- Do not share or paste API keys in chat or frontend code.
- The AI receives numerical technical-analysis facts and must not invent live prices, news, volume or chart patterns.
- AI outputs are fallible. Verify signals and use independent risk controls. No trading outcome is guaranteed.
- This package is not deployed automatically. Upload/deploy the files and verify Cron logs after deployment.
