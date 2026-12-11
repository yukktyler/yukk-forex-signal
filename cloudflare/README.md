# YUKK FOREX SIGNAL — Cloudflare Web Push setup

This PR adds deployment guidance and a local VAPID key generator. The matching Worker backend implementation is supplied separately as the `worker.js` artifact in the ChatGPT conversation; it is based on the Worker source uploaded there (APP_VERSION 2.12.0). It preserves that source's existing analysis, D1, demo, authentication, and Telegram logic while adding Web Push. **It has not been verified as identical to the live Cloudflare Worker. Compare the artifact against the live Worker before replacing production.**

## VAPID keys

Run locally with Node.js 18+:

```sh
node cloudflare/generate-vapid.mjs
```

Set the generated values as Cloudflare Worker secrets:

- `VAPID_PUBLIC_KEY`
- `VAPID_PRIVATE_KEY`
- `VAPID_SUBJECT` (replace placeholder with a real `mailto:` contact)

Keep the private key secret and stable. Do not commit it or paste it into chat.

## Cloudflare deployment checklist

1. Open Workers & Pages → `yukk-forex-bot` → Settings → Variables and Secrets.
2. Add all three VAPID values as secrets.
3. Preserve the existing `DB` D1 binding, Telegram/OpenAI/Twelve Data/Admin secrets, and existing cron trigger.
4. Compare the supplied Worker artifact against the currently deployed Worker before replacing it.
5. Deploy, then check `GET /health` for `push: true`.
6. Sign in and check `GET /api/push/status`, enable Push from the app, and use the admin Push Test.
7. Test each automatic event separately: CREATED, TP1, TP2, TP3, SL, REPLACED. Confirm Telegram still works.

The backend creates its Push D1 tables additively through `ensureSchema`. It includes authenticated subscription/preferences endpoints, RFC 8291 aes128gcm encryption, RFC 8292 VAPID authorization, per-device delivery records, retry handling, and expired endpoint cleanup.

Syntax and cryptographic round-trip checks do not replace a real Cloudflare deployment and browser/device end-to-end test. No production deployment or iPhone notification test is claimed.