# Portfolio: Nagendra Singh Rawat

Personal portfolio built with Next.js (App Router) and exported as a static site.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
```

## Edit content

All text lives in `data/profile.ts`:

| What | Where |
|---|---|
| Name, role, summary, photo, resume link | `profile` |
| Email, phone, LinkedIn, GitHub | `contact` |
| Project cards (text, stack, screenshots) | `projects` |
| Work history | `experience` |
| "What I do" bullet points | `whatIDo` |
| Hover cards on the architecture diagram | `stackNotes` |
| Degrees | `education` |

Files:

- **Photo:** `public/photo.webp` (shown on the site). `public/photo.jpg` is the original.
- **Resume:** `public/Nagendra-Rawat-Resume.pdf`. When you replace it, use a new file name and update `profile.resume`, because Vercel's CDN can keep serving an old file at the same path.
- **Screenshots:** add to `public/projects/` and list them under the project's `images`.

## Code layout

- `app/page.tsx`: the page (sections, skill icons, impact numbers)
- `app/ui/StackDiagram.tsx`: the interactive "My stack in action" diagram (kill-a-worker demo, live logs, hover cards)
- `app/ui/Illustrations.tsx`, `app/ui/BrandLogos.tsx`: SVG illustrations and custom logos
- `app/ui/light.css`: all styling (light and dark mode)
- `app/Motion.tsx`: scroll-reveal animations

## Build & deploy

```bash
npm run build      # writes a static site to ./out
```

- **Vercel (easiest):** push to GitHub, import the repo at vercel.com and deploy with the default settings. You can add a custom domain in Project → Settings → Domains.
- **Netlify:** build command `npm run build`, publish directory `out`.
- **Any web host:** upload the contents of `out/`.
