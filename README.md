# Neo-Brutalist Developer Portfolio

A responsive, accessible, production-ready portfolio built with Next.js (App
Router), Tailwind CSS, Framer Motion, and a real SMTP-backed contact form.

## Stack

- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS** — design tokens for the neo-brutalist palette live in `tailwind.config.js`
- **Framer Motion** — scroll reveals, hover/tap interactions, magnetic CTA buttons
- **Nodemailer** — server-side SMTP email delivery via `app/api/contact/route.ts`
- **lucide-react** — icon set

## 1. Install

```bash
npm install
```

## 2. Configure the contact form (SMTP)

Copy the example env file and fill in real credentials — **never commit this file**:

```bash
cp .env.example .env.local
```

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
CONTACT_TO_EMAIL=your-email@gmail.com
```

Credentials are only ever read server-side inside the API route
(`app/api/contact/route.ts`) — they are never sent to the browser.

### If you use Gmail

Gmail blocks plain password SMTP login. You need an **App Password**:

1. Turn on 2-Step Verification on the Google account.
2. Go to Google Account → Security → App passwords.
3. Generate a password for "Mail" and use it as `SMTP_PASS`.
4. Use `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`.

Any standard SMTP provider works too (Zoho, Resend's SMTP relay, SendGrid,
your domain host's SMTP, etc.) — just swap in their host/port/credentials.

## 3. Run locally

```bash
npm run dev
```

Visit `http://localhost:3000`. Submit the contact form to send a real test
email end-to-end once `.env.local` is filled in.

## 4. Personalize content

All copy — name, bio, skills, projects, experience, certificates, socials —
lives in one place: **`lib/data.ts`**. Edit that file; no need to touch
components for content changes.

Replace `/public/resume.pdf` with a real resume (the Navbar's "Resume" button
links to `/resume.pdf`).

## 5. Deploy

This is a standard Next.js app — deploys cleanly to **Vercel**, Netlify, or
any Node hosting:

```bash
vercel deploy
```

Add the same SMTP env vars in your hosting provider's dashboard (Vercel →
Project → Settings → Environment Variables).

## Accessibility & quality notes

- Semantic landmarks (`header`, `nav`, `main`, `footer`), labeled form fields,
  `aria-live` region on the contact form status, visible focus rings.
- Respects `prefers-reduced-motion` (see `Reveal.tsx` and `globals.css`).
- Color palette was chosen for contrast against black borders and text; if you
  swap in a new accent color, re-check contrast (WCAG AA, 4.5:1 for body text).
- Images use `next/image` with descriptive `alt` text.
- Run `npm run build && npx next start` and audit with Lighthouse
  (Chrome DevTools → Lighthouse → Accessibility) after personalizing content
  and images — swapping in your own project screenshots/certificate images is
  the biggest lever for a 90+ score, since the placeholder Unsplash images are
  unoptimized for a specific device size.

## Anti-spam on the contact form

- Server-side validation (name/email/message) in `app/api/contact/route.ts`.
- Hidden honeypot field (`company_website`) — bots that fill it are silently
  dropped without sending an email.
- Lightweight in-memory rate limiter (3 requests/minute per IP). This resets
  on cold starts/redeploys — for high-traffic production use, swap in a
  durable store like Upstash Redis.

## Project structure

```
app/
  api/contact/route.ts   # SMTP email API route
  layout.tsx              # fonts + theme provider
  page.tsx                # composes all 9 sections
  globals.css
components/
  Navbar, Hero, About, Skills, Projects,
  Experience, Certificates, Contact, Footer
  ThemeProvider.tsx / ThemeToggle.tsx
  ui/                      # Button, Card, Badge, Tag, ProgressBar, Tooltip, Alert, Reveal
lib/
  data.ts                  # all content — edit here to personalize
```
