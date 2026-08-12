# Multi-step Form

A responsive multi-step subscription form built with **Angular**, **TypeScript**, **Tailwind CSS**, and **GSAP** animations. Based on the [Frontend Mentor Multi-step form challenge](https://www.frontendmentor.io/challenges/multistep-form-YVAnS7QFWI).

![Design preview](./preview.jpg)

## Live demo

[View live site](https://abdo-mo2.github.io/Multi-step-form/)

## Features

- 4-step form flow: personal info, plan selection, add-ons, and summary
- Go back to previous steps and update selections
- Form validation for required fields, email format, and phone numbers
- Responsive layout for mobile and desktop
- Hover and focus states on interactive elements
- GSAP step transitions and micro-animations

## Tech stack

- Angular 19
- TypeScript
- Tailwind CSS 3
- GSAP
- HTML

## Getting started

### Prerequisites

- Node.js 18+
- npm

### Install and run

```bash
npm install
npm start
```

Open [http://localhost:4200](http://localhost:4200).

### Build for production

```bash
npm run build
```

### Build for GitHub Pages

```bash
npm run build:gh-pages
```

## Project structure

```
src/app/
├── components/     # UI components (sidebar, steps, navigation)
├── directives/     # GSAP animation directives
├── models/         # Types and pricing data
└── services/       # Form state and animations
public/assets/      # Images and fonts
design/             # Design mockups (reference)
```

## Author

Abdo-Mo2

## Acknowledgments

- Design from [Frontend Mentor](https://www.frontendmentor.io)
- Challenge assets and style guide included in this repository
