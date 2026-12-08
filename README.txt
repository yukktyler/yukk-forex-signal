YUKK FOREX SIGNAL v2.7.0 — AUTO HYBRID AI + YUKK DEMO TRADE CENTER

PACKAGE FILES
- index.html: frontend, analysis UI and PWA install metadata
- worker.js: Cloudflare Worker backend with scheduled Auto AI analysis
- manifest.webmanifest, sw.js, icons/: PWA and app icon assets

AUTO HYBRID AI ENGINE
- Cloudflare scheduled() runs scanAll() automatically when the Worker Cron trigger fires.
- The scan checks XAUUSD, BTCUSD and NAS100 independently using the existing market-data cache.
- Technical analysis remains deterministic and API-credit-conscious: one cached 5-minute candle request per symbol, with 15m/30m/1h candles aggregated locally from that same feed (no extra Twelve Data requests).
- Uses Wilder-smoothed RSI and ATR, confirmed pivot swings, HH/HL and LH/LL structure, BOS, liquidity sweep, 3-candle FVG, potential order-block zone, engulfing candle confirmation, EMA trend separation and multi-timeframe alignment. The Analysis tab also reports an ICT + SMC context layer: buy-side/sell-side liquidity and equal highs/lows, dealing-range premium/discount/equilibrium, displacement candidate, order-block quality label, directional MSS candidate only when opposite structure precedes the break, and an explicitly labelled OTE retracement-zone candidate. These are context diagnostics; they are not guaranteed institutional order-flow data and are not silently double-counted as extra score points.
- Entry is based on the latest close; SL uses a valid nearby confirmed swing when available, otherwise 1.5 ATR. TP1/TP2/TP3 use 1R/2R/3R. Signal score is weighted to 100 and the automatic signal threshold is 80/100.
- Any detected higher-timeframe directional conflict blocks automatic signal creation. 1h aggregation uses only the available 5m history, so it is a lightweight bias check, not a full deep-history 1h study.
- OpenAI Responses API reviews the technical facts. AI can CONFIRM or VETO the technical direction; it cannot reverse the technical side or modify entry, SL, TP1, TP2 or TP3.
- Weak/conflicting setups remain WAIT / NO TRADE. Signals require the technical score threshold and AI confirmation only when both OPENAI_API_KEY and ENABLE_OPENAI_REVIEW=true are configured.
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
2. AI review is OFF by default to avoid API charges. Technical analysis works without an AI key.
3. Only if you choose to pay for optional OpenAI API reviews, add the key as a Worker secret (never put it in index.html):
   npx wrangler secret put OPENAI_API_KEY
   Then add a Worker variable ENABLE_OPENAI_REVIEW=true. Without this explicit flag, no OpenAI API request is made.
4. Optional model override:
   npx wrangler secret put OPENAI_MODEL
   Default model: gpt-6.2-astra
5. Deploy the new worker.js to the existing Worker.
6. Upload index.html, manifest.webmanifest, sw.js and icons/ to the same GitHub Pages folder.
7. Confirm the existing Cron trigger is configured as */5 * * * * (every 5 minutes). The scheduled analysis will not run automatically without a Cron trigger.
8. Keep the existing Twelve Data API key and Telegram secrets/bindings.

SECURITY / OPERATING NOTES
- OpenAI API billing is separate from ChatGPT subscription billing. This build does not call OpenAI unless ENABLE_OPENAI_REVIEW=true and OPENAI_API_KEY are both present.
- Do not share or paste API keys in chat or frontend code.
- The AI receives numerical technical-analysis facts and must not invent live prices, news, volume or chart patterns.
- AI outputs are fallible. Verify signals and use independent risk controls. No trading outcome is guaranteed.
- This package is not deployed automatically. Upload/deploy the files and verify Cron logs after deployment.


ICT + SMC LIMITATIONS
- ICT/SMC labels are OHLC-derived heuristics, not proof of institutional orders or actual stop placement. Liquidity pools, order blocks and displacement can be misclassified in fast markets.
- The OTE zone is estimated from the latest confirmed swing high/low pair; it is a candidate zone, not a validated dealing leg.
- MSS is only labelled when the break is opposite the recent HH/HL or LH/LL structure; otherwise it remains NOT_CONFIRMED.
- ICT/SMC diagnostics are shown separately from the existing 0–100 score to avoid double-counting the same BOS, sweep, FVG and order-block evidence.

ANALYSIS LIMITATIONS / NEXT IMPROVEMENTS
- Twelve Data OHLC feed currently does not provide a reliable centralized economic-news calendar or exchange-wide order-book depth in this Worker. The engine does not claim to use either.
- Volume confirmation is optional and is not scored because the current feed may not provide comparable volume for all three instruments.
- Aggregated higher timeframes are limited by the 120-bar 5-minute source window; H4 is intentionally not fabricated.
- Before live trading, validate each symbol independently with historical backtests, forward-demo tracking, spread/slippage assumptions and a minimum sample size. A score is a rules-quality score, not win probability.


VERSION 2.6.0 — ANALYSIS QUALITY UPGRADE
- Rebalanced the 100-point technical score to include ICT premium/discount alignment, displacement, and OTE retracement confluence.
- Added anti-chase filters: block entries stretched more than 2.0 ATR from EMA21 or on abnormal impulse candles above 3x recent average body.
- Exposes risk-filter diagnostics and available higher-timeframe count to analysis results.
- Keeps the existing Twelve Data 10-minute cache, Cron schedule, AI opt-in behavior, D1, Telegram, membership, and signal lifecycle.
- Risk filters can reduce signal frequency; no signal method guarantees profitable results. Validate with historical backtests and demo forward testing before live trading.
- Expanded the same cached 5-minute provider request from 120 to 300 candles (about 25 hours) to improve 15m/30m/1h aggregation; request frequency remains on the existing 10-minute cache and Cron cadence. H1 bias now uses EMA5/EMA13 instead of the earlier very short EMA3/EMA5 pair. Provider credit accounting depends on the Twelve Data plan and should be monitored.


VERSION 2.7.0 — YUKK DEMO TRADE CENTER
- Adds a YUKK DEMO tab for authenticated users; the first visit automatically creates one persistent virtual account per user with a $10,000 starting balance.
- Supports simulated market BUY/SELL orders for XAUUSD, BTCUSD and NAS100, 0.01–10.00 lot sizes (0.01 steps), optional Stop Loss and Take Profit, open-position display, manual close, floating P/L, margin/equity and trade history.
- The simulator uses the existing market-data provider and cache. It does not send orders to Exness or any other broker.
- Demo contract assumptions: XAUUSD 100 oz per lot; BTCUSD 1 BTC per lot; NAS100 $1 per index point per lot; leverage 1:100. These are simulator assumptions only and are NOT verified Exness contract specifications.
- Stop Loss / Take Profit checks occur when the Demo account is refreshed/opened using the latest available provider candle price. This is not tick-by-tick broker execution; gaps, spread, swap, commission and slippage are not modeled.
- Resetting the Demo account restores $10,000 and clears trade history. All open positions must be closed first.
- Adds an Exness Live/Demo information panel as a clearly marked NOT CONNECTED placeholder. There is no Exness API authentication, MT5 EA, broker order routing, or live trading implementation in this release.
- Exness MT5 execution will require a separately deployed MT5 Expert Advisor on Windows/VPS. Exness API execution must be implemented only after account eligibility, permissions and supported symbols are verified. Live trading remains disabled.
- New additive D1 tables: demo_accounts, demo_positions, demo_trades. They are created automatically by ensureSchema(); keep the existing DB binding named DB.
- New authenticated API routes:
  GET /api/demo/account?symbol=XAUUSD
  POST /api/demo/orders
  POST /api/demo/positions/{id}/close
  POST /api/demo/reset
- No existing signals, AI review, Twelve Data cache cadence, Telegram, membership, user management or signal-history behavior is intentionally changed.

DEMO SAFETY
- This is a virtual simulator, not a broker account and not financial advice.
- Demo prices come from the configured market-data feed and may differ from Exness quotes.
- The simulator's P/L and margin use the stated contract assumptions and are not evidence of expected live results.
- Never enable real-money trading until broker execution, contract specifications, spread, margin, order rejection, reconnection and risk controls have been tested on an actual broker Demo account.


VERSION 2.8.0 - LIVE CANDLE CHART
- Replaced the embedded TradingView iframe with an in-app Lightweight Charts candlestick chart.
- Added 1m, 5m, 15m, 30m, 1H and 4H chart intervals.
- Historical candles load from the existing authenticated market candles endpoint.
- Authenticated WebSocket price ticks update the active candle smoothly without reloading the page.
- The chart shows LIVE TICK STREAM or cached/waiting status; actual real-time availability depends on the configured provider feeds and account plan.
- Twelve Data history remains cached by the Worker; chart history refresh is limited to every five minutes while the dashboard is visible.
- Chart library is loaded from the Lightweight Charts CDN and therefore requires internet access.


VERSION 2.8.1 - SIGNAL CLARITY & MTF FIX
- Analysis UI separates directional BUY/SELL bias from qualified BUY/SELL signals.
- A setup below the 75-point threshold, blocked by risk filters, or with higher-timeframe conflict displays WAIT.
- Entry/SL/TP values are explicitly labelled reference levels while WAIT; they are not an entry instruction.
- Multi-timeframe 15m/30m/1h context is now calculated for every selected analysis timeframe using the shared 5m candle cache.
- Existing 10-minute market cache is retained to limit Twelve Data usage.


VERSION 2.10.0 - COMPACT UI + TRADINGVIEW CHART
- Reduced page spacing, panel padding, typography and mobile layout sizing.
- Replaced the custom Lightweight Charts candle renderer with TradingView's embedded chart widget.
- Chart symbol mapping: XAUUSD=OANDA:XAUUSD, BTCUSD=BITSTAMP:BTCUSD, NAS100=CAPITALCOM:US100. TradingView symbol feed availability and real-time exchange access may vary.
- Removed the YUKK Trade Center interface and its frontend simulator controls. Existing backend Demo API/data routes are left intact and are not displayed.
- TradingView chart data is provided by TradingView, independently of the YUKK Twelve Data price feed used for dashboard prices and signal monitoring.
- This is a UI/chart integration; it does not guarantee signal accuracy or profitable trades. Validate feed symbols and analysis on the deployed site before relying on signals.


YUKK v2.11.0 PRO STRICT Phase 1 changes:
- Added MACD, ADX/+DI/-DI and volume-qualified VWAP diagnostics. VWAP is explicitly unavailable when usable volume data is insufficient.
- Added strict approval gates for sufficient candle history, confirmed market structure + BOS, multi-timeframe alignment, MACD/ADX direction and risk filters.
- Signal threshold raised to 80/100. Failed strict gates cap the score below signal threshold and block signal creation.
- Preserved existing login, membership, D1, Telegram, signal history, active monitoring, replacement, chart and settings code.
- AI remains optional and disabled by default to avoid API costs.
- Validation is code-level only; deploy and live-provider tests are still required.


YUKK v2.11.0 PRO STRICT Phase 2:
- Adds explicit continuation BOS vs CHoCH/MSS classification.
- Adds direction-aware displacement validation.
- Tightens order-block detection to opposing candles preceding confirmed BOS and rejects fully invalidated zones.
- Labels FVG validity using a volatility-relative minimum size.
- Adds mandatory ICT confluence gate: confirmed BOS + displacement + directional sweep, valid FVG, or nearby validated OB.
- Adds premium/discount alignment as an explicit strict gate.
- These rules intentionally reduce signal frequency; they are not a guarantee of profitable outcomes.


YUKK FOREX SIGNAL v2.11.0 — PRO STRICT COMPLETE INTEGRATION
- Consolidates the PRO STRICT scoring and ICT/SMC validation already present in v2.9/v2.10.
- Adds an authenticated /api/market/backtest endpoint and Analysis-page Run Backtest control.
- Backtest is walk-forward: each signal uses only candles available at that point, enters at the next candle open, and resolves same-candle SL/TP ambiguity conservatively in favor of SL.
- Backtest uses the same cached market candles and does not request extra history; sample size is therefore limited by the configured provider output.
- Results include trades, win rate, net R, profit factor and max drawdown. Small samples are explicitly warned.
- Existing login, membership, admin, D1, Telegram alerts, signal lifecycle, Cron and TradingView chart are retained. Demo endpoints remain in the Worker but Demo Trade Center is not exposed as a main navigation tab.
- AI review remains optional and disabled unless OPENAI_API_KEY and ENABLE_OPENAI_REVIEW=true are configured.
- No broker live execution is enabled.
- Validation performed locally: JavaScript syntax, synthetic walk-forward test, ZIP integrity. Not deployed or validated against live Cloudflare/D1/Twelve Data/TradingView/Telegram services.


YUKK FOREX SIGNAL v2.13.0 — PRO STRICT HARD-GATE UPGRADE + UX POLISH
- New Cyber AI visual system: deep navy/indigo surfaces, violet AI accents, cyan live-market accents and refined signal cards.
- Hybrid navigation: persistent desktop left sidebar and mobile bottom navigation, retaining all existing role-gated tabs and logout.
- Dual theme: Dark and Light toggle, preference stored locally; TradingView embed theme follows the selected theme.
- Responsive dashboard and compact mobile layout.
- UI-only release: existing API routes, authentication, memberships, signal logic, Worker analysis and Telegram workflows are retained.
- No broker execution or deployment is implied by this UI release.


VERSION 2.13.0 — YUKK PRO STRICT
- Preserves the existing frontend/backend files, login and recovery flows, membership and admin management, D1 schema, market cache, Telegram alert queue, signal lifecycle, history, chart, demo simulator, and dual-theme PWA shell.
- New signal authorization requires every hard gate to pass: at least 100 valid candles, fresh source candle timestamps, recent candle continuity, confirmed directional structure/BOS, M15 + M30 + H1 all aligned, momentum confirmation, ICT/SMC confluence, premium/discount alignment, valid entry/SL/TP ordering, and clear anti-chase risk filters.
- Market-data freshness is checked from the latest candle timestamp and observed candle cadence. Cached fallback data may still be displayed, but stale data cannot authorize a new signal.
- H1 is now mandatory for MTF confirmation; two-of-three timeframe alignment is no longer sufficient.
- Added explicit defense-in-depth checks in both scan candidate selection and signal creation.
- Frontend receives data-quality diagnostics (freshness age/limit, median candle interval, continuity) through the existing analysis response.
- Refreshed the PRO STRICT ribbon, spacing, interaction states, focus visibility, reduced-motion behavior, and responsive presentation without removing existing navigation or controls.
- Score >=80 remains necessary but is never sufficient by itself. Hard gates override score. The score is a rule-quality score, not win probability.
- No external news calendar, spread feed, broker execution, or new API provider is claimed or added. Exness Live trading remains unconnected.
- Deployment is not automatic. Deploy worker.js to the existing Cloudflare Worker and frontend/PWA files to the existing GitHub Pages origin; retain existing secrets, D1 binding, and Cron configuration.
