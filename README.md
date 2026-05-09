# Superscore

Superscore is a free, dependency-light SAT prep web app MVP with:

- Adaptive practice questions
- Timed quiz sets
- Analytics and weak-skill suggestions
- AI-style tutor flow with a Vercel API placeholder
- Local profile/auth preview
- Checkout UI with a Stripe-ready serverless placeholder

The question bank uses original SAT-style practice questions. Do not scrape or copy protected SAT materials into the app.

## Run locally

Open `index.html` in a browser, or serve the folder with any static server.

## Check for errors

Run:

```bash
node tests/smoke.mjs
```

## Deploy on Vercel

1. Create a GitHub repository.
2. Push these files.
3. Import the repo into Vercel.
4. Keep the default static deployment settings.

The `/api` folder contains Vercel serverless placeholders for tutor and checkout flows.
