# Somicus

Automation infrastructure for existing enterprise software.

A single-screen, bilingual (`DE` / `EN`) landing page built with Next.js 16, React 19, Tailwind CSS v4, Vercel Analytics, and Gmail SMTP inquiry delivery (`POST /api/contact`).

## Local Development

```bash
pnpm install
pnpm dev
```

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

- `NEXT_PUBLIC_APP_URL` — Public site URL (`https://www.somicus.com`)
- `SOMICUS_CONTACT_EMAIL` — Destination inbox for pilot requests
- `SOMICUS_CONTACT_GMAIL_APP_PASSWORD` — Gmail App Password for SMTP delivery
