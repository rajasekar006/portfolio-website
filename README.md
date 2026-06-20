# Personal Portfolio Website

A production-ready personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Features

- Sticky navbar with mobile menu
- Scroll progress indicator
- Loading screen & cursor glow effect
- Glassmorphism UI with purple + cyan accents
- Animated skill & project cards
- Project filtering by category
- Contact form with validation & toast
- Centralized links configuration
- SEO optimized
- Fully responsive, mobile-first design

## Getting Started

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

## Customize

Edit `data/links.ts` to update all external links:

```ts
export const LINKS = {
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  email: "mailto:your.email@example.com",
  instagram: "https://instagram.com/yourusername",
  resume: "/resume.pdf",
  projects: { ... },
};
```

Replace `SITE.name` in the same file with your name.

Replace `public/resume.pdf` with your actual resume.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and import the repository.
3. Vercel auto-detects Next.js — click **Deploy**.
4. Your portfolio will be live in minutes.

Alternatively, use the Vercel CLI:

```bash
npx vercel
```

## Project Structure

```
app/              → Next.js App Router pages & layout
components/
  layout/         → Navbar, Footer, ScrollProgress, etc.
  sections/       → Hero, About, Skills, Projects, Resume, Contact
  ui/             → Reusable UI components
data/             → links.ts, projects, skills, about content
hooks/            → Custom React hooks
public/           → Static assets (resume.pdf)
styles/           → Additional CSS animations
```

## Tech Stack

- [Next.js](https://nextjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
