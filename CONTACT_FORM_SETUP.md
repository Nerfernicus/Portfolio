# Contact Form Setup Guide (Vercel)

## Files included

| File | Purpose |
|------|---------|
| `api/contact.js` | Vercel serverless function — validates email + sends it via Resend |
| `vercel.json` | SPA fallback routing so React Router works on Vercel |
| `src/sections/ContactSection.jsx` | Updated component — endpoint now hardcoded to `/api/contact` |
| `src/sections/ContactSection.module.css` | Unchanged — same styles |

---

## Step 1 — Get a free Resend account (the email sender)

1. Go to **https://resend.com** and sign up for free.
   - Free tier: **3,000 emails/month**, no credit card needed.
2. In the Resend dashboard → **API Keys** → **Create API Key**.
   - Copy the key (starts with `re_...`).
3. **No custom domain needed for testing.**
   - Use `onboarding@resend.dev` as your `CONTACT_FROM_EMAIL` while testing — it works out of the box.
   - For production, go to **Domains** → **Add Domain** and verify your Vercel `.vercel.app` subdomain or any domain you own, then set it as `CONTACT_FROM_EMAIL`.

---

## Step 2 — Get a free Abstract API key (disposable email detection)

1. Go to **https://www.abstractapi.com/email-validation** → sign up free.
   - Free tier: **100 validations/month** (more than enough for a portfolio).
2. Copy your API key from the dashboard.

---

## Step 3 — Set environment variables in Vercel

In your Vercel dashboard → **Project → Settings → Environment Variables**, add:

| Key | Value |
|-----|-------|
| `RESEND_API_KEY` | `re_xxxxxxxxxxxx` (from Step 1) |
| `ABSTRACT_API_KEY` | your Abstract API key (from Step 2) |
| `CONTACT_TO_EMAIL` | `raphaeldelacruz0909@gmail.com` |
| `CONTACT_FROM_EMAIL` | `onboarding@resend.dev` (testing) or your verified domain email |

> After adding env vars, **redeploy** once so Vercel picks them up.

---

## Step 4 — Copy files into your project

```
your-project/
├── api/
│   └── contact.js               ← NEW  (replaces netlify/functions/contact.js)
├── vercel.json                  ← NEW  (replaces netlify.toml)
└── src/
    └── sections/
        ├── ContactSection.jsx              ← REPLACE
        └── ContactSection.module.css       ← REPLACE (or keep your existing one)
```

**Delete** (no longer needed):
- `netlify/` folder and everything inside it
- `netlify.toml`
- `CONTACT_FORM_SETUP.md` (this file replaces it)

---

## Step 5 — Deploy

Push to GitHub. Vercel auto-deploys on every push.

```bash
git add api/ vercel.json src/sections/ContactSection.jsx src/sections/ContactSection.module.css
git commit -m "feat: working contact form for Vercel"
git push
```

---

## How it works

### Client-side validation (instant, no API call)
1. Name — required, min 2 characters
2. Email — valid format check
3. Email — checked against a blocklist of 100+ known disposable/temp mail domains
4. Message — required, min 10 characters

Errors appear inline below each field as the user types.

### Server-side validation (in `api/contact.js`)
5. Same format checks repeated (never trust the client)
6. **Abstract API** call → checks:
   - Is it a disposable/temporary address?
   - Does the mailbox actually exist and is it deliverable?

If any check fails, a specific error message is shown in the form.

### Email delivery
7. **Resend API** sends the email to your Gmail inbox.
   - The `reply_to` header is set to the sender's email — just hit Reply in Gmail to respond.

---

## Testing locally

Install the Vercel CLI:
```bash
npm install -g vercel
```

Create a `.env.local` file in your project root (add to `.gitignore`!):
```
RESEND_API_KEY=re_your_key_here
ABSTRACT_API_KEY=your_abstract_key_here
CONTACT_TO_EMAIL=raphaeldelacruz0909@gmail.com
CONTACT_FROM_EMAIL=onboarding@resend.dev
```

Run:
```bash
vercel dev
```

The form at `http://localhost:3000` will hit the real `api/contact.js` function.

---

## Notes

- **No domain required.** The `.vercel.app` URL Vercel gives you for free is enough to test everything end-to-end with `onboarding@resend.dev`.
- **Resend Gmail limitation:** Resend cannot send *from* a Gmail address unless you verify a domain. But the email will arrive in your Gmail inbox and the `reply_to` is always the sender's email, so you can reply directly.
- **Abstract API free tier:** 100 req/month. If you exceed this, email validation is skipped gracefully — the form still submits, just without the extra deliverability check.
