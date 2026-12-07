# Portfolio: website

The Next.js (App Router) site. All content comes from the Sanity Studio in [`../backend_sanity`](../backend_sanity); see the [root README](../README.md) for how the two fit together.

## Requirements

- Node.js 22.12 or newer
- pnpm: the version is pinned in `package.json` under `packageManager`. Run `corepack enable` to use it.

## Setup

```sh
cp .env.example .env
pnpm install
pnpm dev                 # http://localhost:3000
```

| Variable                        | Value                                                   |
| ------------------------------- | ------------------------------------------------------- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | The Sanity project ID (shown on sanity.io/manage)       |
| `NEXT_PUBLIC_SANITY_DATASET`    | The dataset name, usually `production`                  |

Both values end up in the browser bundle; they are not secrets.

## Scripts

| Command      | What it does                         |
| ------------ | ------------------------------------ |
| `pnpm dev`   | Start the dev server on :3000        |
| `pnpm build` | Production build (used by Netlify)   |
| `pnpm start` | Serve the production build           |

## Project structure

```
app/                   layout.tsx, page.tsx, globals.css: the single page
src/
  client.js            Sanity client and urlFor() image URL helper
  containers/          page sections: Header, About, Works, Skills, Testimonials, Footer
  components/          Navbar, ThemeToggle, CustomCursor, ScrollProgress, SocialMedia
  wrapper/             AppWrap / MotionWrap: section layout and scroll animations
  context/             ThemeProvider (light and dark themes)
  constants/           local images and icons
```

Each section fetches its own Sanity document type in the browser:

| Section      | Sanity type                 |
| ------------ | --------------------------- |
| About        | `abouts`                    |
| Works        | `works`                     |
| Skills       | `skills`, `experiences`     |
| Testimonials | `testimonials`              |
| Footer form  | creates `contact` documents |

## Notes

- **Images:** use `urlFor(image).width(n).url()` and pick `n` close to the size the image is shown at. The helper already serves WebP or AVIF and never upscales.
- **Project filters:** the filter buttons in `src/containers/Works/Works.jsx` match a project's `tags` exactly. A new tag needs a new button there, and a project needs that exact tag to appear under the button.
- **Card height:** project cards show a 3-line description, so all cards line up at the same height. Keep project descriptions to roughly 95–110 characters.

Deployed on Netlify; see [`../netlify.toml`](../netlify.toml).
