# saketodin.github.io

My portfolio website: plain HTML and CSS built by a small Node script, with no packages to install.

```bash
npm run preview   # build and open http://localhost:4321
npm run check     # build, then check links and project data
```

- **Text and projects:** `src/data.mjs`
- **Look:** `src/style.css`
- **CV:** save it as `public/Saket-Gupta-CV.pdf` and a Download CV button appears

Pushing to `main` publishes the site through GitHub Pages (`.github/workflows/pages.yml`). In the repository,
set **Settings > Pages > Source** to **GitHub Actions** once.

The font is [Geist](https://github.com/vercel/geist-font), under the SIL Open Font License 1.1.
