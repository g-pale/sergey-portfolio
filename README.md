# Sergey Saburkin — Portfolio

Minimal Next.js portfolio (App Router, TypeScript, Tailwind). Dark theme, EN/RU toggle.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Run from this directory (`sergey-portfolio/`), not a nested copy.

Live: [sergey-portfolio-xi.vercel.app](https://sergey-portfolio-xi.vercel.app). `siteUrl` in `lib/links.ts` already points there.

## Content & links

| File | Purpose |
|------|---------|
| `lib/content.ts` | All copy (`content.en` / `content.ru`) |
| `lib/links.ts` | URLs, repo links, case-study files, `siteUrl` |
| `public/avatar.png` | Hero photo (lowercase filename; required on Vercel) |

Public repositories: 4 cards (Dimatech, Social-network-Django, n8n, GuidIstanbul). Engineering case studies: 7 cards, each linking to its own file in `caseStudyFiles`. Hero still links to the case-studies repo.

## Before the next deploy

1. Edit copy in `lib/content.ts` and URLs in `lib/links.ts`.
2. Keep `public/avatar.png` lowercase.
3. `npm run lint && npm run build` locally.

## Mobile dev testing (optional, dev only)

To open the dev server from iPhone on the same Wi‑Fi, Next.js may block cross-origin HMR. **Temporarily** in `next.config.ts`:

```ts
const nextConfig: NextConfig = {
  allowedDevOrigins: ["YOUR_LAN_IP"], // e.g. 192.168.1.84 — from `next dev` → Network
};
```

Use the IP shown in the terminal (`Network: http://…`). **Do not commit** a personal IP — revert to `{}` before push, or keep the empty config and add this only locally.

`allowedDevOrigins` and `turbopack.root` affect **development only**; Vercel production ignores them.

## Deploy on Vercel

Connect the GitHub repo, root directory = this folder, framework = Next.js. No extra env vars required for the language cookie.
