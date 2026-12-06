# Shokureki · 職歴

Shokureki is a browser-based editor for English CVs and Japanese job application documents. Edit a document alongside its A4 preview, keep a separate version for each application, and export a print-ready PDF.

**[Open Shokureki](https://alpaarx.github.io/shokureki/)**

![Shokureki on desktop with the English CV Markdown editor beside its A4 preview](docs/screenshots/desktop-cv.webp)

## Document formats

| Format | What it covers |
| --- | --- |
| [English CV](https://alpaarx.github.io/shokureki/) | A Markdown résumé for international applications |
| [履歴書 · Rirekisho](https://alpaarx.github.io/shokureki/rirekisho/) | Personal details, education, work history, qualifications, and an optional ID photo |
| [職務経歴書 · Shokumu keirekisho](https://alpaarx.github.io/shokureki/shokumu/) | A detailed career history with roles, responsibilities, and achievements |

## How it works

1. Pick a document and use **+** to create a version from its template.
2. Edit your draft and scroll through the live A4 preview. On mobile, switch between **Edit** and **Preview**.
3. Choose **Export PDF**, then use your browser’s print dialog to save the document as a PDF.

Drafts and versions save automatically in your browser’s local storage. The app has no account or backend. The interface is available in English and Japanese, with light and dark themes.

<img src="docs/screenshots/mobile-rirekisho.webp" alt="Japanese rirekisho editor on mobile in dark mode" width="320">

## Development

Shokureki uses React, Vite, and Tailwind CSS, and deploys as a static site on GitHub Pages.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Run `npm run build` to create the deployable site in `dist/`.
