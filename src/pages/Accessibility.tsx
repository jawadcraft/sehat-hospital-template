import { LegalPage, type LegalSection } from '../components/common/LegalPage';

const sections: LegalSection[] = [
  {
    id: 'commitment',
    title: 'Our accessibility commitment',
    paragraphs: [
      'Aurelia Care is a fictional hospital demonstration, but the accessibility work is real. The site aims to meet the spirit of WCAG 2.2 Level AA for the public-facing experience, with particular attention to keyboard use, readable content, form errors, motion sensitivity and small-screen layouts.',
      'This is a target, not a claim of formal certification. Automated checks and manual testing can miss barriers, and some demonstration interactions use browser storage in ways a real production service would need to review more rigorously.',
    ],
  },
  {
    id: 'measures',
    title: 'What has been built in',
    bullets: [
      'Semantic landmarks, a logical heading hierarchy and a visible skip link.',
      'Keyboard-operable navigation, mega menus, mobile drawer, accordions, tabs and dialogs.',
      'Visible focus indicators with a contrast-aware colour that changes on dark surfaces.',
      'Labelled form controls, inline error messages and aria-invalid/aria-describedby relationships.',
      'A reduced-motion path that removes or shortens non-essential animation.',
      'Text alternatives for meaningful images and empty alternatives for decorative images.',
      'Responsive layouts tested across narrow mobile, tablet and wide desktop widths.',
      'Colour combinations chosen for readable contrast, with status information never conveyed by colour alone.',
      'Toasts and form status messages exposed through live regions.',
      'A table of contents, breadcrumbs and internal links to support orientation.',
    ],
  },
  {
    id: 'keyboard',
    title: 'Keyboard and assistive technology',
    paragraphs: [
      'You should be able to reach every interactive element using a keyboard alone. Dialogs trap focus while open and restore it on close. The mobile navigation locks background scrolling and can be dismissed with Escape. Accordions expose their expanded state, and forms keep error text associated with the relevant field.',
      'The site uses native HTML controls where possible. Custom components add ARIA only where native semantics cannot express the pattern. If an assistive-technology interaction fails, the issue should be treated as a bug.',
    ],
  },
  {
    id: 'visual',
    title: 'Visual design',
    paragraphs: [
      'Body text is set at a comfortable base size and line height, with fluid scaling that avoids viewport-only font sizing. Long-form article measures are constrained for readability. Links are underlined or visually distinct, and focus states remain visible on both light and dark backgrounds.',
      'The layout supports zoom and reflow without intentionally hiding content. Tables and long words use wrapping or scrolling containers where needed. Images include dimensions to reduce layout shift.',
    ],
  },
  {
    id: 'motion',
    title: 'Motion and interaction',
    paragraphs: [
      'Animation is limited to explainable transitions: page fades, accordion expansion, modal movement and small hover states. The site respects prefers-reduced-motion and does not autoplay carousels or scroll-jack the page.',
    ],
  },
  {
    id: 'known-limitations',
    title: 'Known limitations',
    bullets: [
      'This demonstration has not been formally audited by an external accessibility organisation.',
      'Some generated illustrative images may contain ambiguous visual details; meaningful context is supplied in the surrounding text.',
      'Browser storage can be unavailable in private browsing or restricted environments.',
      'The password hashing is demonstration-only and not a production security control.',
      'Interactive examples depend on JavaScript and a modern browser.',
      'The illustrative map is a designed SVG and is not a navigable geographic tool.',
    ],
  },
  {
    id: 'compatibility',
    title: 'Compatibility',
    paragraphs: [
      'The site is designed for current versions of Chrome, Edge, Firefox and Safari, and is expected to work with common screen readers and browser zoom. Older browsers may not support all visual or local-storage features. Before any real deployment, the accessibility target should be verified with representative users and assistive technology.',
    ],
  },
  {
    id: 'feedback',
    title: 'Accessibility feedback',
    paragraphs: [
      'If you find an accessibility barrier in this demonstration, use the contact page to describe the issue. This is a fictional hospital and no real support team exists, but the feedback route demonstrates how an accessible provider might invite reports. In a real service, there should also be a telephone and written alternative.',
    ],
    note: 'Effective date: 14 December 2026. This statement describes a fictional demonstration and is not a regulatory certification.',
  },
];

export default function Accessibility() {
  return (
    <LegalPage
      title="Accessibility statement"
      lead="How this fictional hospital site approaches keyboard access, readable content, reduced motion and accessible forms — and where the demonstration has limits."
      path="/accessibility"
      breadcrumb="Accessibility"
      updated="14 December 2026"
      intro="Aurelia is imaginary; inclusive design is not. This statement describes the accessibility measures built into the demonstration and the limitations that remain."
      sections={sections}
    />
  );
}
