# ReMotion AI

An AI-powered personalised video template platform.

## Product flow
1. Browse curated video templates.
2. Select a template and see its required number of people/photos.
3. Pay manually and submit a payment receipt.
4. Admin reviews and approves payment.
5. Customer uploads the required photos and an optional saved voice profile.
6. A video-processing workflow generates the personalised video.
7. Customer downloads the finished MP4.

## Current status
This repository contains the initial Next.js frontend foundation:
- Responsive landing page and template catalogue
- Category filters and template detail modal
- Starter admin workspace page
- Environment variable example

The catalogue currently uses demo data. Checkout, authentication, database, secure admin tools, uploads, payment review, and AI video generation are not active yet.

## Run locally
```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Security
Never commit real API keys, payment credentials, private customer photos, voice samples, or payment receipts. Configure secrets in the deployment environment.
