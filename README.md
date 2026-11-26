# Shivam K. — Portfolio

Production-quality personal portfolio for Shivam K., backend and systems engineering student.

## Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS + CSS custom properties
- **Motion:** Framer Motion, Lenis (smooth scrolling)
- **Theming:** next-themes (dark/light, system default)
- **Icons:** Lucide React

---

## Getting started

### Prerequisites

- Node.js 18+ and npm

### Install and run

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Editing content

**All content lives in one file:** `data/portfolio.ts`

| What to change | Where |
|---|---|
| Name, email, links, status pill | `identity` object |
| About paragraph | `about` string |
| Education details | `education` object |
| Projects (name, summary, stack, facts, write-up) | `projects` array |
| Skill groups and skills | `skillGroups` array |
| Certifications | `credentials` array |
| Problem-solving stats | `problemSolving` object |
| Site title, description, URL | `siteMetadata` object |

### Adding real URLs

In `data/portfolio.ts`, find the `// TODO` comments and replace empty strings with real URLs:

```ts
export const identity = {
  // ...
  github: "https://github.com/your-handle",   // ← replace
  linkedin: "https://linkedin.com/in/your-handle",
  leetcode: "https://leetcode.com/your-handle",
};
```

Links with empty strings are hidden automatically — you do not need to remove any code.

---

## Adding the résumé

Place your PDF at:

```
public/Shivam_K_Resume.pdf
```

The download button links to `/Shivam_K_Resume.pdf` automatically.

---

## Adding project screenshots

Screenshots are optional. Place them at:

```
public/projects/<slug>.png
```

For example:
- `public/projects/storage-engine.png`
- `public/projects/cropswise.png`
- `public/projects/agentos.png`

If a file does not exist, the project panel shows the SVG diagram instead.

---

## Deploying to Vercel

This project deploys to Vercel with zero configuration.

1. Push the repository to GitHub (or GitLab / Bitbucket).
2. Import the repository in the [Vercel dashboard](https://vercel.com/new).
3. Leave all settings at their defaults and click **Deploy**.

Vercel automatically detects Next.js and sets the correct build command (`next build`).

### Custom domain

After deploying, go to **Settings → Domains** in the Vercel dashboard and add your domain. Update `siteMetadata.url` in `data/portfolio.ts` to match.

---

## Customizing the theme

Colors are CSS custom properties in `app/globals.css`. Both dark and light values are defined in `:root` and `.dark`. Tailwind classes are built on top of these variables.

## Keyboard shortcuts

- **⌘K / Ctrl+K** — open the command palette (navigate, copy email, toggle theme)

---

## Accessibility

- Skip-to-content link at the top
- Semantic landmarks (`<main>`, `<section>`, `<nav>`, `<footer>`)
- One `<h1>`, logical heading order
- Visible focus rings on every interactive element
- Full keyboard operation for the demo, overlay, and command palette
- `prefers-reduced-motion` respected throughout
- `prefers-contrast: more` and `prefers-reduced-transparency` make glass surfaces opaque
