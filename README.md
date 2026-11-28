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

## Project structure

```text
vince-portfolio/
├── index.html
├── package.json
├── src/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
└── README.md
```

## Design notes

The interface uses a dark, futuristic engineering visual direction with responsive layouts, CSS-built technical illustrations, subtle reveal animations, project-detail dialogs, and reduced-motion support. Project facts and credentials are maintained in the React source so they can be updated as the portfolio evolves.
