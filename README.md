# Xingli Wang (Kyra) · Portfolio site

A static, bilingual (中文 / English) portfolio. Plain HTML, CSS and JavaScript. It uses no frameworks and no external scripts or font services. The Latin fonts (Instrument Sans, IBM Plex Mono; SIL Open Font License) are stored in `fonts/`, so the site also loads in mainland China.

## Files

- `index.html`: home page with the project grid and filters
- `about.html`: education, skills and contact
- `projects/*.html`: one page per project
- `style.css`, `site.js`: styling, the language toggle, filters and the image lightbox
- `fonts/`: self-hosted Latin fonts with their licences
- `img/`: compressed images (JPEG, mostly under 300 KB each)

## Preview locally

Double-click `index.html`, or run this in Terminal from this folder:

    python3 -m http.server 8000

Then open http://localhost:8000

## Publish on GitHub Pages

1. On github.com, create a new **public** repository, e.g. `portfolio`.
2. Upload everything in this folder. Keep the folder structure: `index.html` must sit at the top level.
3. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, then **main** and **/(root)**, and save.
4. After a minute or two the site is live at `https://silviawang5888-create.github.io/portfolio/`.

Access from mainland China can be slow or unstable on GitHub Pages. Test it on mobile data in China. Keep a PDF portfolio, or a 站酷 (zcool) page, as a backup link.

## Still to do

- Upload the Lulu demo video to Bilibili and swap the YouTube link in `projects/lulu.html`, because YouTube is blocked in mainland China.
- Optional: add a resume PDF and link it from `about.html`.
- Optional: add a Chinese name to the home page and the About page.
