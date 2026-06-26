# Manasa Kallam — Portfolio

A unique, interactive dark-theme personal portfolio built with Next.js, Framer Motion, and React Three Fiber.

---

## Features

- **Hero** — animated name, morse code, ASCII art with glitch effect, typewriter taglines, Three.js neural graph background
- **About** — animated counters, bio
- **Experience** — accordion timeline
- **Skills** — category tabs with animated progress bars
- **Projects** — 3D tilt cards with modals, GitHub links
- **Interests** — Anime character cards (local images), Harry Potter spell caster canvas, 3D puppy + tree models, playable chess vs AI
- **Tools** — Pomodoro timer, Task Manager (Kanban + Calendar), Finance Tracker
- **Contact** — EmailJS form with mailto fallback (always works even without config)
- Minimal monochrome cursor (dot + ring), dot-grid background, black/grey/white palette

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router) |
| Styling | Tailwind CSS v4 (CSS-first `@theme` config) |
| Animations | Framer Motion v12 |
| 3D | React Three Fiber + Drei |
| Chess | chess.js v1 + react-chessboard v5 |
| Email | @emailjs/browser |
| Icons | lucide-react v1 + inline SVGs |
| Fonts | Space Grotesk, JetBrains Mono, Inter |

---

## Local Setup

### 1. Clone & install

```bash
git clone https://github.com/mk-1011/<repo-name>.git
cd <repo-name>
npm install
```

### 2. Configure EmailJS (contact form)

The contact form sends email via [EmailJS](https://emailjs.com) — no server needed.

1. Create a free account at [emailjs.com](https://emailjs.com)
2. **Add a service** — connect your Gmail account → note the **Service ID**
3. **Create a template** with these exact variables:
   - `{{from_name}}` — sender's name
   - `{{from_email}}` — sender's email
   - `{{subject}}` — message subject
   - `{{message}}` — message body
   - Set **To email** to your address
   - Note the **Template ID**
4. Go to **Account → API Keys** → note your **Public Key**
5. Create `.env.local` in the project root:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxxxxxx
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxxxxxx
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxxxxxx
```

> Without these env vars the form falls back to opening your email client (`mailto:`) with the form content pre-filled — so the contact form always works.

### 3. Run dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Build

```bash
npm run build
```

---

## Deploy to Vercel (recommended)

### Option A — GitHub Integration

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **New Project** → import the repo
3. Vercel auto-detects Next.js — no framework config needed
4. Add environment variables in **Project Settings → Environment Variables**:
   - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
   - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
   - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
5. Click **Deploy** — every push to `main` triggers a re-deploy automatically

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel login
vercel
```

Add env vars via the CLI prompt or in the Vercel dashboard after the first deploy.

---

## Deploy to Netlify

1. Push to GitHub
2. Go to [netlify.com](https://netlify.com) → **New site from Git**
3. Build command: `npm run build`
4. Publish directory: `.next`
5. Add env vars in **Site Settings → Environment variables**
6. Deploy

Add `@netlify/plugin-nextjs` to `netlify.toml` for full Next.js compatibility:

```toml
[[plugins]]
package = "@netlify/plugin-nextjs"
```

---

## Deploy to GitHub Pages (static export)

Add `output: "export"` to `next.config.ts`:

```ts
const nextConfig: NextConfig = {
  output: "export",
  // ...
}
```

Build outputs to `/out` — push that folder to your `gh-pages` branch.

> This portfolio is fully client-side so static export works without limitations.

---

## Content Customization

All personal data lives in `src/lib/data.ts`:

| Export | What to edit |
|---|---|
| `personal` | Name, email, GitHub, LinkedIn, taglines, bio |
| `education` | Degrees, schools, courses |
| `experience` | Jobs, bullets, tags |
| `projects` | Projects, descriptions, GitHub links |
| `skills` | Skill categories and proficiency levels |
| `interests` | Anime favorites, descriptions, accent colors |

### Resume

Place your resume PDF at `public/ManasaKallam.pdf` — the navbar "Resume ↗" link points here.

### Anime character images

Drop character photos into `public/anime/` with these exact filenames:

```
public/anime/naruto.jpg
public/anime/gojo.jpg
public/anime/tanjiro.jpg
public/anime/frieren.jpg
public/anime/levi.jpg
```

If a file is missing, the card shows a placeholder until you add it — no code change needed.

### Colors

All colors are defined in `src/app/globals.css` inside the `@theme {}` block:

```css
--color-teal:       #c8965c;   /* primary accent — warm amber/sienna */
--color-mk-purple:  #8b7fd0;   /* secondary — muted violet */
--color-mk-amber:   #e8b84a;   /* tertiary — golden */
--color-bg:         #07060c;   /* background */
--color-surface:    #0d0b12;   /* card backgrounds */
```

---

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Tailwind v4 @theme, keyframes, base styles
│   ├── layout.tsx           # Root layout, fonts, cursor
│   ├── page.tsx             # Main portfolio (Hero → Contact)
│   ├── interests/page.tsx   # Interests page
│   └── tools/page.tsx       # Tools page
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # Floating pill navbar
│   │   └── Footer.tsx
│   ├── sections/            # Hero, About, Experience, Skills, Projects, Contact
│   ├── interests/           # SpellCaster, Pup3D, Tree3D, F1Car3D, ChessGame
│   ├── tools/               # Pomodoro, TaskManager, MiniCalendar, KanbanBoard
│   └── ui/                  # NeuralGraph, AsciiArt, MorseCode, TerminalText, CursorTrail
└── lib/
    ├── data.ts              # All portfolio content
    └── utils.ts             # Helper functions (morse code, etc.)
```

---

## Known API Quirks

- **lucide-react v1** dropped `Github` and `Linkedin` icons — use `src/components/ui/SocialIcons.tsx`
- **react-chessboard v5** uses `<Chessboard options={{ ... }} />` not individual props
- **Framer Motion v12** bezier ease must be typed tuple: `[0.22, 1, 0.36, 1] as [number,number,number,number]`
- **Tailwind v4** is CSS-first — customize in `@theme {}` in globals.css, no `tailwind.config.ts`

---

## Pre-deploy checklist

- [ ] `public/ManasaKallam.pdf` — your resume
- [ ] `public/anime/naruto.jpg`, `gojo.jpg`, `tanjiro.jpg`, `frieren.jpg`, `levi.jpg` — character photos
- [ ] EmailJS account set up and env vars ready (`NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`)
- [ ] Add those 3 env vars in Vercel dashboard before deploying
- [ ] `npm run build` passes locally — `✓ Compiled successfully`

---

## License

MIT — fork it, customize it, make it yours.
