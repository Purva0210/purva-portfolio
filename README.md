<div align="center">

<img src="readme-assets/purva-hero.gif" alt="PURVA.exe: Hello, I'm Purva. Final year student, AI & DS, Cyber Security. Dream big, build more." width="640" />

</div>

<img src="readme-assets/s-title.svg" alt="Purva Salgaonkar: Portfolio" width="100%" />

A scroll-driven, 3D-style portfolio: a sticker-covered character you can turn with your cursor, a camera that zooms onto a different sticker for each section, and a sliding gallery of internships, certifications and achievements.

<img src="readme-assets/s-run.svg" alt="01 Run it" width="100%" />

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # makes dist/index.html, one self-contained file
```

<img src="readme-assets/s-change.svg" alt="02 Change the content" width="100%" />

| What | Where |
| --- | --- |
| About me, education, skills, internships, projects | `src/ui/Resume.tsx` (the `SECTIONS` list) |
| Contact details and credit line | `src/ui/Contact.tsx` |
| Hero corner text, name, "Portfolio — 2026" | `src/App.tsx` |
| Sliding gallery items (internships, certifications, achievements) | `src/data/works.ts` + one file per item in `src/content/works/*.md` |
| Gallery banners and certificate images | `works-media/banners/<name>.jpg` and `works-media/certs/<name>-cert.jpg` (same `<name>` as the `.md` file) |
| Character images, face close-up, logos, project diagrams | `src/assets/` |
| Which sticker the camera looks at for each section | `ANCHORS` in `src/scene/Scene.tsx` (positions are % of the face image) |

<img src="readme-assets/s-deploy.svg" alt="03 Deploy" width="100%" />

- **Any static host (Netlify, Vercel, cPanel, Neocities...):** run `npm run build`, upload `dist/index.html`.
- **GitHub Pages:** push this folder to a repo's `main` branch, then Settings → Pages → Source: **GitHub Actions**. `.github/workflows/deploy.yml` builds and publishes it.
- **Subdomain (e.g. about.yourdomain.com):** add the domain in your host's settings, then a CNAME record at your registrar.

<img src="readme-assets/s-credit.svg" alt="04 Credit and licence" width="100%" />

This portfolio is an independently developed project, designed and customized by Purva Salgaonkar.

The project draws inspiration from the creative 3D portfolio concept of [Sen Zheng (SEN)](https://github.com/dayinji/sen-3d-resume). All implementation, personal content, visual assets, character elements, certificates, logos, and text featured in this portfolio are original or belong to their respective owners.

© 2026 Purva Salgaonkar. All rights reserved for original content and assets.
