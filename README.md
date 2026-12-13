# konjevicante.com

My CV and personal project portfolio. The home page shows my work history (`/`), with a switch to my personal projects (`/projects/`). Each project has its own page with screenshots and a description (`/projects/<slug>/`). In English, and in Croatian under `/hr/`, with light and dark themes.

Built with Vue 3, Vite and [vite-ssg](https://github.com/antfu-collective/vite-ssg). It runs as a single-page app in the browser, and every page is also prerendered to static HTML at build time, so each URL has its own `index.html`.

## Develop

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # type check, then the static site in dist/
npm run preview    # serve dist/ locally
```

## Where things are

| Path | What |
|---|---|
| `src/content/` | Everything the site says. `roles.ts` (work history), `site.ts` (name and links), `ui.ts` (interface text in both languages, date formats), `projects/` (one file per project, and `index.ts`, which lists them) |
| `src/pages/` | `ProfileLayout` (name, contacts and the Experience / Personal projects switch) with its two views, `ExperienceView` and `ProjectsView`; the project page; the not-found page |
| `src/components/` | Top bar with language and theme switches, status badge, screenshot gallery with lightbox |
| `src/composables/` | Current language and paths, page `<head>`, the project overview's filters, latest push dates from the GitHub API |
| `src/styles/main.css` | All styles, and the Inter font |
| `public/projects/<slug>/` | Screenshots |

## Add or change a project

1. Add `src/content/projects/<slug>.ts` (copy an existing one) and list it in `src/content/projects/index.ts`. The slug is the URL: `/projects/<slug>/`.
2. Every text field has `en` and `hr`.
3. `released` (YYYY-MM-DD) orders the overview, newest first: when the project was released, or started if it isn't out yet. `tech` is the main language, which the overview filters by. `tagline` is the one-line description on the overview; `summary` opens the project page.
4. `repo` is the repository name under github.com/antekonjevic, or `null` while it isn't public. `updated` is the fallback date; in the browser it's replaced with the repository's latest push.
   A project split over several repositories, some of them private, lists them under `parts` (name, summary, `repo` or `null`, license, stack) and sets `repo: null`. Its page then shows a Parts section instead of Stack, and the header links to it with the latest push across its public repositories.
5. Screenshots go in `public/projects/<slug>/`, listed under `screenshots` with their pixel size. Add `srcDark` for a dark-mode variant and `pixelated: true` for pixel art. Portrait images are shown in a scrolling row and landscape ones full width. About 600 px wide is enough for phone screenshots. The overview shows `cover`, or else the first screenshot, or a placeholder if there's neither. Its thumbnail is 16:10 and cropped from the top, so a project with only phone screenshots needs a landscape `cover`.

The build fails on type errors, so a missing translation or field shows up there.

## Hosting

`dist/` is a plain static site. Use `index.html` as the index document (it serves `/hr/` and `/projects/<slug>/` too) and `404.html` as the error document. Hashed files in `dist/assets/` can be cached for a long time; the HTML shouldn't be.

## License

The code is under the [MIT License](LICENSE). The content (CV details, project descriptions and screenshots) is mine and isn't covered by it. The Priče iz davnine screenshots include third-party pixel art used under its own license.
