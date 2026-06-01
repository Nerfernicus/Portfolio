/**
 * Vercel Serverless Function: api/contact.js
 * Route: /api/contact  (Vercel auto-routes files in /api/)
 *
 * What it does:
 *  1. Validates the incoming payload (name, email, message).
 *  2. Checks the email against Abstract API to block disposable / temp mailboxes.
 *  3. Sends the contact email to your Gmail via Resend.
 *
 * Required environment variables (set in Vercel dashboard → Project → Settings → Environment Variables):
 *   RESEND_API_KEY        — from https://resend.com  (free tier: 3,000 emails/month)
 *   ABSTRACT_API_KEY      — from https://www.abstractapi.com/email-validation  (free tier: 100 req/month)
 *   CONTACT_TO_EMAIL      — the address that receives messages (e.g. raphaeldelacruz0909@gmail.com)
 *   CONTACT_FROM_EMAIL    — the "from" address — must be verified in Resend
 *                           Use onboarding@resend.dev for testing (no domain needed)
 */

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function respond(res, statusCode, body) {
  Object.entries({ ...CORS_HEADERS, 'Content-Type': 'application/json' }).forEach(([k, v]) =>
    res.setHeader(k, v)
  )
  res.status(statusCode).json(body)
}

async function validateEmailWithAbstract(email) {
  const key = process.env.ABSTRACT_API_KEY
  if (!key) {
    console.warn('ABSTRACT_API_KEY not set — skipping disposable-email check')
    return { ok: true }
  }

  const url = `https://emailvalidation.abstractapi.com/v1/?api_key=${key}&email=${encodeURIComponent(email)}`
  const res = await fetch(url)
  if (!res.ok) {
    console.error('Abstract API HTTP error', res.status)
    return { ok: true } // fail open so a real user isn't blocked by API downtime
  }

  const data = await res.json()

  // data.deliverability: "DELIVERABLE" | "UNDELIVERABLE" | "RISKY" | "UNKNOWN"
  // data.is_disposable_email.value: true/false
  // data.is_valid_format.value: true/false

  if (!data.is_valid_format?.value) {
    return { ok: false, reason: 'Invalid email format.' }
  }
  if (data.is_disposable_email?.value === true) {
    return { ok: false, reason: 'Disposable or temporary email addresses are not accepted.' }
  }
  if (data.deliverability === 'UNDELIVERABLE') {
    return { ok: false, reason: 'This email address does not appear to exist. Please use a real email.' }
  }

  return { ok: true }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

async function sendEmailViaResend({ name, email, message }) {
  const key = process.env.RESEND_API_KEY
  if (!key) throw new Error('RESEND_API_KEY is not configured')

  const toEmail   = process.env.CONTACT_TO_EMAIL   || 'raphaeldelacruz0909@gmail.com'
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev'

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: `Portfolio Contact <${fromEmail}>`,
      to:   [toEmail],
      reply_to: email,
      subject: `New message from ${name} — Portfolio Contact`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#0f0f0f;color:#e5e5e5;border-radius:12px;">
          <h2 style="color:#a78bfa;margin-top:0;">New Portfolio Message</h2>
          <table style="width:100%;border-collapse:collapse;">
            <tr>
              <td style="padding:8px 0;color:#9ca3af;width:110px;">Name</td>
              <td style="padding:8px 0;font-weight:600;">${escapeHtml(name)}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;color:#9ca3af;">Email</td>
              <td style="padding:8px 0;">
                <a href="mailto:${escapeHtml(email)}" style="color:#818cf8;">${escapeHtml(email)}</a>
              </td>
            </tr>
          </table>
          <hr style="border:none;border-top:1px solid #27272a;margin:16px 0;" />
          <h3 style="color:#a78bfa;margin-bottom:8px;">Message</h3>
          <p style="line-height:1.6;white-space:pre-wrap;margin:0;">${escapeHtml(message)}</p>
          <hr style="border:none;border-top:1px solid #27272a;margin:24px 0 16px;" />
          <p style="font-size:12px;color:#6b7280;margin:0;">
            Sent via your portfolio contact form · Reply directly to this email to respond.
          </p>
        </div>
      `,
      text: `New Portfolio Message\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.message || `Resend error ${res.status}`)
  }

  return await res.json()
}

// ─── Main handler (Vercel style: req, res) ───────────────────────────────────

export default async function handler(req, res) {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    Object.entries(CORS_HEADERS).forEach(([k, v]) => res.setHeader(k, v))
    return res.status(204).end()
  }

  if (req.method !== 'POST') {
    return respond(res, 405, { error: 'Method not allowed' })
  }

  // ── 1. Parse body ────────────────────────────────────────────────────────────
  // Vercel automatically parses JSON bodies — req.body is already an object.
  const { name, email, message } = req.body || {}

  // ── 2. Basic server-side validation ─────────────────────────────────────────
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return respond(res, 400, { error: 'Name, email, and message are required.' })
  }
  if (name.trim().length < 2) {
    return respond(res, 400, { error: 'Name must be at least 2 characters.' })
  }
  if (message.trim().length < 10) {
    return respond(res, 400, { error: 'Message must be at least 10 characters.' })
  }

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!EMAIL_RE.test(email.trim())) {
    return respond(res, 400, { error: 'Please enter a valid email address.' })
  }

  // ── 3. Disposable / non-existent email check ─────────────────────────────────
  try {
    const validation = await validateEmailWithAbstract(email.trim())
    if (!validation.ok) {
      return respond(res, 400, { error: validation.reason })
    }
  } catch (err) {
    console.error('Email validation error:', err)
    // Fail open — don't block legitimate users if the validation API is down
  }

  // ── 4. Send email ─────────────────────────────────────────────────────────────
  try {
    await sendEmailViaResend({
      name:    name.trim(),
      email:   email.trim(),
      message: message.trim(),
    })
    return respond(res, 200, { success: true, message: 'Your message has been sent!' })
  } catch (err) {
    console.error('Send error:', err)
    return respond(res, 500, { error: 'Failed to send message. Please try again later.' })
  }
}
