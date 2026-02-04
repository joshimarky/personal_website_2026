# Jo Website (local dev)

This folder was originally just `jowebsite_2feb_01.html` exported by “Cocoa HTML Writer” (the real page HTML is escaped inside it).

This repo now includes a Vite + Tailwind + Lucide setup to run the portfolio locally.

## Prerequisites

- Install **Node.js (LTS)** which provides `node` and `npm`.
  - macOS (Homebrew): `brew install node`
  - Or download from the Node website.

## First-time setup

```bash
npm install
```

## Convert your exported HTML into a real page

This generates `index.html` from `jowebsite_2feb_01.html` and wires it to Vite/Tailwind/Lucide.

```bash
npm run extract:html
```

## Run locally

```bash
npm run dev
```

Vite will print a local URL (usually `http://localhost:5173`).

## Build for deployment

```bash
npm run build
npm run preview
```

## Add your resume (optional)

If you want the "Download Resume" button to work locally, copy your PDF to the project's `public/` folder and name it `Resume_JoshiMarkPremnath_v1.0.pdf`. Example (macOS):

```bash
cp "/Users/markjoshipremnath/Documents/01_JOSHI/JoshiMark_Profile_Resume/Send/AdventureRecruitment/Resume_JoshiMarkPremnath_v1.0.pdf" public/Resume_JoshiMarkPremnath_v1.0.pdf
```

The button in the hero links to `/Resume_JoshiMarkPremnath_v1.0.pdf` and will trigger a browser download when present.

