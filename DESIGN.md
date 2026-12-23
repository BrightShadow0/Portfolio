---
name: Portfolio Design System
description: The design language for brightshadow.xyz — a dark inversion of the Vercel Geist system. Black canvas, a single near-white ink, one cyan accent, Geist-style tight display type, hairline borders instead of shadows. Adapted from the Vercel DESIGN.md in VoltAgent/awesome-design-md.
version: 1

colors:
  canvas: "#000000"
  canvas-elevated: "#0a0a0a"
  canvas-soft: "#060606"
  ink: "#fafafa"
  body: "#a1a1aa"
  mute: "#8a8a93"
  faint: "#6b6b73"
  hairline: "#ffffff17"
  hairline-soft: "#ffffff0d"
  hairline-strong: "#ffffff2e"
  accent: "#9ad6dd"
  accent-soft: "#9ad6dd1f"

typography:
  display:
    fontFamily: Inter, system-ui, sans-serif
    fontSize: clamp(3rem, 11vw, 7rem)
    fontWeight: 600
    lineHeight: 0.94
    letterSpacing: -0.055em
  page-title:
    fontFamily: Inter, system-ui, sans-serif
    fontSize: clamp(2.6rem, 8vw, 4.4rem)
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: -0.045em
  heading:
    fontFamily: Inter, system-ui, sans-serif
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.02em
  body:
    fontFamily: Inter, system-ui, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.62
  eyebrow:
    fontFamily: "JetBrains Mono", ui-monospace, monospace
    fontSize: 12px
    fontWeight: 500
    letterSpacing: 0.16em
    textTransform: uppercase
  meta:
    fontFamily: "JetBrains Mono", ui-monospace, monospace
    fontSize: 11px
    letterSpacing: 0.12em
    textTransform: uppercase

rounded:
  sm: 6px
  md: 12px
  lg: 16px
  pill: 100px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 40px
  3xl: 64px
  4xl: 96px

elevation:
  flat: "1px hairline, no shadow"
  whisper: "0 1px 1px rgba(0,0,0,0.35)"
  floating: "0 4px 8px rgba(0,0,0,0.45), 0 24px 64px -12px rgba(0,0,0,0.70)"
---

# Portfolio Design System

The site is a **dark inversion of Vercel's Geist system**. Vercel puts near-black ink on a near-white sheet; this site puts near-white ink on a black sheet and keeps every other rule. One ink tone carries headings, names and borders. One accent colour, cyan, is the only chromatic note on the page.

Implementation lives in `design-system.css`, which loads after `base.css` and `vercel.css` and therefore wins. Read this file before changing UI, and change `design-system.css` rather than scattering new values through page CSS.

## Overview

Black canvas (`#000`), near-white ink (`#fafafa`), and a cyan accent (`#9ad6dd`) used only for the section numbers, link hovers, the spade light and the italic word in each page title. Everything else is grey.

The page reads as a technical document that happens to be a portfolio: mono eyebrows number each section, hairline rules separate rows, and there is no ornament that does not carry information.

The one decorative element is the background: a faint grid with a cyan bloom at the top, plus the outlined spade whose rim light travels. Nothing else glows. No cursor effects, no second gradient, no photography.

## Colors

- **Canvas** `#000` — the page. Elevated surfaces step up to `#0a0a0a`.
- **Ink** `#fafafa` — headings, project names, primary CTA fills, `strong`.
- **Body** `#a1a1aa` — paragraphs, descriptions, list text. Body copy never sits at pure white; the step down is what lets headings lead.
- **Mute** `#8a8a93` — eyebrows, metadata, footer.
- **Faint** `#6b6b73` — the lowest tier: disabled and decorative labels.
- **Hairline** `#ffffff17` — every border, divider and card edge. `#ffffff2e` when a surface is interactive or raised.
- **Accent** `#9ad6dd` — section numbers, hover states, the italic word in a page title, the spade light, focus rings. It is never a large fill.

## Typography

Inter for everything except eyebrows, metadata, code and terminal text, which are JetBrains Mono.

- Display type is weight **600** with tight negative tracking (`-0.055em` at hero size, `-0.045em` for page titles). Larger means tighter; body stays neutral.
- Weight is nearly binary: 600 for headings and names, 500 for labels and buttons, 400 for body.
- The italic word in a page title (`Things I <em>build</em>`) is Instrument Serif italic in accent. One per page, never more.
- Mono is reserved for three jobs: numbered section eyebrows, technical metadata, and code or terminal output.

## Layout

- Centred container, 1040px max, 24px gutters.
- 4px spacing base. Sections are separated by rhythm and a labelled hairline, not by boxes or coloured bands.
- Rows (projects, education, research) are full-width lines separated by hairlines: name on the left, description on the right, mono stack line under the description.
- On mobile everything collapses to one column, the nav becomes a left drawer, and CTAs go full width.

## Elevation and depth

Hairline first. A card is a 1px border on `#0a0a0a`, and that is usually the whole treatment.

Shadows exist only for surfaces that float above the page — the command palette, the Connect popover, the mobile drawer, the project hover preview. They use one layered, low-alpha stack (`--shadow-3`). Never a single heavy drop shadow.

## Shapes

6px for chrome controls (the palette chip, small inputs), 12px for cards and popovers, 16px for large panels, 100px for buttons. Nothing else.

Two button shapes by context, and they never mix:

- **Pill** for actions in page content. Primary is a solid ink fill with black text; secondary is a hairline pill on the elevated surface.
- **6px square** for chrome inside the nav or a panel.

## Components

**Nav** — fixed, blurred black, bottom hairline. Palette chip on the left, page links and Connect on the right. Current page is ink with a 1px accent underline; hover slides that underline in.

**Section label** — mono, uppercase, 12px, muted, prefixed by a two-digit accent number and trailed by a hairline that fills the remaining width.

**Row** — name (ink, 600), description (body), mono stack line (mute). Hover tints the row background and turns the name accent. Rows never lift.

**Card** — hairline border, 12px radius, `#0a0a0a`. Hover raises the border and adds a whisper shadow. Used for GitHub repos.

**Terminal mode** — a separate, self-contained page with its own monospace styles. It deliberately does not load this stylesheet.

## Do's and Don'ts

### Do
- Keep the canvas black and let one ink tone carry headings, names and borders.
- Step body copy down to `--body`; reserve ink for headings, names and emphasis.
- Set display headings at weight 600 with tight negative tracking.
- Use a 1px hairline before any shadow.
- Keep cyan for numbers, hover, focus and the one italic word per page.
- Follow the 4px spacing scale and the four-radius scale.

### Don't
- Don't set body copy in pure white.
- Don't fill a surface with the accent colour, and don't add a second accent.
- Don't add glows, cursor effects or a second decorative system. The spade light and the background are the only atmosphere.
- Don't lift rows or cards on hover with a large transform; a 2px rise and a hairline change is the ceiling.
- Don't mix the pill and square button shapes in one context.
- Don't loosen display tracking or introduce a weight outside 400/500/600.
- Don't restructure a page to apply a style change. Change tokens and states only.
