# Alifa — Portfolio

A responsive React portfolio with a Python serverless contact form, ready to deploy to Vercel.

## Run locally

```bash
npm install
npm run dev
```

The site runs at the local URL printed by Vite. The contact endpoint is a Vercel Python function, so run `npx vercel dev` (after linking the project with the Vercel CLI) to test the form locally. Configure the environment variables below in Vercel or in a local `.env` file.

## Deploy to Vercel

1. Import this repository into Vercel. The included `vercel.json` configures the Vite build; Vercel detects `api/contact.py` as a Python function.
2. Add these environment variables in **Project Settings → Environment Variables**:
   - `RESEND_API_KEY` — an API key from [Resend](https://resend.com/).
   - `CONTACT_EMAIL` — the inbox that should receive messages.
   - `RESEND_FROM_EMAIL` — a sender address on a domain verified with Resend.
3. Deploy. The contact form posts to `/api/contact`.

The contact form returns a clear configuration error until all three variables are set. Never expose the Resend API key in frontend code.

## Personalize it

Update the name, introduction, project examples, social links, and skills in `src/main.jsx`. Replace the page title and description in `index.html`. The featured projects are explicitly presented as concepts so they can be replaced with real work without implying client results.
