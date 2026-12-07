# Portfolio

My personal portfolio site: projects, skills, work experience and testimonials, with a contact form. The content is managed in Sanity, so it can be updated without redeploying the site.

Live: <https://jaykapade.netlify.app>

## Repository layout

| Folder                               | What it is                                                            |
| ------------------------------------ | --------------------------------------------------------------------- |
| [`frontend_next/`](frontend_next/)   | The website: Next.js 16, React 19, Framer Motion, Sass                |
| [`backend_sanity/`](backend_sanity/) | Sanity Studio v6: the content schemas and the editor for the site     |

The two folders are separate pnpm projects with their own lockfiles; there is no root `package.json`.

```
Sanity Studio (backend_sanity) ──edits──▶ Sanity Content Lake ◀──reads── Next.js site (frontend_next)
                                          (project + dataset)
```

## Getting started

Requirements: Node.js 22.13 or newer, and pnpm. Run `corepack enable` once and Corepack uses the pnpm version pinned in each `package.json`.

```sh
# Website: http://localhost:3000
cd frontend_next
cp .env.example .env     # set NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET
pnpm install
pnpm dev

# Studio: http://localhost:3333 (in a second terminal)
cd backend_sanity
cp .env.example .env     # set SANITY_STUDIO_PROJECT_ID and SANITY_STUDIO_DATASET
pnpm install
pnpm dev
```

Both apps must point at the same Sanity project and dataset. The site's origin (for example `http://localhost:3000`) must be in the project's CORS origins, otherwise the browser blocks the requests. Check them with `pnpm exec sanity cors list`, from `backend_sanity/`.

## Deployment

- **Website:** Netlify builds `frontend_next/` with `pnpm build`; see [`netlify.toml`](netlify.toml). Set the two `NEXT_PUBLIC_SANITY_*` variables in Netlify's environment settings.
- **Studio:** `pnpm deploy`, from `backend_sanity/`, publishes the Studio to `*.sanity.studio`.
- **Content:** changes in the Studio appear on the site without a redeploy. The site reads through Sanity's CDN, so an edit can take a minute to show up.
