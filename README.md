# The Jade Pavilion

<p align="center">
  <img src="assets/images/pavilion-bg.png" alt="The Jade Pavilion banner" width="100%">
</p>

<h1 align="center">Welcome to the Jade Pavilion</h1>

<p align="center">
  <strong>A cinematic, responsive personal archive for projects, research, learning, art, and ideas.</strong>
</p>

<p align="center">
  <a href="https://shivangichaudhary-cse.github.io/My-jade-pavilion/"><strong>View Live Website</strong></a>
  ·
  <a href="#getting-started"><strong>Run Locally</strong></a>
  ·
  <a href="#roadmap"><strong>Future Scope</strong></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML-47.8%25-7A96B0?style=for-the-badge&logo=html5&logoColor=white" alt="HTML percentage">
  <img src="https://img.shields.io/badge/CSS-45%25-719E99?style=for-the-badge&logo=css&logoColor=white" alt="CSS percentage">
  <img src="https://img.shields.io/badge/JavaScript-7.2%25-D5C39B?style=for-the-badge&logo=javascript&logoColor=101B32" alt="JavaScript percentage">
  <img src="https://img.shields.io/badge/license-MIT-A9A0C4?style=for-the-badge" alt="MIT License">
</p>

> **Souya — The Jade Pavilion** is a personal digital world built around a simple idea: a portfolio does not need to feel like a resume. It can feel like a place.

---

## Table of Contents

- [Overview](#overview)
- [Visual Story](#visual-story)
- [Website Sections](#website-sections)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Repository Structure](#repository-structure)
- [Getting Started](#getting-started)
- [Customization](#customization)
- [Responsive and Accessibility Design](#responsive-and-accessibility-design)
- [Performance and External Services](#performance-and-external-services)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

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

The project is deliberately framework-free. It runs as a static website using semantic HTML, modular CSS, and small vanilla JavaScript modules.

### Project Goals

| Goal | Implementation |
|---|---|
| Create a memorable personal brand | Cinematic visuals, pavilion metaphor, consistent typography and color tokens |
| Showcase multiple areas of work | Dedicated sections for projects, research, learning, and creative interests |
| Require no build system | Open the HTML directly or serve it with any static HTTP server |
| Remain responsive | Desktop, tablet, and mobile layouts through dedicated CSS breakpoints |
| Respect user preferences | Reduced-motion support and semantic navigation |
| Keep customization accessible | Central CSS tokens and clearly divided layout/component styles |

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

The opening hero presents the pavilion name, central identity, and primary actions. It uses the visual from `assets/images/pavilion-bg.png`, a shaded overlay, atmospheric copy, and links to the content below.

### 02 — The Courtyard

The Courtyard introduces Souya and summarizes interests:

- Computing
- Research
- Languages
- Visual arts
- Ideas

It also links directly to the GitHub profile.

### 03 — The Workshop

The Workshop showcases three featured projects:

| Project | Focus | Concepts |
|---|---|---|
| Golden Arcs | Interactive detective mystery | OOP, sets, lambdas, function dispatch |
| Single-Layer Perceptron | Educational machine-learning classifier | Classification, scaling, evaluation |
| Tourism & Travel Management | Modular command-line system | OOP, Pandas, CSV, Matplotlib |

Each project card links to the corresponding public GitHub repository.

### 04 — The Library

The Library represents areas of ongoing research and inquiry:

- Artificial Intelligence
- Machine Learning
- Computational Systems
- Human–Technology Interaction

### 05 — The Observatory

The Observatory is a living learning snapshot covering:

- Programming
- AI and Machine Learning
- Japanese

It is structured so the list can evolve as skills and learning interests change.

### 06 — The Studio

The Studio provides space for visual art, graphic design, illustration, and creative experimentation.

### 07 — The Constellation

The Constellation embeds live GitHub data supplied by third-party services:

- GitHub overview statistics
- Contribution streak statistics
- An activity graph

The README includes a note that these services may occasionally be unavailable or delayed.

### 08 — The Gateway

The final contact panel invites collaboration and provides an email link.

---

## Technology Stack

| Technology | Role |
|---|---|
| HTML5 | Semantic page structure and content |
| CSS3 | Layout, visual design, responsive behavior, motion, and themes |
| Vanilla JavaScript | Mobile navigation, reveal animations, and ambient interaction |
| Google Fonts | Cormorant Garamond and DM Sans |
| GitHub Pages | Static hosting |
| GitHub Readme Stats | Third-party portfolio activity widgets |
| MIT License | Open reuse terms |

There is no package manager, compilation step, framework, database, or backend in the current implementation.

---

## Architecture

```mermaid
flowchart TD
    Browser[Browser] --> HTML[index.html / redesign/index.html]
    HTML --> Layout[CSS Layout]
    HTML --> Components[CSS Components]
    HTML --> Environment[CSS Environment]
    HTML --> Tokens[CSS Design Tokens]
    HTML --> Image[Local Pavilion Image]
    HTML --> Fonts[Google Fonts]
    HTML --> Stats[Third-party GitHub Widgets]

    Layout --> JS[JavaScript Modules]
    Components --> JS
    JS --> Menu[Mobile Navigation]
    JS --> Reveal[Intersection Reveal]
    JS --> Atmosphere[Ambient Pointer Glow]
```

### `index.html`

The main root entry point contains the complete portfolio and is loaded directly by GitHub Pages.

### `redesign/`

An experimental or modular redesign workspace. It separates styles and scripts more explicitly:

- `redesign/index.html` — redesigned document
- `redesign/css/tokens.css` — reusable design variables
- `redesign/css/environment.css` — background, atmosphere, and hero environment
- `redesign/css/layout.css` — page and section layouts
- `redesign/css/components.css` — cards, links, buttons, navigation, and UI pieces
- `redesign/css/responsive.css` — tablet and mobile rules
- `redesign/js/main.js` — navigation and scroll reveals
- `redesign/js/atmosphere.js` — subtle pointer-based ambient interaction

> The repository currently contains both the root implementation and a redesign directory. Keep one of them as the primary deployed entry point before adding a build pipeline or alternate routing.

---

## Repository Structure

```text
My-jade-pavilion/
├── index.html                 # Primary portfolio document
├── README.md                  # Project documentation
├── LICENSE                    # MIT license
├── assets/
│   └── images/
│       ├── .gitkeep
│       └── pavilion-bg.png    # Main visual hero asset
├── css/                       # Styles used by the root page
├── js/                        # Script used by the root page
└── redesign/
    ├── index.html             # Modular redesign document
    ├── css/
    │   ├── tokens.css         # Colors, typography, spacing, and effects
    │   ├── environment.css    # Background, atmosphere, and hero styling
    │   ├── layout.css         # Section and grid structure
    │   ├── components.css     # UI components and detailed visuals
    │   └── responsive.css     # Breakpoints and mobile behavior
    └── js/
        ├── main.js            # Navigation and reveal behavior
        └── atmosphere.js      # Reduced-motion-aware ambient pointer effect
```

> The root `css/` and `js/` directories are referenced by `index.html`. Use the file names shown in the HTML entry point and keep asset paths relative to the deployed page.

---

## Getting Started

### Prerequisites

- A modern web browser
- A local web server is recommended, though the static page may also open directly
- Git, if cloning the repository

### Clone the Repository

```bash
git clone https://github.com/shivangichaudhary-cse/My-jade-pavilion.git
cd My-jade-pavilion
```

### Run Locally

Because this is a static project, several options are available.

#### Option 1: Open the HTML

Open `index.html` directly in a browser.

#### Option 2: Python HTTP server

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

#### Option 3: VS Code Live Server

1. Install the Live Server extension.
2. Open `index.html`.
3. Choose **Open with Live Server**.

### Deploy with GitHub Pages

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Select the `main` branch.
4. Select `/ (root)` as the source folder.
5. Save and wait for GitHub Pages to publish the site.

The live format will normally be:

```text
https://<username>.github.io/<repository>/
```

---

## Customization

### Change the Identity

Update page title and personal text in:

- `index.html`
- `redesign/index.html`

The main fields include:

- Name and alias
- Meta description
- Social and project URLs
- Email address
- Section descriptions
- Learning interests
- Project details

### Change Colors

The modular redesign stores design values in `redesign/css/tokens.css`:

```css
:root {
  --night: #101b32;
  --jade: #719e99;
  --lavender: #a9a0c4;
  --gold: #d5c39b;
}
```

Changing these variables updates most surfaces and highlights consistently.

### Replace the Hero Artwork

Replace:

```text
assets/images/pavilion-bg.png
```

with new artwork of similar dimensions for a natural fit. Update the `background-image` path in `redesign/css/environment.css` if the filename or location changes.

### Update GitHub Widgets

The activity cards use external image endpoints in the HTML. Update the `username` parameter and color values to match a different account or theme.

```html
https://github-readme-stats.vercel.app/api?username=YOUR_USERNAME
```

### Add a Project

1. Copy an existing `<article class="project-card">` or redesign `<a class="project-card">` block.
2. Update the title, description, tags, and repository URL.
3. Add or adjust project artwork using CSS.
4. Test the layout at desktop and mobile widths.

---

## Responsive and Accessibility Design

### Responsive Behavior

At widths below approximately 950 pixels:

- Project grids reorganize into fewer columns
- The featured project becomes a two-column block
- Section spacing is reduced

At widths below approximately 680 pixels:

- Navigation becomes a toggleable mobile menu
- Project cards stack vertically
- The hero uses a mobile-safe height and crop
- Courtyard, library, studio, statistics, and footer layouts become single-column
- Page gutters and section spacing adapt

### Interaction and Accessibility Features

- Semantic HTML sections and navigation
- `aria-label`, `aria-expanded`, and `aria-controls` attributes
- Keyboard-accessible mobile navigation
- Escape-key support for closing the menu
- Link and button focus states inherited through browser behavior
- Scroll reveal implemented with `IntersectionObserver`
- Reduced-motion support that removes reveal and transition behavior
- Pointer environment effects limited to fine-pointer devices
- Passive pointer event listeners

For an even stronger accessibility foundation, future revisions should add explicit focus styles, keyboard-tested components, image alternative text checks, contrast testing, and automated HTML auditing.

---

## Performance and External Services

### Current Strengths

- No build dependencies
- Small vanilla JavaScript footprint
- CSS-only visual components
- Static assets
- Passive event listeners
- `IntersectionObserver` for reveals
- Mobile-specific layout rules
- Reduced-motion handling

### External Dependencies

The page currently depends on:

- Google Fonts
- GitHub Readme Stats
- GitHub streak statistics
- GitHub activity graph

These widgets can add latency or fail independently of the portfolio. A future offline or privacy-oriented version should replace them with locally cached or server-generated metrics.

### Optimization Opportunities

- Compress and convert the pavilion image to WebP or AVIF
- Define explicit image dimensions
- Subset or self-host fonts
- Use `loading="lazy"` for large or below-fold graphics
- Preload only the most important visual asset
- Remove unused CSS between the primary and redesign implementations
- Consolidate duplicate markup
- Add performance and Lighthouse automation

---

## Roadmap

### Short-Term Improvements

- [ ] Choose one canonical design and remove or clearly label the redesign prototype
- [ ] Add a local build or development script
- [ ] Add explicit focus-visible styles
- [ ] Add an automated accessibility test
- [ ] Add project thumbnails and consistent art assets
- [ ] Improve SEO metadata, Open Graph cards, and social preview images
- [ ] Add a human-readable sitemap and robots configuration
- [ ] Reduce duplicate styles and scripts

### Medium-Term Features

- [ ] Add individual project detail pages
- [ ] Add a research notes or blog section
- [ ] Add filtering for project type and technology
- [ ] Add a downloadable résumé
- [ ] Add language and theme preferences
- [ ] Add accessible image galleries for artwork
- [ ] Replace external GitHub widgets with a resilient data component
- [ ] Add a contact form with spam protection
- [ ] Add analytics that respect visitor privacy

### Long-Term Vision

- [ ] Convert the project into a lightweight component-based implementation
- [ ] Add a headless content system for projects, research, and artwork
- [ ] Implement a fully offline or app-shell experience
- [ ] Support multilingual content
- [ ] Add full keyboard and screen-reader interaction testing
- [ ] Add automated visual regression testing
- [ ] Publish versioned design tokens and a small design system
- [ ] Add an annual archive or timeline of learning and work
- [ ] Integrate project demos directly into the portfolio

### Upgrade Priority

```mermaid
quadrantChart
    title Roadmap Priority
    x-axis Low effort --> High effort
    y-axis Low impact --> High impact
    quadrant-1 Strategic
    quadrant-2 Quick wins
    quadrant-3 Optional
    quadrant-4 Major investments
    Accessibility and canonical design: [0.35, 0.90]
    Project detail pages: [0.55, 0.82]
    Resilient GitHub stats: [0.45, 0.65]
    SEO and social previews: [0.30, 0.75]
    Image optimization: [0.25, 0.60]
    Blog and notes: [0.60, 0.70]
    Headless content system: [0.85, 0.88]
    Multilingual support: [0.80, 0.72]
```

---

## Technology Composition

```mermaid
pie title Repository Language Composition
    "HTML" : 47.8
    "CSS" : 45.0
    "JavaScript" : 7.2
```

This composition reflects a predominantly static frontend: HTML supplies the narrative structure, CSS defines the visual system and responsive behavior, and JavaScript provides targeted interaction rather than application-level state management.

---

## Contributing

Contributions can improve documentation, accessibility, performance, and visual polish. Because this is a personal portfolio, proposed changes should preserve the pavilion identity and the existing narrative structure unless there is a clear redesign objective.

Suggested workflow:

```bash
# Create a branch
git switch -c improvement/your-change

# Make changes and test in a browser

# Commit the update
git add README.md
git commit -m "docs: improve project documentation"

# Push the branch
git push origin improvement/your-change
```

Open a pull request describing:

- What changed
- Why it changed
- Which screen sizes were tested
- Which browsers were tested
- Any accessibility or performance impact

---

## License

This project is licensed under the **MIT License**. See [LICENSE](LICENSE) for the complete terms.

Copyright © 2026 **Shivangi Chaudhary**.

---

<p align="center"><em>Made with curiosity and a little imagination.</em></p>
