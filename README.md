# Kasama VA website

A multi-page website for Kasama VA Inc., a Philippine-based global collaboration business, starting with virtual assistant services for small businesses in the United States and Canada.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion and Lucide icons.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3001
npm run build      # production build
npm start          # serve the production build
npm run typecheck
```

> The scripts use the webpack bundler (`--webpack`). On the machine this site was built on, Turbopack (the Next 16 default) crashed during the build. Once that is fixed upstream, you can remove the flag.

## Rebranding: one file

Everything that identifies the business lives in **`src/config/site.ts`**:

| Setting | What it controls |
| --- | --- |
| `name`, `legalName` | Header, footer, page titles, metadata, legal pages |
| `url` (or `NEXT_PUBLIC_SITE_URL`) | Canonical URLs, sitemap, Open Graph |
| `email.*` | Contact cards, footer, form email fallback, legal pages |
| `phone` | Shown only when set |
| `socials` | Shown only when an `href` is set, so no dead links |
| `mission`, `philosophy`, `footerStatement` | Brand copy used across pages |

- **Logo:** `src/components/layout/Logo.tsx` (`LogoMark`), plus `src/app/icon.svg` (favicon) and `src/app/opengraph-image.tsx` (social sharing image).
- **Colors and fonts:** the tokens in `src/app/globals.css` (`@theme`) and the fonts in `src/app/layout.tsx`.
- **Photos:** `src/assets/images/` (Unsplash License). Alt text lives in `src/lib/images.ts`.
- **Page copy that's shared between pages** (analogies, services, values, workflow steps): `src/content/index.ts`.

## Forms

All four forms (Services, For Businesses, Join, Contact) are defined in `src/lib/forms/definitions.ts`. The browser and the server use the same definitions, so validation always matches.

Submissions go to `POST /api/inquiry` (`src/app/api/inquiry/route.ts`), which validates them again on the server and then:

- **Email (primary):** if `SMTP_HOST`, `SMTP_USER` and `SMTP_PASS` are set, the submission is emailed to `FORMS_TO_EMAIL` (default `phongcao@kasamava.com`), with Reply-To set to the visitor's address.
- **Webhook (optional):** if `FORMS_WEBHOOK_URL` is set, the submission is also posted as JSON.
- **If nothing is configured:** responds `503 not_configured`. The visitor is told plainly that **nothing was sent** and gets a button that opens their email app with all their answers filled in.

A hidden honeypot field filters out simple spam bots.

Copy `.env.example` to `.env.local` to configure.

## Before launch

- [ ] Confirm the company details (legal name, address, SEC registration number) in `src/config/site.ts`
- [ ] Set `NEXT_PUBLIC_SITE_URL` and the `SMTP_*` variables in your hosting environment, then send a test message from /contact
- [ ] Add social profile URLs (optional)
- [ ] Have the Privacy Policy and Terms (`src/app/privacy`, `src/app/terms`) reviewed by a qualified professional; they are templates
- [ ] Confirm the policy statements in the copy match how you operate (e.g. "we never charge applicants a fee", "every message is read by a person")
- [ ] Decide whether to keep the quoted "Think Different" passage (see below)

## About the quoted passage

The Philosophy page (`src/components/philosophy/CrazyOnes.tsx`) and a homepage teaser (`src/components/home/SeeDifferently.tsx`) quote Apple's 1997 "Think Different" text, with attribution. That text is Apple's copyrighted advertising copy, and "Think Different" is an Apple trademark. Quoting it on a commercial site carries some legal risk, so get advice before launch. If you'd rather not keep it, delete the `<CrazyOnes />` and `<SeeDifferently />` lines in `src/app/philosophy/page.tsx` and `src/app/page.tsx`. The "round peg" interpretation section can stay on its own.
