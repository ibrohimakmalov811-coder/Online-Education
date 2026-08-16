# LumiOS — Personal Learning Operating System

A premium, modern educational web application built with **Next.js 16**, **React 19**, and **Tailwind CSS 4.3**.

## Features

- **6 Pages**: Home, Learn, Goals & Roadmaps, Productivity, Learning Guide, Dashboard
- **5 Languages**: English, Uzbek, Russian, Chinese, French
- **Visual Roadmaps**: Interactive goal progression with animated nodes
- **Smart Tasks**: Learning-focused task management connected to goals
- **Learning Check-in**: Focus tracking with personalized advice
- **Study Streaks & Progress**: Dashboard with statistics
- **Aurora Design**: Glassmorphism, floating gradients, premium animations
- **Confetti Celebrations**: Task and goal completion rewards
- **Fully Responsive**: Mobile, tablet, desktop
- **LocalStorage Persistence**: All data saved in browser

## Tech Stack

| Technology | Version |
|------------|---------|
| Next.js | 16.x |
| React | 19.x |
| Tailwind CSS | 4.3 |
| PostCSS | 8.5+ |

## Project Structure

```
lumi-os/
├── app/                    # Next.js App Router
│   ├── globals.css          # Tailwind v4 theme + custom utilities
│   ├── layout.jsx           # Root layout with I18nProvider
│   ├── page.jsx             # Home (Landing)
│   ├── learn/
│   │   └── page.jsx         # Skills discovery
│   ├── goals/
│   │   └── page.jsx         # Goals & Roadmaps
│   ├── productivity/
│   │   └── page.jsx         # Task management
│   ├── guide/
│   │   └── page.jsx         # Learning Guide
│   └── dashboard/
│       └── page.jsx         # Personal Dashboard
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── AuroraBackground.jsx
│   ├── Confetti.jsx
│   ├── GoalModal.jsx
│   └── TaskModal.jsx
├── lib/
│   ├── i18n.js              # React Context i18n (5 languages)
│   └── data.js              # Mock data
├── hooks/
│   └── useLocalStorage.js   # Persistent state hook
├── next.config.mjs
├── postcss.config.mjs
├── jsconfig.json
└── package.json
```

## Getting Started

### 1. Install dependencies

```bash
cd lumi-os
npm install
```

### 2. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production

```bash
npm run build
```

The static export will be generated in the `dist/` folder.

## Tailwind CSS v4 Configuration

This project uses Tailwind CSS v4's new CSS-based configuration:

- Custom colors defined in `@theme` block in `app/globals.css`
- Custom utilities defined with `@utility`
- Animations defined with `@keyframes` and mapped in `@theme`
- No `tailwind.config.js` needed

## Internationalization

Language switching is handled via React Context with 5 fully translated languages:
- 🇬🇧 English
- 🇺🇿 O'zbek
- 🇷🇺 Русский
- 🇨🇳 中文
- 🇫🇷 Français

Selected language is persisted to `localStorage`.

## Data Architecture

All user data (skills, goals, tasks, streak, study time) is stored in `localStorage` and can be cleanly replaced with a real backend/API later without changing UI components.

## License

MIT
