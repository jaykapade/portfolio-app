# Portfolio: Sanity Studio

Sanity Studio v6, the content editor for the portfolio site in [`../frontend_next`](../frontend_next). See the [root README](../README.md) for how the two fit together.

## Requirements

- Node.js 22.13 or newer
- pnpm: the version is pinned in `package.json` under `packageManager`. Run `corepack enable` to use it.

## Setup

```sh
cp .env.example .env
pnpm install
pnpm dev                 # http://localhost:3333, sign in with your Sanity account
```

| Variable                   | Value                                              |
| -------------------------- | -------------------------------------------------- |
| `SANITY_STUDIO_PROJECT_ID` | The Sanity project ID (shown on sanity.io/manage)  |
| `SANITY_STUDIO_DATASET`    | The dataset name, usually `production`             |

## Scripts

| Command               | What it does                                 |
| --------------------- | -------------------------------------------- |
| `pnpm dev`            | Run the Studio locally on :3333              |
| `pnpm build`          | Build the Studio into `dist/`                |
| `pnpm deploy`         | Deploy the Studio to `*.sanity.studio`       |
| `pnpm deploy-graphql` | Deploy the GraphQL API                       |
| `pnpm lint`           | Lint with `@sanity/eslint-config-studio`     |

## Content types

Defined in [`schemas/`](schemas/) and registered in `schemas/index.js`.

| Type           | Used for                                                                  |
| -------------- | ------------------------------------------------------------------------- |
| `works`        | Project cards: title, description, cover image, code and demo links, tags |
| `abouts`       | The "about me" cards                                                      |
| `skills`       | Skill icons, sorted by `priority`                                         |
| `experiences`  | One per year, holding `workExperience` entries (name, company, desc)      |
| `testimonials` | Testimonials and awards                                                   |
| `brands`       | Brand logos (not shown on the site at the moment)                         |
| `contact`      | Messages sent from the site's contact form                                |

### Adding a project

- **Description:** keep it to about 95–110 characters. The site shows exactly 3 lines, so a longer text gets cut off.
- **Tags:** start with `All`, then use the filter names exactly as written: `React JS`, `Next JS`, `Web App`, `Mobile App`, `UI/UX`, `Go`, `AI`. Other tags are allowed but don't have a filter button.
- **Cover image:** use a landscape image about 1200×1024. Cards crop it to fill the frame, so keep important content away from the edges.

After changing a schema, run `pnpm exec sanity schema validate`.

## Backups

```sh
pnpm exec sanity dataset export production backup.tar.gz
```

To restore one, use `sanity dataset import`.
