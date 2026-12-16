# Sehat Care Hospital — Free Hospital Website Template

[![Download the complete source](https://img.shields.io/badge/Download-Complete_Source_Code-111111?style=flat-square&logo=github)](https://github.com/jawadcraft/sehat-hospital-template/archive/refs/heads/main.zip)
Prefer to browse the code? [Open the repository](https://github.com/jawadcraft/sehat-hospital-template).
> **Full documentation:** [docs.jawadiftikhar.com/docs/sehat.html](https://docs.jawadiftikhar.com/docs/sehat.html) - setup, customisation, deployment and connecting real data.

A premium, fully responsive hospital website template built with **React 19, TypeScript, Vite and hand-written CSS**. The demo is a fictional **Pakistani multi-specialty hospital in Islamabad**, designed as a free, open-source starting point for clinics, hospitals and healthcare portfolios.

**Live demo:** https://sehat.jawadiftikhar.com/  
**Download:** [Download the latest ZIP](https://github.com/jawadcraft/sehat-hospital-template)  
**Source:** https://github.com/jawadcraft/sehat-hospital-template

> **Hire the developer behind Sehat.** If you want a fully customised website, a premium redesign, real integrations (booking, CMS, payments, WhatsApp), or you want this template made yours, hire me:
>
> - Portfolio & contact: **https://www.jawadiftikhar.com#contact**
> - Email: **hello@jawadiftikhar.com**
> - WhatsApp: **+92 307 6987496**
> - All projects: **https://www.jawadiftikhar.com/projects**

---

## Why this template

- **Free and open source** under the MIT licence — use it for personal or commercial projects.
- **Pakistani hospital identity** — Islamabad address, Pakistani clinicians, PKR fees, CNIC references, Rescue 1122 guidance and local contact details.
- **24+ routes** — home, about, departments, doctors, services, appointment wizard, patient guide, health library, contact, emergency, facilities, gallery, careers, FAQ, legal pages, auth and a custom 404.
- **A real product feel** — three-slide cinematic hero, asymmetric feature cards, doctor grid/list views, full-width search sheet, local demo account and appointment history.
- **Production-minded frontend** — route-level code splitting, local fonts and imagery, accessible forms, reduced-motion support, JSON-LD, canonical metadata, sitemap and robots.txt.
- **GitHub Pages ready** — includes an automated deployment workflow and SPA fallback.

## Screenshots

![Sehat Care Hospital homepage](docs/home-preview.jpg)

The live demo includes the doctor directory in grid and list views, a full-width search sheet, the appointment review and confirmation, and responsive layouts from 360 px upward.

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | React 19, TypeScript |
| Build | Vite 8 |
| Routing | React Router 7 |
| Styling | Vanilla CSS with design tokens |
| Forms | React Hook Form + Zod |
| State | Zustand + React Context |
| Icons | Lucide |
| Fonts | Plus Jakarta Sans Variable, Inter Variable (self-hosted via Fontsource) |
| Motion | CSS transitions plus Framer Motion on selected overlays |

No Tailwind, Bootstrap, MUI, Chakra or utility-first CSS.

## Pages and flows

| Route | Description |
| --- | --- |
| `/` | Home: slider hero, feature composition, quick booking, story, specialties, doctors, diagnostics, facilities and journal |
| `/about` | Mission, values, timeline, leadership and quality commitments |
| `/departments` | Searchable directory of 20 departments |
| `/departments/:slug` | Department detail with conditions, treatments, diagnostics and FAQs |
| `/doctors` | Searchable doctor directory with two-up grid and list view |
| `/doctors/:slug` | Clinician profile with expertise, languages and PKR consultation fee |
| `/services` | Medical services directory |
| `/services/:slug` | Service detail with preparation, facilities and FAQs |
| `/appointment` | Seven-step demo appointment wizard with review and local confirmation |
| `/patient-guide` | First visit, admission, discharge, visiting, fees in PKR and patient rights |
| `/health-library` | Health education articles |
| `/health-library/:slug` | Article with table of contents and related reading |
| `/contact` | Pakistani contact details, demo enquiry form and Google Map reference |
| `/emergency` | Emergency guidance, Rescue 1122 information and fictional emergency line |
| `/facilities`, `/gallery`, `/careers`, `/faq` | Supporting hospital pages |
| `/login`, `/register`, `/forgot-password`, `/my-account` | Local simulated auth, including one-click demo access |
| `/free-hospital-website-template` | Download and customisation page for this template |
| `/privacy-policy`, `/terms`, `/accessibility` | Legal and accessibility information |
| `*` | Custom 404 page |

## Run locally

```bash
git clone https://github.com/jawadcraft/sehat-hospital-template.git
cd sehat-hospital-template
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

Lint:

```bash
npm run lint
```

## Customise it for a real hospital

1. **Brand and identity** — edit `src/data/site.ts` (name, address, phones, emails, hours, fees) and the token palette in `src/styles/tokens.css`.
2. **Doctors and departments** — replace the fictional entries in `src/data/doctors.ts` and `src/data/departments.ts`.
3. **Images** — replace files under `public/assets/images` while keeping the same filenames, or update the data paths.
4. **SEO** — update `hospital.url`, `index.html` metadata, `public/sitemap.xml`, `public/robots.txt` and `public/llms.txt` with your live domain.
5. **Integrations** — the demo intentionally has no backend. Connect your own booking API, CMS, payments and authentication before production use.

## Deployment (GitHub Pages)

This repository includes `.github/workflows/deploy.yml`, which builds and publishes the site on every push to `main`. The site is served at the root of the custom domain **https://sehat.jawadiftikhar.com/**.

Custom-domain setup:

1. `public/CNAME` contains `sehat.jawadiftikhar.com`.
2. Hostinger DNS has a `CNAME` record for `sehat` pointing to `jawadiftikhar-dev.github.io`.
3. GitHub Pages is configured with the custom domain and HTTPS enforcement.
4. Vite builds with base `/`, and `hospital.url` in `src/data/site.ts` is `https://sehat.jawadiftikhar.com`.

If you use your own domain, update `public/CNAME`, `hospital.url`, the canonical/Open Graph URLs in `index.html`, `public/sitemap.xml`, `public/robots.txt` and `public/llms.txt`.

The postbuild script copies `index.html` to `404.html` and creates a real directory index for every sitemap route, so direct links to React Router pages return HTTP 200 on GitHub Pages.

## SEO and accessibility

- Unique title and description per page, canonical URLs and Open Graph/Twitter metadata
- JSON-LD for the hospital, collection pages, articles and the free template
- `sitemap.xml`, `robots.txt`, `llms.txt` and a web manifest
- Semantic landmarks, skip link, labelled forms, visible focus states and reduced-motion support
- Lighthouse scores of 100 for Accessibility, Best Practices and SEO on audited templates
- Mobile layouts tested from 360 px to 1920 px

## Licence and disclaimer

Released under the **MIT Licence** — see [`LICENSE`](./LICENSE).

Sehat Care Hospital is fictional. It is not a real medical facility. All clinicians, addresses, phone numbers, fees, testimonials, articles and imagery are illustrative for this template. No real appointments, payments, medical records or authentication are created. In a real emergency in Pakistan, call **Rescue 1122**.

---

## Need a custom website?

**Jawad Iftikhar** — Frontend developer & UI/UX designer, Islamabad, Pakistan.

- Hire me: **https://www.jawadiftikhar.com#contact**
- Email: **hello@jawadiftikhar.com**
- WhatsApp: **+92 307 6987496**
- Projects: **https://www.jawadiftikhar.com/projects**

If you want a completely custom design, real integrations, a CMS, booking system, payments, multilingual support or a full healthcare product, get in touch.

---

## License and asset ownership

The source code is MIT licensed - see [LICENSE](LICENSE).

All custom resources - imagery, brand marks, editorial content and other original assets - are the property of Sehat Care Hospital and are licensed by [Jawad Iftikhar](https://www.jawadiftikhar.com). They are not covered by the MIT license and may not be reused without written permission.
