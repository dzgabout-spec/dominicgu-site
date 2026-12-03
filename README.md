# dominicgu-site

Personal portfolio site for Dominic Gu. Astro, Tailwind CSS 4, self-hosted fonts, no client-side JavaScript.

## Run it locally

Needs Node 22.23.4 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Which file to edit

| To change | Edit |
| --- | --- |
| Email, booking link, LinkedIn, Substack, Instagram, site URL | `src/config/site.ts` |
| Nav links | `src/config/site.ts` |
| Writing links | the `entries` array in `src/components/sections/RecentWriting.astro` |
| A case study, or its homepage card | its file in `src/content/work/` |
| Copy in a homepage section | the matching file in `src/components/sections/` |
| The description shown in search results and link previews | `description` in `src/config/site.ts` |
| Photos | drop files in `public/images/` (names below) |
| Colors, type sizes, spacing | `tailwind.config.js` (responsive type sizes are in `src/styles/global.css`) |

Search the code for `TODO` to find placeholders still to fill in.

## Add a case study

1. Copy `src/content/work/atara-mulan.md` to a new file. The filename becomes the URL: `new-client.md` is served at `/work/new-client`.
2. Edit the fields at the top and the four sections below them.

The homepage card is created from the same file, so `SelectedWork.astro` needs no new card. `order` sets its position. The section subtitle says "Three engagements", so update that line in `SelectedWork.astro` when the count changes.

For an unfinished case study, set `comingSoon: 'Case study coming Q1 2027.'` and leave out `heroImage`. To finish one, remove `comingSoon`, then add `descriptor`, `heroImage` and the four sections. Renaming the file changes its URL.

To place extra images between paragraphs, put them in `public/images/work/` and add a line such as `![Living room, Peak residence](/images/work/atara-living-room.jpg)`.

## Add photos

Each slot shows a color block until a file with the right name exists. No code change is needed.

| File in `public/images/` | Shape |
| --- | --- |
| `portrait-hero.jpg`, `portrait-person.jpg` | 4:5 portrait |
| `work/atara-mulan-card.jpg`, `work/four-walls-card.jpg`, `work/coach-engagement-card.jpg` | square |
| `work/atara-mulan-hero.jpg`, `work/four-walls-hero.jpg` | 16:9 |
| `og-image.jpg` (optional, shown when the link is shared) | 1200 × 630 |

Resize photos to about 1600px on the long side and keep them under 400 KB, or the site will slow down. Export them without location data, because phone photos can contain GPS coordinates.

## Deploy

Cloudflare Pages rebuilds the site on every push to `main`. One-time setup in the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**, choose this repo, then set:

- Framework preset: Astro
- Build command: `npm run build`
- Build output directory: `dist`

The Node version comes from `.nvmrc`. If Cloudflare gives you an address other than `dominicgu-site.pages.dev`, update `url` in `src/config/site.ts`.

## Use a custom domain

1. Buy the domain in Cloudflare Registrar.
2. In the Pages project, open **Custom domains** and add it.
3. Run this with your domain. It updates canonical links, the sitemap, `robots.txt` and share tags, then redeploys:

```bash
sed -i '' "s|^  url: .*|  url: 'https://dominicgu.com',|" src/config/site.ts && git commit -am "Use custom domain" && git push
```
