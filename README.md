Trade.AI — Launch Pack

This archive contains a minimal Next.js + Tailwind starter for Trade.AI,
example Stripe serverless endpoints, TradingView Pine Script v5 indicators,
a simple webhook receiver example, and a LAUNCH_CHECKLIST to get you live fast.

Files:
- src/pages/_app.jsx
- src/pages/index.jsx
- src/pages/product.jsx
- src/pages/dashboard.jsx
- src/pages/api/checkout.js
- src/pages/api/webhook.js
- styles/globals.css
- pine/trade_ai_composite_v1.pine
- pine/trade_ai_scanner_v1.pine
- server/webhook_receiver_example.js
- LAUNCH_CHECKLIST.md

NOTE: Replace environment variables before deploying:
- STRIPE_SECRET_KEY (Stripe secret key)
- WEBHOOK_SECRET (random secret used for TradingView webhooks)
- SUCCESS_URL (https://yourdomain.com/dashboard)
- CANCEL_URL (https://yourdomain.com/product)

Read the LAUNCH_CHECKLIST.md for step-by-step launch instructions.
