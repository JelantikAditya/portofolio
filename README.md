# Portfolio Website

A minimalist, professional, and modern developer portfolio built per the
[PRD](./PRD.md). Single-page scroll (Hero, About, Skills, Projects, Experience,
Contact) plus per-project case-study pages, with a functional contact form,
dark/light mode, and gradient accents.

## Tech stack

- **Next.js** (App Router) + **TypeScript**
- **Tailwind CSS** for styling (gradient design tokens via CSS variables)
- **Framer Motion** for scroll/entrance animations (respects `prefers-reduced-motion`)
- **lucide-react** icons
- **next-themes** for no-flash dark/light mode
- **Zod** validation + **Resend** for the contact form API route

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Build & run production:

```bash
npm run build
npm start
```

## Configuration

Copy `.env.example` to `.env.local` and fill in values:

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | API key for sending contact emails via [Resend](https://resend.com). If unset, the form validates and logs server-side without sending (great for local dev). |
| `CONTACT_TO_EMAIL` | Where contact messages are delivered. |
| `CONTACT_FROM_EMAIL` | Verified sender address. |
| `NEXT_PUBLIC_SITE_URL` | Public site URL (used for metadata, sitemap, robots, Open Graph). |

## Customizing content

All content lives in `src/content/` — no database needed:

- `site.ts` — name, role, tagline, email, socials, nav links
- `skills.ts` — skill categories
- `projects.ts` — projects + case studies (also drives `/projects/[slug]`)
- `experience.ts` — work & education timeline

Swap the brand gradient by editing the `--brand-1/2/3` CSS variables in
`src/app/globals.css` (the PRD's Options A/B/C are documented there). Replace
`public/cv.pdf` with your real CV.

## Project structure

```
src/
├── app/
│   ├── layout.tsx            # Root layout, fonts, theme, metadata
│   ├── page.tsx              # Home (all sections + JSON-LD)
│   ├── globals.css           # Theme tokens + base/component styles
│   ├── sitemap.ts / robots.ts
│   ├── projects/[slug]/page.tsx  # Case-study pages
│   └── api/contact/route.ts  # Contact form endpoint (Zod + rate limit + Resend)
├── components/               # UI + section components
├── content/                  # Editable data (TS)
└── lib/                      # validation, rate-limit, utils
```

## Deployment

Deploy to **Vercel** (native for Next.js). Set the env vars above in the
project settings, add your custom domain, and enable Vercel Analytics.
```
