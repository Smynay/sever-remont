# СЕВЕР Design System

## 0. Research Log
- Embedded refs: shortlisted Claude, Notion, Airbnb → picked minimalist Layer A + Claude Layer B for warm editorial typography, terracotta accent and quiet surfaces.
- Lazyweb: 1 query, 2 screens viewed (Block, IvyMark) → direct hero, photography-led story, restrained navigation, editorial content grids.
- StyleGallery: split-screen and stack patterns → asymmetric hero, document-owned scrolling, intrinsic responsive grids.
- Interaction: beui.dev button contract consulted → same-frame press feedback, stable state boxes, inline outcomes, reduced motion.
- Imagen drafts: skipped — no generated concept was needed; the implementation uses the embedded references and real photography rather than a pixel-fidelity concept.

## 1. Atmosphere & Identity
A calm architectural studio: warm paper, book-like serif headlines and large, natural interiors. The signature is an offset editorial grid with a terracotta action color and understated floor-plan linework, never decorative UI effects.

## 2. Color
| Role | Token | Light | Dark |
|---|---|---|---|
| Surface primary | --bg | #f5f3ed | #191a17 |
| Surface raised | --surface | #fcfbf7 | #24251f |
| Surface muted | --surface-muted | #e9e6dc | #303128 |
| Text primary | --ink | #22231f | #f3f0e7 |
| Text secondary | --muted | #66675f | #b8b9ae |
| Border | --line | #d9d6cb | #3d3e35 |
| Field border | --field-border | #8f8b7e | #6a6b5e |
| Accent | --accent | #a84628 | #e18b6d |
| Accent hover | --accent-hover | #87341c | #ef9f83 |
| On accent | --on-accent | #fffaf4 | #1c1b17 |
| Focus | --focus | #286b91 | #79b9db |
| Success | --success | #2f6848 | #80c49b |
| Error | --error | #a32e2e | #ef9393 |

Accent is reserved for the primary action and active form indicators. Body copy never uses accent alone for meaning.

## 3. Typography
- Display: Prata, Georgia, serif; clamp(40px, 5vw, 72px), weight 400, line-height 1.08, tracking -0.02em.
- H2: Prata, Georgia, serif; clamp(32px, 4vw, 52px), 400/1.15.
- H3: Manrope, system-ui, sans-serif; 22px, 600/1.35.
- Lead: Manrope; 20px, 400/1.6.
- Body: Manrope; 17px mobile, 16px desktop, 400/1.65.
- Small: Manrope; 15px, 400/1.55.
- Label: Manrope; 14px, 600/1.4. Mobile secondary text is raised to at least 15px; the 11px logo subtitle is brand lettering, not body copy.
Google Fonts uses display=swap with system fallbacks. Maximum two families.

## 4. Spacing & Layout
Base 4px: --s1 4, --s2 8, --s3 12, --s4 16, --s5 20, --s6 24, --s8 32, --s10 40, --s12 48, --s16 64, --s20 80, --s24 96, --s32 128px. Container 1240px with 24px desktop / 20px mobile gutters. Breakpoints 760 and 1080px. Section rhythm 96-128px desktop, 64-80px mobile.

Layout: Landing - hero message and interior photograph -> split-screen (https://raw.githubusercontent.com/changeroa/StyleGallery/main/patterns/split-sidebar/split-screen.md); scroll owner: document; anti-patterns: no nested scroll containers, no visual/DOM order mismatch, no fixed-width tracks.
Layout: Repeating content - services and solution galleries -> intrinsic grid (https://raw.githubusercontent.com/changeroa/StyleGallery/main/patterns/grid-repetition/card-grid.md); scroll owner: document; anti-patterns: no overflow-forcing minmax, no cards nested in cards.

## 5. Components
### Navigation
Semantic sticky header, logo, anchors, telephone and menu button. Mobile disclosure keeps 44px targets, Escape closes, focus returns. States: default, hover, active, focus, expanded.
### Button
Semantic button/anchor, primary terracotta and quiet outlined variants. 48px minimum height; stable width and height in idle, pressed, focus, disabled and submitting. Press scales to .98. Outcome text appears inline rather than as a toast.
### Service row
Number, title, plain-language scope, starting estimate and anchor. Neutral divider only; no icon tiles or accent stripes.
### Project figure
Aspect-ratio media frame, descriptive image, apartment context and room list. Photography carries visual interest; no decorative badges.
### Calculator
Fieldset with apartment type radio choices, area number input and renovation select; computed range and request action. Visible labels and persistent helper text. Validation errors beside fields. Values remain after errors.
### Contact form
Name, telephone, consent, stable submit button and inline status. Demo submission prepares a prefilled email in the visitor's mail client; it does not falsely report server delivery.
### FAQ
Native details/summary, neutral separators, keyboard and screen-reader support, plus/minus state glyph.
### State table
| State | User sees | Next action | Requests | Must not show |
|---|---|---|---|---|
| Calculator idle | inputs and current range | change values or request | none | false precision |
| Calculator invalid | retained inputs and field error | correct value | none | success |
| Contact idle | retained editable fields | prepare request | none | sent confirmation |
| Contact invalid | field-specific error and focus | edit | none | cleared form |
| Contact ready | explicit mail-client status | send in mail app | local mailto only | server success |
| Contact unavailable | phone alternative | call | none | endless loading |

### Screen brief
Primary action: «Рассчитать стоимость». Priorities: 1) renovation in Saint Petersburg, 2) transparent working process, 3) estimate calculator. Required: services, price context, apartment examples, process, contract terms, FAQ, phone, address, calculator and contact form. Left out: testimonials, ratings, invented client counts, decorative badges, carousels and newsletter.

## 6. Motion & Interaction
Micro 140ms ease-out; standard 240ms ease-out. Only transform/opacity. Native document scrolling without entrance reveals keeps every section immediately readable, including full-page capture and printing. Buttons acknowledge press in the same frame. Reduced motion disables smooth scrolling and transitions. All asynchronous-looking transitions are avoided: calculator is synchronous and mailto reports only preparation.

## 7. Depth & Surface
Borders-only. Default 1px solid --line. Radius: --r-sm 6px controls, --r-md 12px forms, --r-lg 20px large media. No glass, gradients, glows or drop shadows. Images use object-fit cover and explicit dimensions.

## 8. Accessibility Constraints & Accepted Debt
WCAG 2.2 AA: 4.5:1 body and 3:1 large text/icon boundaries, visible focus, 44px mobile targets, keyboard operation, 320px reflow, reduced motion, named landmarks/fields and live inline errors. No accepted debt.

## 9. Ideal State & Gap Ledger
Sources: web checklist in the loaded visual-QA reference, WCAG constraints above and this design system. Persona: apartment owner comparing renovation contractors → understands fit, estimates budget, checks process, makes contact. Ideal: offer and primary action visible first; estimate available without contacting sales; every form error preserves input and offers recovery; phone available on every viewport.

| ID | Screen/state | Gap | Rule | Evidence | Fix | Proof | Status |
|---|---|---|---|---|---|---|---|
| G1 | All | New build, not yet audited | Ideal state | initial captures | browser QA | desktop/mobile captures and interaction probes | closed |
| G2 | Full page | Reveal hid offscreen sections in full-page capture | Immediate readable content | desktop-full.png | removed optional entrance reveals | fresh five-capture matrix | closed |
| G3 | Forms | Default placeholder opacity failed 4.5:1 | WCAG 1.4.3 | first detect report | themed placeholder at opacity 1 | final detect: zero errors/warnings | closed |
| G4 | 320px stress | Long unbroken strings overflowed text and flex header | WCAG 1.4.10 | first detect report | anywhere wrapping and shrink-safe logo | final detect reflow passes | closed |
| G5 | Mobile footer/consent | Two targets below 24px | WCAG 2.5.8 | mobile target probe | enlarged checkbox and footer links | final 390px probe: zero undersized targets | closed |

| G6 | Project media | HTML height attributes overrode CSS aspect ratios | Project figure contract | first visual review | added height:auto to base images | rendered ratios 1.778 and 0.8; fresh five captures | closed |
| G7 | Form borders | Idle borders below 3:1 non-text contrast | WCAG 1.4.11 | first visual review | dedicated --field-border tokens | computed 3.07:1 light, 3.23:1 dark | closed |
| G8 | Mobile secondary text | Some supporting copy below 15px | mobile type floor | first visual review | raised supporting roles to 15px | computed mobile font sizes | closed |

Advisory decisions: cream canvas and one italic serif phrase are intentional parts of the selected editorial route. The custom omowright renderer cannot install the detector's pre-load script probe; separate real-browser `error` and `unhandledrejection` collectors reported no errors.
