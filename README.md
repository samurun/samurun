# Hi 👋 I'm Fadlan

💻 Full Stack Web Developer (front-end focused)
📍 Bangkok, Thailand

I build scalable, high-performance web applications with a great user experience, and I enjoy turning complex problems into clean, maintainable code.

🌐 **Portfolio:** https://samurun-xi.vercel.app

---

## 🚀 Tech Stack

- ⚡ TypeScript, JavaScript
- ⚛️ React, Next.js
- 🧠 Node.js, NestJS
- 🗄 PostgreSQL
- 🎨 Tailwind CSS, MUI, shadcn/ui
- 🐳 Docker

## 🧩 What I Do

- Build scalable web applications
- Design reusable UI and design systems
- Develop dynamic form and dashboard systems
- Data visualization and interactive platforms

## 📌 Experience Highlights

- Built a disaster data visualization platform
- Developed a schema-based dynamic form system
- Created blockchain and NFT web applications
- Developed carbon footprint and mapping applications

---

## 🛠 About this site

This repo is the source of my portfolio. It is a single page, plus a hiking log:

- **Hero**: a small terminal that types `whoami`, my latest GitHub push and what I'm playing on Spotify
- **Projects**: my public GitHub repos tagged with the `portfolio` topic
- **Experience**: a dated timeline, shared with the resume
- **Hiking** (`/hiking`): every trip from my Strava export, as a year timeline on a trail of footprints
- **Resume** (`/api/resume`): a PDF rendered at build time from the same data as the page

Built with Next.js 16 (App Router), React 19 with the React Compiler, Tailwind CSS v4, shadcn/ui and `@react-pdf/renderer`. Motion uses plain CSS transitions; there is no animation library. It is deployed on Vercel.

### Run it locally

Uses [bun](https://bun.sh):

```bash
bun install
bun dev          # http://localhost:3000
bun run build    # production build
bun run lint
```

Optional environment variables (the site works without them):

| Variable | Used for |
| --- | --- |
| `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, `SPOTIFY_REFRESH_TOKEN` | Now playing in the header, hero and footer |
| `GITHUB_TOKEN` | A higher GitHub API rate limit for the project cards |

### Update the hiking log

The hiking data comes from a Strava bulk export (Settings → My Account → Download or Delete Your Account), not the Strava API:

```bash
bun scripts/import-hikes.ts ~/Downloads/export_123456
```

This writes `src/data/hikes.json` with totals only (no routes or coordinates). Trip names live in `src/data/hike-names.json`, keyed by each trip's start date; the script lists any trip that doesn't have a name yet.

---

## 📫 Contact

- Email: fadlan.jehteerokee@gmail.com
- [LinkedIn](https://www.linkedin.com/in/fadlan-jehteerokee)

⭐ Always learning and exploring new technologies
