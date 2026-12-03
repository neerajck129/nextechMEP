# Nextech MEP Solutions — Website

React + Vite + Tailwind CSS v4 + GSAP (ScrollTrigger) + React Router.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # preview the build
```

## Pages
`/` Home · `/about` About · `/projects` Project Collage · `/contact` Contact · any other path → 404.
When hosting, configure a SPA fallback so direct visits to `/about` etc. serve `index.html`
(Vercel: add `vercel.json` with a rewrite of `/(.*)` to `/`; Netlify: `public/_redirects` containing `/* /index.html 200`).

## Replace the logo and images
All images live in `public/images/` (paths are referenced from `src/data/`):

| What | File |
| --- | --- |
| Logo | `public/images/logo.png` (favicon: `public/favicon.png`) |
| Home hero | `hero-building.jpg` |
| Home intro | `company-vision.jpg` |
| About hero / overview | `about-hero.jpg`, `about-overview.jpg` |
| Projects hero | `projects-hero.jpg` |
| Projects | `projects/*.jpg` |
| Services | `services/*.jpg` |

Keep the same file names to swap an image, or change the path in the data file.
Current images are flat grey placeholders. Missing images fall back to a grey block with no layout shift.

## Edit content
- Company details, phone, WhatsApp, email, optional address / map / socials: `src/data/siteConfig.js`
- Services: `src/data/services.js`
- Projects and filter categories: `src/data/projects.js` (sample entries are marked `placeholder: true`)
- Workflow stages, About process, capabilities: `src/data/workflow.js`
- Colours: CSS variables at the top of `src/styles/global.css`

Optional fields (address, map, hours, social links) stay hidden until filled in.

## Contact form
Submission is WhatsApp-only: the form validates, builds a message, and opens
`https://wa.me/919645015578?text=<encoded message>` in a new tab. The visitor reviews and sends it manually.
Nothing is sent to any server and the form is not cleared.

## Animation
`src/hooks/useReveal.js` drives scroll reveals via data attributes (`data-split`, `data-fade`, `data-stagger`,
`data-mask`, `data-line`). No pinned sections or scroll hijacking. `prefers-reduced-motion` disables GSAP motion
and content stays visible.
