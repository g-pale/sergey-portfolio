# Sergey Saburkin — Portfolio

Minimal Next.js portfolio (App Router, TypeScript, Tailwind). Dark theme, EN/RU toggle.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Run from this directory (`sergey-portfolio/`), not a nested copy.

## Content & links

| File | Purpose |
|------|---------|
| `lib/content.ts` | All copy (`content.en` / `content.ru`) |
| `lib/links.ts` | URLs, repo links, `siteUrl` for SEO |
| `public/avatar.png` | Hero photo (optional; auto-used when present, else `avatar.svg` placeholder) |

## Before deploy (Vercel)

1. Set `siteUrl` in `lib/links.ts` to your Vercel domain (replace `https://YOUR_VERCEL_DOMAIN`).
2. Add `public/avatar.png` (square, ≥384×384) to replace the SS placeholder — detected automatically.
3. `npm run build` — should pass locally.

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
