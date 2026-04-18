@AGENTS.md

# Manasa Kallam — Portfolio

A unique, interactive dark-theme portfolio built with Next.js 16, Framer Motion, and React Three Fiber.

## Tech Stack

| Layer        | Choice                        | Why                                          |
|---|---|---|
| Framework    | Next.js 16 (App Router)       | Static export, routing, performance          |
| Styling      | Tailwind CSS v4 (CSS-first)   | Dark theme via `@theme` in globals.css       |
| Motion       | Framer Motion v12             | React-native animations, scroll, gestures    |
| 3D           | React Three Fiber + Drei      | Neural graph background in hero              |
| Chess        | chess.js v1 + react-chessboard v5 | Playable chess on interests page         |
| Email        | @emailjs/browser              | Client-side contact form                     |
| Icons        | lucide-react v1 + inline SVGs | Note: Github/Linkedin are inline SVGs        |
| Fonts        | Space Grotesk, JetBrains Mono, Inter (next/font) | Display, code, body |

## Design System

**Color Palette** (defined in `src/app/globals.css` `@theme` block):
- `--color-bg: #07070f` — deep space dark
- `--color-surface: #0d0d1a` — card backgrounds
- `--color-teal: #00d9bb` — primary accent (AI/tech)
- `--color-mk-purple: #7c3aed` — secondary accent
- `--color-mk-amber: #f59e0b` — warm accent (interests page)
- `--color-text: #e2e8f0` / `--color-muted: #94a3b8` / `--color-faint: #475569`

**Typography**:
- `font-display` → Space Grotesk (headings)
- `font-mono` → JetBrains Mono (code, morse code, labels)
- `font-body` → Inter (paragraphs)

## Pages

| Route         | Description                                               |
|---|---|
| `/`           | Main portfolio: Hero, About, Experience, Skills, Projects, Contact |
| `/interests`  | Personal interests: Anime, F1, Cars, Pets, Nature + Chess game |
| `/tools`      | Productivity suite: Pomodoro, Task Manager, Calendar      |

## Key Components

- `src/components/ui/NeuralGraph.tsx` — Three.js animated neural network (hero background, SSR-disabled)
- `src/components/ui/AsciiArt.tsx` — Character-by-character build animation with periodic glitch
- `src/components/ui/MorseCode.tsx` — Animated morse code dots/dashes for "MANASA KALLAM"
- `src/components/ui/TerminalText.tsx` — Typewriter cycling through taglines
- `src/components/ui/CursorTrail.tsx` — Custom teal cursor with particle trail
- `src/components/interests/ChessGame.tsx` — Playable chess vs. random AI (react-chessboard v5)
- `src/components/tools/Pomodoro.tsx` — 25/5/15 min timer, SVG ring, Web Audio API ambience
- `src/components/tools/TaskManager.tsx` — Priority tasks, localStorage, animated completions
- `src/components/tools/MiniCalendar.tsx` — Month calendar with note-taking per day

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure EmailJS (contact form)

The contact form sends to `manasauni02@gmail.com` via EmailJS.

1. Sign up free at [emailjs.com](https://emailjs.com)
2. Add a service → connect Gmail → note the **Service ID**
3. Create a template with these variables:
   - `{{from_name}}`, `{{from_email}}`, `{{subject}}`, `{{message}}`
   - Set **To email** = `manasauni02@gmail.com`
   - Note the **Template ID**
4. Go to Account → API Keys → note the **Public Key**
5. Create `.env.local`:
   ```
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxxxxxx
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxxxxxx
   ```

### 3. Run dev
```bash
npm run dev
```

### 4. Deploy to Vercel
Connect GitHub repo at vercel.com. Add the 3 `NEXT_PUBLIC_EMAILJS_*` env vars in Vercel dashboard.

## Content Updates

All content lives in `src/lib/data.ts`. To add UFIT job details, update the `experience` array entry with id `"ufit"`.

## Known API Quirks (important for future sessions)

- **lucide-react v1** dropped `Github` and `Linkedin` — use `src/components/ui/SocialIcons.tsx`
- **react-chessboard v5** uses `<Chessboard options={{ ... }} />` not individual props
- **Framer Motion v12** requires bezier ease as typed tuple: `[0.22, 1, 0.36, 1] as [number,number,number,number]`
- **Three.js `<line>`** conflicts with SVG — use `<Line>` from `@react-three/drei`
- **Tailwind v4** uses CSS-first config: customize in `@theme {}` block in `globals.css`, no `tailwind.config.ts`

## Changelog

### v1.0.0 — 2026-04-18
- Initial build: full portfolio with all sections
- Hero: AnimatedName letter-by-letter, MorseCode animation, AsciiArt with glitch, NeuralGraph (Three.js), TerminalText typewriter
- Sections: About (animated counters), Experience (accordion timeline), Skills (category tabs + bars), Projects (3D tilt cards + modal), Contact (EmailJS form)
- Interests page: Anime, F1, Cars, Pets, Nature, Chess (playable vs random AI)
- Tools page: Pomodoro (Web Audio API ambient sounds), TaskManager (localStorage), MiniCalendar (localStorage notes)
- Custom cursor with teal particle trail
- Dark theme, dot-grid background, scanline + glitch animations
