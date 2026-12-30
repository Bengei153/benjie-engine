# Benjie Engine

A responsive digital product studio website built with React, TypeScript, Vite and Tailwind CSS.

## Run locally

```sh
npm install
npm run dev
```

Use `npm run build` for TypeScript checks and a production build. Use `npm run preview` to preview that build.

## Pages

- Home presents the studio, featured work and capabilities.
- Products includes searchable projects and a status filter. Project links and descriptions live in `src/data.ts`.
- AI Brief links to the newsletter and its social channels.
- Contact prepares an email in the visitor's mail app. Delivery requires the visitor to send the draft. No server is configured for submissions.

## Design and libraries

The homepage turbine is an original SVG illustration generated in `src/components/EngineVisual.tsx`. The interface uses responsive CSS and supports reduced motion.

The redesign builds on these GitHub projects already in the dependency tree.

- [Motion](https://github.com/motiondivision/motion) provides transitions and scroll progress.
- [Lucide](https://github.com/lucide-icons/lucide) provides SVG icons.

Other libraries evaluated include [Lenis](https://github.com/darkroomengineering/lenis) for smooth scrolling and [React Three Fiber](https://github.com/pmndrs/react-three-fiber) for 3D scenes. The current design uses native scrolling and SVG to keep the hero lightweight.

## Interactive effects

- KokonutUI liquid glass menu is used on the AI Brief page. Its source and license are in `src/components/`.
- React Bits Grainient provides the interactive shader backgrounds on the home page.
- Anime.js draws the studio mark as the capabilities section scrolls into view.
- Motion handles the hero's scroll movement, reveals and the cursor spring.
- Rive is loaded for the cursor when `public/rive/cursor.riv` exists. Export a Rive file with a state machine named `cursor` and a boolean input named `hover`. Until then, the cursor uses the animated spring ring.

The AI Brief cover is an original SVG at `public/images/ai-brief-cover.svg`. Limora generation is not connected in this environment. A Limora-generated image can replace the cover when available. Use the brand colors #0D0F12, #FF5A1F and #F4F1EA.

Effects respect the system reduced-motion preference where supported. The shader has a static fallback for reduced motion.
