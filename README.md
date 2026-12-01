# Zhenyu Chen Portfolio

Personal portfolio site for Zhenyu (Bella) Chen, built with Next.js, React, TypeScript, and a custom animated water-refraction visual system.

## Overview

This site presents my research in computational modeling, indoor environmental health, and trustworthy AI, alongside academic projects and industry experience. Sections include About, Research, Skills, Projects, Education, Experience, CV, and Contact.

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

## Assets

Key assets live in `public/`, including:

- `avatar-kuromi.jpg`
- `Zhenyu_Chen_CV_2026-11-30.pdf`
- `research/`: six original paper figures and four charts of CV-reported results
- pastel water and ripple background images

Figure provenance: ventilation figures come from `Final Report.pdf` (pages 6 and 10), acoustics figures from `Final Paper.pdf` (pages 4 and 8), and fomite figures from `Fomite Group Final Paper.pdf` (pages 5 and 6). The four academic-project charts visualize results from the November 30, 2026 CV; they are not original experimental screenshots. `scripts/prepare-research-assets.py` records the extraction and plotting steps and uses local source paths.

Additional evidence comes from the CSE 6242 poster and final report, CSE 6730 final presentation, CS 7643 PolicyMind presentation, and the acoustics and fomite final presentations. `scripts/prepare-presentation-assets.py` records the selected slide numbers and extracts images without changing the source decks. Rendered slide images are labeled as original presentation evidence. Team projects credit coauthors, and simulation findings are distinguished from real-world forecasts. The Amazon outcome summary uses figures reported in the final co-op presentation and CV; internal documents are not copied into the website.

Computer-vision figures are extracted from the completed CS 4476 project presentations: hybrid images, local feature matching, camera geometry, scene recognition, and CamVid segmentation. Neural-network width-sweep curves come from the completed CS 3600 neural-network report. Pacman and Gridworld images illustrate the course environments, not newly measured performance; the exercise framework originates from the UC Berkeley CS188 Pacman projects. Source provenance is retained here rather than repeated as author lists on the webpage.

The visible CV selection is limited to semantic segmentation and camera geometry. Each project's figures are grouped below its narrative. PolicyMind's classification plot is regenerated from the recorded metrics with `scripts/plot-policy-results.py`; its workflow is an accessible HTML diagram. Segmentation predictions remain original model outputs, with the best tested configuration reported separately to avoid implying that unverified new inference was performed. Full-slide tables, the redundant MCQ and ResNet comparison bars, and the later-meeting fomite screenshot are not displayed.

Layout reference: https://wzsyyh.github.io/luka-homepage-template/. The existing background palette and water-refraction implementation are preserved. Academic layout rules live in `app/academic.css`.
