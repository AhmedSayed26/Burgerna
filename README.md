# Burgerna

A smash burger restaurant website where you can order from the menu or build your own burger layer by layer. Built with Next.js and React.

It is a front-end project: the menu lives in JSON files, the cart is saved in the browser, and **checkout is not implemented yet**. Prices are in EGP, and the ingredient prices in the burger builder are placeholders.

## Features

- **Scroll story:** the home page burger drops in, comes apart into its layers and gets its sauce as you scroll.
- **Burger builder:** stack up to 8 layers from 7 ingredients, with a live price.
- **Menu:** seven burgers, each as a single, double or triple, with optional fries, Pepsi and house sauce.
- **Cart:** change quantities or remove items. It survives a page reload and stays in sync between open tabs.
- **Reduced motion:** animations are cut back for visitors who ask their system for less motion.

## Getting started

You need Node.js 22 or later.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). No environment variables are needed for development.

For production, set `SITE_URL` to the public address (for example `https://example.com`) **at build time**. Canonical links, the sitemap, `robots.txt` and share images use it. On Vercel it falls back to the project's production domain; anywhere else it falls back to `http://localhost:3000`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds for production |
| `npm start` | Serves the production build |
| `npm run lint` | Runs ESLint |
| `npm test` | Runs the unit tests with Node's built-in test runner |

## Pages

| Route | Content |
| --- | --- |
| `/` | Scroll story and burger builder |
| `/menu` | Menu and order options |
| `/design-system` | Preview of colours, type and shared components (not indexed by search engines) |

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) and React 19 with the React Compiler
- [Tailwind CSS 4](https://tailwindcss.com), plus CSS Modules for complex layouts
- [GSAP](https://gsap.com) for the builder animations and [Lenis](https://lenis.dev) for smooth scrolling

## Project structure

```text
public/images/     Sandwich pictures, one per size
src/
  app/             Routes, root layout and global styles
  sections/        The content of each page
  components/      Shared UI, header, cart and burger stack
  data/            Menu, sizes and extras (JSON)
  hooks/           React hooks for the cart, scrolling and effects
  lib/             Cart, pricing and burger builder logic
  motions/         Animation timelines and renderers
  assets/          Burger layer images
```

Tests sit next to the code they cover, as `*.test.js`.

## Common changes

- **Menu burgers:** edit `src/data/sandwiches.json`. Each burger needs a picture for all three sizes in `public/images/sandwiches/`.
- **Sizes and extras prices:** edit `src/data/orderOptions.json`.
- **Builder ingredients and prices:** edit `src/lib/burgerBuilder.js`. A new ingredient also needs an image in `src/components/burger/ingredientImages.js`.
- **Colours, type and spacing tokens:** edit the `@theme` block in `src/app/globals.css`, then check `/design-system`.
- **Site name and description:** edit `src/lib/site.js`. The share image is `src/app/opengraph-image.jpg`, and the icons are `icon.svg`, `favicon.ico` and `apple-icon.png` in the same folder.

Run `npm test` after changing the menu: it checks that every burger has its pictures and that single prices stay between EGP 120 and 250.
