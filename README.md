# Vince Maglambayan — Portfolio

A responsive React + Vite portfolio presenting software development, embedded systems, IoT, robotics, selected projects, experience, and achievements.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Vite will print a local development URL in the terminal.

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Deploy

This project is configured for Vercel with the following settings:

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

Connect the GitHub repository to Vercel to enable automatic deployments on pushes to the production branch.

## Editing the portfolio in the browser

Open the site with `#edit` at the end of the address (for example `https://your-site.vercel.app/#edit`) or press `Ctrl/Cmd + Shift + E`. An **Edit site** button then stays available in that browser only, so visitors never see it.

The editor lets you change the colorway (with a live contrast check), background photos or slideshows for every section (choose which side of the panel they appear on), projects and their images, text, skills, and timeline. Edits are saved in your browser. To publish them for everyone:

1. Open **Backup** in the editor and download `content.json`.
2. Replace `src/content.json` with the downloaded file.
3. Commit and push. Vercel redeploys automatically.

Tip: images you upload are compressed and stored inside `content.json`. For many large images, put the files in a `public/images/` folder and add them by link (for example `/images/flood-1.jpg`) instead.

## Project structure

```text
vince-portfolio/
├── index.html
├── package.json
├── src/
│   ├── App.jsx
│   ├── Editor.jsx
│   ├── store.jsx
│   ├── content.json
│   ├── index.css
│   ├── enhance.css
│   └── main.jsx
└── README.md
```

## Design notes

The interface uses a dark, futuristic engineering visual direction with responsive layouts, CSS-built technical illustrations, subtle reveal animations, project-detail dialogs, and reduced-motion support. Project facts and credentials are maintained in the React source so they can be updated as the portfolio evolves.
