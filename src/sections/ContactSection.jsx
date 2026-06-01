import React, { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
// Vercel serverless function endpoint (api/contact.js → /api/contact)
const CONTACT_FORM_ENDPOINT = '/api/contact'
import styles from './ContactSection.module.css'

/* ── Inlined: SectionHeader ─────────────────────────────── */
function SectionHeader({ eyebrow, title, highlight, subtitle }) {
  return (
    <div className="section-header">
      {eyebrow && (
        <p className="section-eyebrow">
          <span className="section-line" />
          {eyebrow}
          <span className="section-line" />
        </p>
      )}
      <h2 className="section-title">
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  )
}

/* ── Inlined: FormInput ──────────────────────────────────── */
function FormInput({ id, name, label, type = 'text', value, onChange, placeholder, required = false, rows, error }) {
  const isTextarea = type === 'textarea'
  return (
    <div className={styles.formGroup}>
      <label htmlFor={id} className={styles.formLabel}>{label}</label>
      {isTextarea ? (
        <textarea
          id={id} name={name} value={value} onChange={onChange}
          placeholder={placeholder} required={required} rows={rows || 5}
          className={`${styles.formField} ${error ? styles.fieldError : ''}`}
          aria-describedby={error ? `${id}-error` : undefined}
        />
      ) : (
        <input
          id={id} name={name} type={type} value={value} onChange={onChange}
          placeholder={placeholder} required={required}
          autoComplete={type === 'email' ? 'email' : name}
          className={`${styles.formField} ${error ? styles.fieldError : ''}`}
          aria-describedby={error ? `${id}-error` : undefined}
        />
      )}
      {error && (
        <span id={`${id}-error`} className={styles.fieldErrorMsg} role="alert">
          {error}
        </span>
      )}
    </div>
  )
}

/* ── Contact link data ───────────────────────────────────── */
const LINKS = [
  {
    id: 'gmail',
    label: 'Gmail',
    value: 'raphaeldelacruz0909@gmail.com',
    href: 'mailto:raphaeldelacruz0909@gmail.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
      </svg>
    ),
    color: '#ea4335',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/your-username',
    href: 'https://github.com/your-username',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
      </svg>
    ),
    color: '#6e5494',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/your-profile',
    href: 'https://linkedin.com/in/your-profile',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M20.447 20.452H17.21v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.985V9h3.112v1.561h.046c.434-.82 1.494-1.685 3.076-1.685 3.291 0 3.898 2.166 3.898 4.984v6.592zM5.337 7.433a1.808 1.808 0 1 1 0-3.617 1.808 1.808 0 0 1 0 3.617zm1.559 13.019H3.776V9h3.12v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    color: '#0a66c2',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    value: 'Raphael Dela Cruz',
    href: 'https://web.facebook.com/raphael.delacruz.5686',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.791-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971h-1.513c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
      </svg>
    ),
    color: '#1877f2',
  },
  {
    id: 'phone',
    label: 'Contact Number',
    value: '+63 995 501 5206',
    href: 'tel:+639955015206',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.08 6.08l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
    color: '#22c55e',
  },
]

/* ── Client-side disposable email domain blocklist ───────── */
// A curated list of the most common disposable/temp mail domains.
// The server also validates via Abstract API — this is just a fast first pass.
const DISPOSABLE_DOMAINS = new Set([
  'mailinator.com','guerrillamail.com','guerrillamail.net','guerrillamail.org',
  'guerrillamail.biz','guerrillamail.de','guerrillamail.info','grr.la',
  'spam4.me','trashmail.com','trashmail.me','trashmail.net','trashmail.at',
  'trashmail.io','trashmail.org','yopmail.com','yopmail.fr','cool.fr.nf',
  'jetable.fr.nf','nospam.ze.tc','nomail.xl.cx','mega.zik.dj','speed.1s.fr',
  'courriel.fr.nf','moncourrier.fr.nf','monemail.fr.nf','monmail.fr.nf',
  'tempmail.com','temp-mail.org','tmpmail.net','tmpmail.org','throwam.com',
  'throwam.net','dispostable.com','mailnull.com','spamgourmet.com',
  'maildrop.cc','sharklasers.com','guerrillamailblock.com','grr.la',
  'guerrillamail.info','spam4.me','fakeinbox.com','fakeinbox.net',
  'mailnesia.com','spamfree24.org','spamfree24.de','spamfree24.net',
  'spamfree24.com','spamfree24.eu','discard.email','spamthisplease.com',
  '10minutemail.com','10minutemail.net','10minutemail.org','10minemail.com',
  'throwam.com','owlpic.com','tinyurl24.com','tempinbox.com','tempinbox.co.uk',
  'mailcatch.com','emailondeck.com','getonemail.com','getnada.com',
  'filzmail.com','mailforspam.com','spamoff.de','binkmail.com','bobmail.info',
  'chammy.info','devnullmail.com','dingbone.com','fudgemail.com','hailmail.net',
  'iheartspam.org','jnxjn.com','jourrapide.com','klzlk.com','llogin.com',
  'lol.ovpn.to','monemail.fr.nf','mt2009.com','mt2014.com','mt2015.com',
  'pepbot.com','proxymail.eu','rcpt.at','rklips.com','rmqkr.net',
  'safetymail.info','send22u.info','shiftmail.com','skeefmail.com',
  'slopsbox.com','smellfear.com','snkmail.com','sofimail.com','sogetthis.com',
  'spikio.com','spoofmail.de','stuffmail.de','supergreatmail.com',
  'suremail.info','tafmail.com','teewars.org','teleworm.com','teleworm.us',
  'tempr.email','thisisnotmyrealemail.com','throam.com','throwam.com',
  'tradermail.info','trash-mail.at','trash-mail.com','trash-mail.de',
  'trash-mail.io','trash2009.com','trashdevil.com','trashemail.de',
  'trashmailer.com','twinmail.de','tyldd.com','uggsrock.com','uroid.com',
  'veryrealemail.com','wetrainbayarea.com','wetrainbayarea.org',
  'wh4f.org','whyspam.me','willhackforfood.biz','willselfdestruct.com',
  'wuzupmail.net','xagloo.com','xemaps.com','xents.com','xmaily.com',
  'xoxy.net','yapped.net','yeah.net','yep.it','yogamaven.com','yuurok.com',
  'z1p.biz','za.com','zehnminutenmail.de','zippymail.info','zoemail.net',
  'zomg.info',
])

function getEmailDomain(email) {
  return email.split('@')[1]?.toLowerCase() || ''
}

/* ── Field-level validators ──────────────────────────────── */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validateFields({ name, email, message }) {
  const errs = {}
  if (!name.trim()) {
    errs.name = 'Name is required.'
  } else if (name.trim().length < 2) {
    errs.name = 'Name must be at least 2 characters.'
  }

  if (!email.trim()) {
    errs.email = 'Email address is required.'
  } else if (!EMAIL_RE.test(email.trim())) {
    errs.email = 'Please enter a valid email address.'
  } else if (DISPOSABLE_DOMAINS.has(getEmailDomain(email.trim()))) {
    errs.email = 'Disposable or temporary email addresses are not accepted. Please use your real email.'
  }

  if (!message.trim()) {
    errs.message = 'Message is required.'
  } else if (message.trim().length < 10) {
    errs.message = 'Message must be at least 10 characters.'
  }

  return errs
}

/* ── Social item ─────────────────────────────────────────── */
function SocialItem({ id, label, value, href, icon, color }) {
  return (
    <a
      href={href}
      target={id !== 'phone' && id !== 'gmail' ? '_blank' : undefined}
      rel="noopener noreferrer"
      className={styles.socialItem}
      aria-label={`${label}: ${value}`}
    >
      <div className={styles.socialIcon} style={{ background: color }}>
        {icon}
      </div>
      <div className={styles.socialText}>
        <span className={styles.socialLabel}>{label}</span>
        <span className={styles.socialValue}>{value}</span>
      </div>
      <svg className={styles.socialArrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="14" height="14">
        <path d="M5 12h14M12 5l7 7-7 7"/>
      </svg>
    </a>
  )
}

/* ── Main component ──────────────────────────────────────── */
const INITIAL = { name: '', email: '', message: '' }

export default function ContactSection() {
  const ref = useScrollReveal()
  const [fields, setFields]       = useState(INITIAL)
  const [fieldErrors, setFieldErrors] = useState({})
  const [status, setStatus]       = useState('idle')   // idle | loading | success | error
  const [serverError, setServerError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFields((prev) => ({ ...prev, [name]: value }))
    // Clear the error for this field as the user types
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setServerError('')

    // ── 1. Client-side validation ──────────────────────────
    const errs = validateFields(fields)
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs)
      // Focus the first invalid field for accessibility
      const firstErrId = Object.keys(errs)[0]
      document.getElementById(firstErrId)?.focus()
      return
    }
    setFieldErrors({})

    // ── 2. Submit ──────────────────────────────────────────
    setStatus('loading')
    try {
      const res = await fetch(CONTACT_FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name:    fields.name.trim(),
          email:   fields.email.trim(),
          message: fields.message.trim(),
        }),
      })

      const data = await res.json().catch(() => ({}))

      if (res.ok) {
        setStatus('success')
        setFields(INITIAL)
      } else {
        // Server may return a specific error message (e.g. disposable email detected on server)
        setServerError(data.error || 'Something went wrong. Please try again.')
        setStatus('error')
      }
    } catch {
      setServerError('Network error — please check your connection and try again.')
      setStatus('error')
    }
  }

  return (
    <section id="contact" className={styles.section} ref={ref}>
      <div className={styles.bgGlow} aria-hidden="true" />

      <div className="container">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's Work"
          highlight="Together"
          subtitle="Have a question or want to collaborate? I'd love to hear from you."
        />

        <div className={styles.layout}>

          {/* ── Left: Connect With Me card ────────────────── */}
          <div className={styles.infoCol}>
            <div className={styles.infoCard}>
              <div className={styles.infoDecor} aria-hidden="true">
                <div className={styles.decorCircle1} />
                <div className={styles.decorCircle2} />
              </div>
              <p className={styles.infoCardTitle}>Connect With Me</p>
              <div className={styles.socialList}>
                {LINKS.map((link) => (
                  <SocialItem key={link.id} {...link} />
                ))}
              </div>
            </div>
          </div>

          {/* ── Right: Form ───────────────────────────────── */}
          <div className={styles.formCol}>
            <div className={styles.formHeader}>
              <p className={styles.formHeaderTitle}>Contact Information</p>
              <p className={styles.formHeaderSub}>
                Fill out the form and I'll get back to you as soon as possible.
              </p>
            </div>

            {status === 'success' ? (
              <div className={styles.successCard} role="alert">
                <div className={styles.successIcon}>✓</div>
                <h3 className={styles.successTitle}>Message Sent!</h3>
                <p className={styles.successText}>
                  Thanks for reaching out. I'll get back to you as soon as possible.
                </p>
                <button className={styles.sendAnother} onClick={() => setStatus('idle')}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.form} noValidate>
                <FormInput
                  id="name" name="name" label="Your Name"
                  value={fields.name} onChange={handleChange}
                  placeholder="Your full name" required
                  error={fieldErrors.name}
                />
                <FormInput
                  id="email" name="email" label="Email Address" type="email"
                  value={fields.email} onChange={handleChange}
                  placeholder="you@example.com" required
                  error={fieldErrors.email}
                />
                <FormInput
                  id="message" name="message" label="Message" type="textarea"
                  value={fields.message} onChange={handleChange}
                  placeholder="Tell me about your project or question…" required rows={5}
                  error={fieldErrors.message}
                />

                {status === 'error' && serverError && (
                  <p className={styles.errorMsg} role="alert">
                    {serverError}
                  </p>
                )}

                <button type="submit" className={styles.submitBtn} disabled={status === 'loading'}>
                  {status === 'loading'
                    ? <><span className={styles.spinner} /> Sending…</>
                    : <>Send Message →</>}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}
