# The Jade Pavilion

<p align="center">
  <img src="assets/images/pavilion-bg.png" alt="The Jade Pavilion banner" width="100%">
</p>

<h1 align="center">Welcome to the Jade Pavilion</h1>

<p align="center">
  <strong>A cinematic, responsive personal archive for projects, research, learning, art, and ideas.</strong>
</p>

<p align="center">
  <a href="https://shivangichaudhary-cse.github.io/My-jade-pavilion/redesign/"><strong>View Live Website</strong></a>
  ·
  <a href="#how-it-is-made"><strong>How It Is Made</strong></a>
  ·
  <a href="#future-scope"><strong>Future Scope</strong></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML-47.8%25-7A96B0?style=for-the-badge&logo=html5&logoColor=white" alt="HTML percentage">
  <img src="https://img.shields.io/badge/CSS-45%25-719E99?style=for-the-badge&logo=css&logoColor=white" alt="CSS percentage">
  <img src="https://img.shields.io/badge/JavaScript-7.2%25-D5C39B?style=for-the-badge&logo=javascript&logoColor=101B32" alt="JavaScript percentage">
  <img src="https://img.shields.io/badge/license-MIT-A9A0C4?style=for-the-badge" alt="MIT License">
</p>

> **Souya — The Jade Pavilion** is a personal digital world built around a simple idea: a portfolio does not need to feel like a resume. It can feel like a place.
>
> This repository is shared so visitors can explore how the site is designed and built. It is a personal portfolio, not a starter template or a contribution project. Please enjoy viewing it, but do not copy, modify, redistribute, or deploy it as your own work.

---

## Table of Contents

- [Overview](#overview)
- [Visual Story](#visual-story)
- [Website Sections](#website-sections)
- [How It Is Made](#how-it-is-made)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Repository Structure](#repository-structure)
- [Viewing the Source](#viewing-the-source)
- [Responsive and Accessibility Design](#responsive-and-accessibility-design)
- [Performance and External Services](#performance-and-external-services)
- [Future Scope](#future-scope)
- [License and Use](#license-and-use)

---

## Overview

**The Jade Pavilion** represents the digital portfolio of **Shivangi Chaudhary**, known throughout the site as **Souya**. It brings computing, artificial intelligence, research, language learning, visual art, and personal projects into one carefully designed narrative.

The interface uses a nighttime architectural theme inspired by jade, moonlight, mist, mountains, and the idea of a quiet digital pavilion. Instead of presenting disconnected cards, the site organizes content into themed spaces:

- **The Courtyard** — introduction and identity
- **The Workshop** — software projects
- **The Library** — research interests
- **The Observatory** — current learning
- **The Studio** — art and creative work
- **The Constellation** — GitHub activity
- **The Gateway** — contact

The project is framework-free. It is a static website built with semantic HTML, modular CSS, and lightweight vanilla JavaScript.

### Project Goals

| Goal | Implementation |
|---|---|
| Create a memorable personal brand | Cinematic visuals, pavilion metaphor, consistent typography, and color tokens |
| Showcase multiple areas of work | Dedicated spaces for projects, research, learning, and creative interests |
| Avoid a build system | Static HTML, CSS, JavaScript, and image assets |
| Remain responsive | Desktop, tablet, and mobile layouts through CSS breakpoints |
| Respect user preferences | Semantic navigation and reduced-motion handling |
| Keep the design maintainable | Reusable visual tokens and separated layout/component styles |

---

## Visual Story

```mermaid
flowchart LR
    A[Visitor] --> B[Entrance / Hero]
    B --> C[Courtyard]
    C --> D[Workshop]
    D --> E[Library]
    E --> F[Observatory]
    F --> G[Studio]
    G --> H[Constellation]
    H --> I[Gateway]
```

The experience follows a deliberate journey:

```text
ENTRANCE
   ↓
COURTYARD — Who is Souya?
   ↓
WORKSHOP — What has been built?
   ↓
LIBRARY — What is being questioned?
   ↓
OBSERVATORY — What is being learned?
   ↓
STUDIO — What is being created?
   ↓
CONSTELLATION — What is active on GitHub?
   ↓
GATEWAY — How to connect?
```

### Design Language

| Element | Purpose |
|---|---|
| Midnight navy | Creates depth and a calm nighttime environment |
| Jade and mountain blue | Connects technology, nature, and the pavilion theme |
| Lavender and moonlight | Adds softness and a celestial atmosphere |
| Antique gold | Highlights navigation, labels, and personal identity |
| Cormorant Garamond | Provides expressive editorial headings |
| DM Sans | Keeps supporting text modern and readable |

---

## Website Sections

### 01 — The Entrance

The opening hero presents the pavilion name, identity, and primary actions. It uses `assets/images/pavilion-bg.png`, a shaded overlay, atmospheric copy, and links into the rest of the site.

### 02 — The Courtyard

The Courtyard introduces Souya and summarizes interests: computing, research, languages, visual arts, and ideas. It also links to the GitHub profile.

### 03 — The Workshop

The Workshop showcases three featured projects:

| Project | Focus | Concepts |
|---|---|---|
| Golden Arcs | Interactive detective mystery | OOP, sets, lambdas, function dispatch |
| Single-Layer Perceptron | Educational machine-learning classifier | Classification, scaling, evaluation |
| Tourism & Travel Management | Modular command-line system | OOP, Pandas, CSV, Matplotlib |

Each project card links to its corresponding public GitHub repository.

### 04 — The Library

The Library represents areas of ongoing research and inquiry: Artificial Intelligence, Machine Learning, Computational Systems, and Human–Technology Interaction.

### 05 — The Observatory

The Observatory is a living learning snapshot covering programming, AI and Machine Learning, and Japanese.

### 06 — The Studio

The Studio provides space for visual art, graphic design, illustration, and creative experimentation.

### 07 — The Constellation

The Constellation embeds GitHub overview statistics, contribution streak statistics, and an activity graph. These are supplied by external services and may occasionally be unavailable or delayed.

### 08 — The Gateway

The final contact panel invites thoughtful collaboration and provides an email link.

---

## How It Is Made

This website is intentionally built from browser-native technologies rather than a framework. The browser loads an HTML document, applies stylesheets, downloads the local pavilion artwork and optional external fonts/widgets, then runs small scripts for interaction.

**Artwork disclosure:** The pavilion artwork used for the hero background is AI-generated. It is used as part of the portfolio's visual identity.

```mermaid
flowchart TD
    Visitor[Visitor's browser] --> Document[HTML document]
    Document --> Styles[CSS stylesheets]
    Document --> Artwork[AI-generated local pavilion artwork]
    Document --> Fonts[Google Fonts]
    Document --> Widgets[GitHub activity widgets]
    Document --> Scripts[Vanilla JavaScript]
    Styles --> Design[Responsive visual design]
    Scripts --> Navigation[Mobile navigation]
    Scripts --> Reveal[Scroll reveal]
    Scripts --> Atmosphere[Ambient pointer glow]
```

### Page Structure

HTML provides the content hierarchy and landmarks: header, navigation, main content, sections, project cards, and footer. Each themed space is a section of a single-page experience, and navigation links use section IDs to move around the page.

### Styling

CSS handles the visual system, responsive layout, decorative atmosphere, typography, and interaction states. In the redesign, responsibilities are divided among tokens, environment, layout, components, and responsive stylesheets. Central design tokens make the palette, spacing, and typography easier to keep consistent.

### Interaction

Vanilla JavaScript provides a small set of progressive enhancements:

- Toggle the mobile navigation and keep its ARIA state in sync
- Close the mobile menu after a link is selected or Escape is pressed
- Reveal content when it enters the viewport using `IntersectionObserver`
- Add a gentle pointer-responsive glow on fine-pointer devices
- Avoid the ambient motion when reduced motion is requested

### External Resources

Google Fonts provide Cormorant Garamond and DM Sans. GitHub statistics cards are hosted by third-party widget services. These are enhancements rather than core application services; the page itself has no API backend or database.

---

## Technology Stack

| Technology | Role |
|---|---|
| HTML5 | Semantic page structure and content |
| CSS3 | Layout, visual design, responsive behavior, motion, and themes |
| Vanilla JavaScript | Mobile navigation, reveal animations, and ambient interaction |
| Google Fonts | Cormorant Garamond and DM Sans |
| GitHub Pages | Static hosting |
| GitHub activity widgets | Third-party GitHub metrics and graphs |

There is no package manager, compilation step, framework, database, or backend in the current implementation.

---

## Architecture

```mermaid
flowchart TD
    Browser[Browser] --> Root[Root index.html]
    Browser --> Redesign[redesign/index.html]
    Root --> RootCSS[Root CSS and JavaScript]
    Redesign --> Tokens[redesign/css/tokens.css]
    Redesign --> Environment[redesign/css/environment.css]
    Redesign --> Layout[redesign/css/layout.css]
    Redesign --> Components[redesign/css/components.css]
    Redesign --> Responsive[redesign/css/responsive.css]
    Redesign --> MainJS[redesign/js/main.js]
    Redesign --> Atmosphere[redesign/js/atmosphere.js]
    Root --> Image[assets/images/pavilion-bg.png]
    Redesign --> Image
```

### Root Page

`index.html` is the repository-root entry point used by the default GitHub Pages configuration. It is the primary version visitors see at the site URL.

### Redesign Workspace

`redesign/` contains a separate, more modular implementation and should be understood as a design iteration/workspace. It has its own HTML entry point, CSS files, and JavaScript. The two versions should not be mistaken for one combined page: each has its own referenced assets and styles.

---

## Repository Structure

```text
My-jade-pavilion/
├── index.html                 # Root portfolio page
├── README.md                  # Project overview and design documentation
├── LICENSE                    # Repository license
├── assets/
│   └── images/
│       ├── .gitkeep
│       └── pavilion-bg.png    # AI-generated hero artwork
└── redesign/
    ├── index.html             # Modular redesign page
    ├── css/
    │   ├── tokens.css         # Color, typography, spacing, and effects
    │   ├── environment.css    # Background, atmosphere, and hero
    │   ├── layout.css         # Page and section layout
    │   ├── components.css     # UI components and visuals
    │   └── responsive.css     # Tablet and mobile behavior
    └── js/
        ├── main.js            # Navigation and reveal behavior
        └── atmosphere.js      # Reduced-motion-aware ambient glow
```

---

## Viewing the Source

The live website is the recommended way to experience the portfolio. The public repository also lets visitors read the source and understand the implementation directly through GitHub's file viewer.

To explore how a particular feature works, open the relevant file in the repository:

- Page content and section links: `index.html` or `redesign/index.html`
- Design tokens: `redesign/css/tokens.css`
- Responsive rules: `redesign/css/responsive.css`
- Page atmosphere: `redesign/css/environment.css`
- Mobile navigation and scroll reveal: `redesign/js/main.js`
- Pointer atmosphere: `redesign/js/atmosphere.js`
- Hero artwork: `assets/images/pavilion-bg.png`

The repository is presented for **viewing and learning about this specific implementation**. It is not an invitation to clone, adapt, republish, or present the project or its visual assets as someone else's work. Please link to the original project when referencing it.

---

## Responsive and Accessibility Design

### Responsive Behavior

At widths below approximately 950 pixels, project grids reorganize into fewer columns, the featured project changes layout, and section spacing is reduced. Below approximately 680 pixels, the navigation becomes a toggleable menu, cards and content layouts stack vertically, and hero sizing and page gutters adapt for smaller screens.

### Interaction and Accessibility Features

- Semantic HTML sections and navigation
- `aria-label`, `aria-expanded`, and `aria-controls` attributes for navigation
- Keyboard support for the mobile menu, including Escape to close
- `IntersectionObserver`-based scroll reveals
- Reduced-motion handling for decorative motion
- Pointer effects limited to devices with fine pointers
- Passive pointer event listeners

Future accessibility work could add stronger visible focus styles, keyboard and screen-reader testing, contrast checks, and automated HTML/accessibility audits.

---

## Performance and External Services

### Current Strengths

- No build dependencies
- Small vanilla JavaScript footprint
- Static assets and CSS-driven visual components
- Passive event listeners
- `IntersectionObserver` for scroll reveals
- Responsive layout and reduced-motion support

### External Dependencies

The experience currently references Google Fonts and third-party GitHub statistics services. These services may add loading time or become temporarily unavailable. The core site remains a static page, but those optional resources may not render in that case.

### Improvement Opportunities

- Compress and convert the pavilion image to WebP or AVIF
- Self-host or subset fonts
- Lazy-load below-the-fold statistics images
- Remove unused styles between the root and redesign implementations
- Improve image dimensions, metadata, and social preview cards
- Add automated performance checks

---

## Future Scope

These are ideas for how the portfolio may grow; they are not promises or scheduled release dates.

### Near-Term Possibilities

- Decide whether the modular redesign should replace the current root version
- Refine keyboard focus visibility and accessibility testing
- Optimize the hero artwork and external image loading
- Add cohesive project thumbnails and stronger project descriptions
- Improve search-engine metadata and social sharing previews
- Keep the learning and project information current

### Medium-Term Possibilities

- Add individual project pages with screenshots, context, and lessons learned
- Publish research notes or a small writing archive
- Add project filters by topic or technology
- Create an accessible artwork gallery
- Add a résumé page or downloadable résumé
- Make activity statistics resilient when third-party widgets are unavailable
- Explore multilingual content

### Longer-Term Possibilities

- Establish a content model for projects, research, and creative work
- Add a timeline of projects and learning milestones
- Embed interactive demonstrations where useful
- Expand the design system and document reusable visual patterns
- Add visual regression and accessibility checks to publishing
- Consider offline-friendly behavior while preserving the lightweight static approach

```mermaid
flowchart LR
    A[Polish current experience] --> B[Improve accessibility and performance]
    B --> C[Expand project and research storytelling]
    C --> D[Add interactive and multilingual content]
    D --> E[Build a long-term personal archive]
```

---

## License and Use

The repository contains an MIT License. That license grants broad permission to use, copy, modify, distribute, sublicense, and sell copies of the software, subject to its conditions. **This README cannot override the license.**

So the current repository license does not support a restriction saying that others may only view the source and may not copy or modify it. If the intended policy is genuinely view-only, the repository owner would need to replace the MIT license with an appropriate rights statement and review the project's assets and dependencies' licenses as well. Until then, the existing `LICENSE` file governs reuse of the code.

Please do not claim authorship of the portfolio or its artwork. For questions about the project, contact [Shivangi Chaudhary](mailto:eng.shivangichaudhary@gmail.com).

---

<p align="center"><em>Made with curiosity and a little imagination.</em></p>
