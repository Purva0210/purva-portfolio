# Purva Salgaonkar: Portfolio

A scroll-driven, 3D-style portfolio: a sticker-covered character you can turn with your cursor, a camera that
zooms onto a different sticker for each section, and a sliding gallery of internships, certifications and achievements.

## Run it
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # makes dist/index.html, one self-contained file
```

## Change the content
| What | Where |
| --- | --- |
| About me, education, skills, internships, projects | `src/ui/Resume.tsx` (the `SECTIONS` list) |
| Contact details and credit line | `src/ui/Contact.tsx` |
| Hero corner text, name, "Portfolio — 2026" | `src/App.tsx` |
| Sliding gallery items (internships, certifications, achievements) | `src/data/works.ts` + one file per item in `src/content/works/*.md` |
| Gallery banners and certificate images | `works-media/banners/<name>.jpg` and `works-media/certs/<name>-cert.jpg` (same `<name>` as the `.md` file) |
| Character images, face close-up, logos, project diagrams | `src/assets/` |
| Which sticker the camera looks at for each section | `ANCHORS` in `src/scene/Scene.tsx` (positions are % of the face image) |

## Deploy
- **Any static host (Netlify, Vercel, cPanel, Neocities...):** run `npm run build`, upload `dist/index.html`.
- **GitHub Pages:** push this folder to a repo's `main` branch, then Settings → Pages → Source: **GitHub Actions**. `.github/workflows/deploy.yml` builds and publishes it.
- **Subdomain (e.g. about.yourdomain.com):** add the domain in your host's settings, then a CNAME record at your registrar.

## Credit and licence
Inspired by, and built on the code of, **sen-3d-resume** by Sen Zheng (SEN): https://github.com/dayinji/sen-3d-resume (MIT).
Sen's personal content (character model, name, logos, text) is not included. The character images, certificates,
logos and text here belong to Purva Salgaonkar. The licence notice is in `LICENSE`; please keep it with any copy of this code.
