# My Tasks

A minimal, responsive todo list web app built with plain HTML, CSS, and JavaScript. Tasks are saved locally in the browser using `localStorage` — no backend or build step required.

## Features

- Add, complete, and delete tasks with smooth animations
- Filter between **All**, **Active**, and **Completed** tasks
- Live remaining-task counter and today's date
- Persistent storage in `localStorage` with safe error handling
- Responsive dark UI with mobile-friendly controls and keyboard accessibility

## Run Locally

Open `index.html` directly in your browser, or serve the folder with any static server:

```bash
npx serve .
```

## Deploy to GitHub Pages

1. Push this repository to GitHub (default branch: `main`).
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then click **Save**.

## Deploy to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Leave the framework preset as **Other** (no build command or output directory change needed — `vercel.json` is already configured with security headers and clean URLs).
4. Click **Deploy**.

## Notes

- Tasks are stored per browser in `localStorage`, so they stay private to each user's device and are not synced across devices.
- Google Fonts (`Inter`) and Font Awesome icons load from CDNs; the core app and custom checkbox checkmark still work offline.
