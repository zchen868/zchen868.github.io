# Zhenyu Chen Portfolio

Personal portfolio site for Zhenyu (Bella) Chen, built with Next.js, React, TypeScript, and a custom animated water-refraction visual system.

## Overview

This site presents my research in computational modeling, indoor environmental health, and trustworthy AI, alongside academic projects and industry experience. Sections include About, Education, Research, Experience, Projects, CV, and Contact.

Live site: https://zchen868.github.io/

## Features

- Interactive pastel water-refraction background with pointer-driven ripple effects
- Responsive academic layout with a sticky profile sidebar and compact content sections, inspired by the Luka homepage template
- Three illustrated VIP research studies with original figures extracted from the final papers
- Eleven selected academic projects spanning computer vision, classical AI, ActiveRec, PolicyMind, epidemic simulation, adversarial ML, and textbook-based LLM evaluation
- Original interface screenshots, training curves, simulation snapshots, and result tables extracted from team presentations and the ActiveRec poster
- Expanded industry contributions and an Amazon testing-outcome summary, without raw internal screenshots or confidential architecture
- Education and experience timelines
- Downloadable CV with a versioned filename to avoid stale browser caches
- Contact form that opens a prefilled email draft
- Static export for GitHub Pages hosting

## Tech Stack

- Next.js
- React
- TypeScript
- Three.js
- Custom CSS
- GitHub Pages

## Local Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Build

Create a production static export:

```bash
npm run build
```

The exported site is generated in `out/`.

## Deployment

The repository includes a GitHub Actions workflow that builds the Next.js static export and deploys `out/` to GitHub Pages whenever changes are pushed to `main`.

Layout reference: https://wzsyyh.github.io/luka-homepage-template/. The existing background palette and water-refraction implementation are preserved. Academic layout rules live in `app/academic.css`.
