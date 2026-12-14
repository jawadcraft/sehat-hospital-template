# Aurelia Care Hospital — Free Hospital Website Template

A premium, fully responsive hospital website template built with **React 19, TypeScript, Vite and hand-written CSS**. The demo is a fictional **Pakistani multi-specialty hospital in Islamabad**, designed as a free, open-source starting point for clinics, hospitals and healthcare portfolios.

**Live demo:** https://jawadiftikhar-dev.github.io/aurelia-hospital-website/  
**Download:** [Download the latest ZIP](https://github.com/jawadiftikhar-dev/aurelia-hospital-website/archive/refs/heads/main.zip)  
**Source:** https://github.com/jawadiftikhar-dev/aurelia-hospital-website

> **Hire the developer behind Aurelia.** If you want a fully customised website, a premium redesign, real integrations (booking, CMS, payments, WhatsApp), or you want this template made yours, hire me:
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

![Aurelia Care Hospital homepage](docs/home-preview.jpg)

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
git clone https://github.com/jawadiftikhar-dev/aurelia-hospital-website.git
cd aurelia-hospital-website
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

This repository includes `.github/workflows/deploy.yml`, which builds and publishes the site on every push to `main`.

The project is built with the base path `/aurelia-hospital-website/` on GitHub Pages. If you rename the repository:

1. Update `VITE_BASE_PATH` in `.github/workflows/deploy.yml`.
2. Update `hospital.url` in `src/data/site.ts`.
3. Update the canonical URLs in `public/sitemap.xml`, `public/robots.txt` and `public/llms.txt`.
4. Update the Open Graph URLs in `index.html`.

The postbuild script copies `index.html` to `404.html` so direct links to React Router pages work on GitHub Pages.

## SEO and accessibility

- Unique title and description per page, canonical URLs and Open Graph/Twitter metadata
- JSON-LD for the hospital, collection pages, articles and the free template
- `sitemap.xml`, `robots.txt`, `llms.txt` and a web manifest
- Semantic landmarks, skip link, labelled forms, visible focus states and reduced-motion support
- Lighthouse scores of 100 for Accessibility, Best Practices and SEO on audited templates
- Mobile layouts tested from 360 px to 1920 px

## Licence and disclaimer

Released under the **MIT Licence** — see [`LICENSE`](./LICENSE).

Aurelia Care Hospital is fictional. It is not a real medical facility. All clinicians, addresses, phone numbers, fees, testimonials, articles and imagery are illustrative for this template. No real appointments, payments, medical records or authentication are created. In a real emergency in Pakistan, call **Rescue 1122**.

---

## Need a custom website?

**Jawad Iftikhar** — Frontend developer & UI/UX designer, Islamabad, Pakistan.

- Hire me: **https://www.jawadiftikhar.com#contact**
- Email: **hello@jawadiftikhar.com**
- WhatsApp: **+92 307 6987496**
- Projects: **https://www.jawadiftikhar.com/projects**

If you want a completely custom design, real integrations, a CMS, booking system, payments, multilingual support or a full healthcare product, get in touch.
