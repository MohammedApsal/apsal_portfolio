---
version: alpha
name: Mohammed Apsal M
description: AI automation and full-stack portfolio with live websites, recorded demos and a warm paper background.
colors:
  primary: "#153dcc"
  on-primary: "#ffffff"
  ink: "#141723"
  muted-ink: "#4b4e56"
  paper: "#fbfaf6"
  mint: "#b6eedc"
  violet: "#e2d6fb"
  tint: "#eef1fb"
  action-hover: "#ffe16a"
  pale-blue: "#dce5ff"
  case-intro: "#e6ecff"
  yellow: "#ffce2e"
  about-portrait: "#f0f2f5"
  contact-error: "#9e240f"
typography:
  hero-max:
    fontFamily: Instrument Sans
    fontSize: 5.6rem
    fontWeight: 700
    lineHeight: 1.01
    letterSpacing: -0.04em
  section-heading-max:
    fontFamily: Instrument Sans
    fontSize: 3.55rem
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: -0.04em
  body:
    fontFamily: DM Sans
    fontSize: 1rem
    lineHeight: 1.55
  about-caption:
    fontFamily: DM Sans
    fontSize: 0.875rem
rounded:
  square: 0px
  chat: 14px
  panel: 16px
  preview: 18px
  pill: 100px
  hero-portrait: 50%
spacing:
  content-max: 1220px
  gutter-desktop: 32px
  gutter-mobile: 20px
components:
  hero-action:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.pill}"
    height: 54px
  consultation-submit:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.square}"
    height: 52px
---

# Portfolio design

## Overview

Present Mohammed Apsal M as a full-stack developer and AI automation specialist in Chennai. Link every project to its case study. Give the four collaborative websites a direct link to each live site, and distinguish the five automation projects by their test and deployment status.

## Layout and colour

Use warm paper for the navigation, hero, gallery and About section. Reserve cobalt for actions, the tools band and Contact. Use a yellow disc for the grayscale hero portrait and yellow for Process. Keep the colour portrait in About on light grey. The voice player sits over the jacket, below the face.

Use the shared content width and a 20 px phone gutter. Stack the hero at 735 px. The website gallery scrolls by one project at a time and supports touch, buttons and keyboard navigation. Keep the assistant in the bottom right.

## Typography

Set the wordmark and headings in Instrument Sans, body copy in DM Sans, the italic hero phrase in DM Serif Display and the short handwritten greeting in Caveat. Keep all sections readable at phone widths.

## Motion

The opening headline and handwritten details draw in once. Small code and workflow icons move in opposite directions with a mouse. The voice sample’s waveform animates only during playback. Gallery entries, skill groups and process steps use brief, staggered entrances. The read progress line uses the document scroll position. Keep the site usable without animation and respect the visitor’s reduced-motion preference. Motion rules are in [portfolio-motion.css](src/portfolio-motion.css).

## Components

- **Actions.** Link the free consultation to the enquiry form and “See my work” to the website gallery. Use the résumé from this project.
- **AI assistant.** Use a yellow launcher with an ink icon and the portrait’s 14 px corner radius. Anchor it in the bottom-right corner. Use a cobalt header, warm paper background, and square yellow send button in the chat panel.
- **Project cards.** Use real workflow images or a labelled workflow diagram. Keep the project status close to the summary so visitors know which workflows have recorded tests and which are implementation previews.
- **Enquiry form.** Show inline errors, focus the first invalid field below the fixed header, and keep the email draft and WhatsApp options discoverable.

Use [portfolio-design.css](src/portfolio-design.css) for page colors and responsive component styling, and [styles.css](src/styles.css) for type, shared layout, and form behavior. Check desktop, tablet, and mobile after any change to these files.
