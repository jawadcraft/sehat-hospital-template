# Aurelia Care Hospital — Design Direction

## Concept
**Calm modern healthcare, Pakistani editorial finish.** The visual language follows the supplied reference: a soft off-white canvas, an oversized cinematic hero, rounded photo cards, pill labels, and a vivid lime accent. Aurelia is a fictional premium hospital in **Blue Area, Islamabad**, designed as a free hospital website template: warm, human imagery, clear clinical information, Pakistani contacts, PKR fees and a calm, trustworthy tone.

## Signature elements
- **Cinematic three-slide hero:** warm consultation photography, coordinated clinical teams and the dusk exterior. Each slide has its own editorial message, CTA pair and background; a numbered pager, previous/next controls and a pause/play control keep it usable. Autoplay respects `prefers-reduced-motion` and pauses on hover.
- **Asymmetric feature composition:** one large immersive “who we are” card spans two rows; a lime promise panel and a horizontal patient-guide card stack beside it. It replaces the generic three-equal-card row.
- **Full-width search sheet:** search now opens as a full-viewport, warm-white off-canvas sheet with a large query field, popular starting points, directory shortcuts and grouped live results.
- **Lime as a clinical spark:** used only for primary actions, icons, active states and the large “why” and appointment panels. Everything else stays warm white, pale sage, forest green and charcoal.
- **Rounded editorial cards:** 14–28px radii, thin borders, generous internal space and restrained soft shadows. Photography is framed, not crowded.
- **Pill language:** section labels, filter chips and status labels are pill-shaped; arrows sit in circular buttons.
- **Arch-free, friendly geometry:** the previous arch motif is retired. Portraits and architecture use clean rounded rectangles.
- **Large, quiet section headings:** Plus Jakarta Sans at a medium weight with tight tracking; body copy in Inter. Headlines are direct and readable rather than theatrical.
- **Scroll-aware masthead:** the utility bar scrolls away on scroll while the forest/off-white site header remains fixed and usable. The header is transparent over the home hero and solid elsewhere.
- **Directory with grid and list views:** the doctor directory shows two profiles per row by default, with an accessible grid/list switch persisted in the URL.
- **Demo access:** login and registration include a one-click demo account that signs in as Ayesha Farooq with sample appointments, without asking for credentials.
- **Real map reference:** the contact page embeds a real Google Map of Blue Area, Islamabad, clearly framed as a geographic reference for a fictional address.
- **Pakistani context:** Blue Area Islamabad address, +92 hospital contacts, Pakistani clinician profiles, PKR consultation fees, CNIC/B-Form guidance, Rescue 1122 emergency advice and Mon–Sat clinic hours.
- **Boxed footer:** the forest footer is a rounded box with page margin on all sides; the oversized wordmark was removed for a cleaner finish.
- **Custom scrollbar:** a forest thumb on the warm page track, with a lime hover state.
- **Homepage utility bar:** the top utility bar uses 18px top padding and no border over the hero; it scrolls away while the main header stays fixed.

## Palette
- Page: `#F3F4EF`
- Surface: `#FFFFFF`
- Soft sage: `#ECEFE8`
- Forest ink: `#0B2A22` / text `#17392F`
- Lime: `#B9E64A` (hover `#C9EE6D`)
- Deep teal: `#087576` (links and clinical cues)
- Muted text: `#5D6B64`
- Borders: `#DFE4DC`

## Typography
- Display: **Plus Jakarta Sans Variable** — 450–600, tight tracking.
- Body: **Inter Variable** — 16–17px, 1.65 line height.
- Labels: small uppercase pills and short sentence-case labels.
- Numbers: tabular where data is shown.

## Layout and motion
- Max 1320px content column; 12-column thinking with asymmetric splits.
- Homepage rhythm: three-slide cinematic hero → asymmetric feature composition → quick booking → hospital story and stats → specialty card grid → doctors → lime commitments panel → diagnostics → emergency → facilities → testimonials → health journal → lime CTA → newsletter.
- Motion is reserved for the hero crossfade and copy entrance, mega-menu reveal, modal, toast, accordion and page fade. Autoplay stops when reduced motion is requested and can always be paused.
- Sticky sidebars align below the fixed masthead, not the old header height.
- Interior pages use a generous but consistent vertical rhythm (`3.2–5.2rem` section padding), 54px fields and 44px primary controls.

## Constraints
- Every hospital, clinician, testimonial, credential, price and location is fictional and clearly labelled; the demo uses a Pakistani identity for illustration.
- No backend, real bookings, payments, medical records or production authentication.
- All imagery is locally generated; no stock photography or external image requests, except the explicitly requested Google Maps reference on the contact page.
- The template is free and open source under the MIT licence; the demo content must be reviewed before commercial use.
- WCAG 2.2 AA intent: readable contrast, keyboard paths, visible focus, labelled forms, error text not conveyed by colour alone.
