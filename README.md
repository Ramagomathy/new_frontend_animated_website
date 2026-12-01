# Doot — Magical Interactive Landing Page

A responsive Next.js 14 + React 18 frontend prototype based on the two supplied Doot PDFs:

- `Untitled document (1).pdf`: design direction, dark/cream themes, persistent transforming device, scroll storytelling, distinct feature animations, integration orbit and performance guidance.
- `Doot_Catalogue_Page_Analysis.pdf`: product language, feature workflows, landing-page priorities, feature explorer, trust notes and indicative catalogue pricing.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Included interactions

- Animated dark / cream theme switch
- Ambient particle constellation with pointer response and connected light trails
- Scroll progress indicator and staggered blur-to-focus section reveals
- Mouse-reactive hero camera tilt, floating relationship nodes and cinematic glow layers
- Continuous device levitation, orbiting rings, QR breathing, scanning beam and animated audio waveform
- Motion-rich hover states, orbiting integrations and animated CTA highlights
- Feature selector with changing shared device screen
- Portrait phone / landscape AI workspace transition
- Draggable before-and-after comparison
- Ask AI sample prompt chips and contextual demo response
- Selectable integration orbit
- Selectable pricing cards
- Five-step interactive day-with-Doot story
- Responsive navigation and reduced-motion support

## Project structure

```text
app/
  globals.css
  layout.tsx
  page.tsx
components/
public/
```

The prototype uses fictional sample contacts and illustrative demo interactions. It does not connect to a live Doot account, send messages, scan a real card, record audio, create meetings, or connect third-party CRM accounts. Pricing is marked indicative and should be confirmed before publication, as the source catalogue itself requests.

## Notes

- Framer Motion is used for screen transitions and animated storytelling. A lightweight canvas particle layer and IntersectionObserver-based reveals add ambient motion without requiring a 3D engine.
- Lucide React supplies interface icons.
- No Three.js dependency is required; the device is built with CSS perspective and transitions.
- The feature explorer includes the six primary landing-page features and thirteen additional catalogue experiences. Five full-tour-only experiences remain represented as future expansion scope.
