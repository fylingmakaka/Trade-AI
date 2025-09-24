QUICK LAUNCH CHECKLIST (copy this and follow step-by-step)

1) Get accounts ready:
   - GitHub (github.com) — create a repo named trade-ai
   - Vercel (vercel.com) — connect to GitHub for automatic deploys
   - Stripe (stripe.com) — create account to accept payments
   - TradingView (tradingview.com) — account to publish invite-only Pine scripts

2) Deploy code:
   Option A — (web, easiest)
     - Unzip this pack locally
     - Create a GitHub repo and upload files via web UI (drag-and-drop)
     - In Vercel, import the GitHub repo and Deploy
     - In Vercel project settings -> Add environment variables:
        STRIPE_SECRET_KEY = (from Stripe)
        NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY = (from Stripe)
        WEBHOOK_SECRET = random_string_like_abc123
        SUCCESS_URL = https://<your-vercel-domain>/dashboard
        CANCEL_URL = https://<your-vercel-domain>/product

   Option B — (CLI)
     - git init && git add . && git commit -m "init"
     - git branch -M main
     - git remote add origin https://github.com/USERNAME/REPO.git
     - git push -u origin main
     - In Vercel import repo and deploy

3) Stripe setup:
   - Dashboard -> Products -> Add product (Trade.AI Pro Monthly)
   - Create pricing and copy the Price ID (starts with price_)
   - Replace 'price_replace_me' in src/pages/product.jsx with the actual price id
   - Use Test mode keys to validate checkout first

4) TradingView indicators:
   - Open TradingView chart -> Pine Editor -> New script
   - Paste pine/trade_ai_composite_v1.pine and save
   - Optionally publish as Invite-only script (requires TradingView publisher account)
   - To distribute: collect your users' TradingView usernames and add them to the invite list after they pay

5) Webhook setup:
   - Use the Next.js API route /api/webhook or the express receiver
   - When creating TradingView alerts, set Webhook URL to:
       https://<your-vercel-domain>/api/webhook?secret=YOUR_SECRET
   - Use the indicator's alertconditions when making the alert so TradingView posts the JSON message

6) Test flow:
   - Use Stripe test card (4242 4242 4242 4242) to create a subscription in test mode
   - Add indicator to chart, create a test alert that triggers quickly (e.g., on price crossing), and verify your webhook logs show the alert payload

7) Launch:
   - Give the founders early access codes, collect TradingView usernames, and add them to invite-only list
   - Post TikToks/Shorts showing live signals and founders offer
   - Open Telegram channel for customers and post live signal screenshots

GOOD LUCK — use the 'pine' folder for paste-ready TradingView scripts and the 'src' folder for the web app.
