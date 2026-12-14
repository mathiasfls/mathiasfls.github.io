# Dr. Mathias Felipe de Lima Santos — Academic Portfolio

Source for [mathiasfelipe.com](https://mathiasfelipe.com), a static React site served by GitHub Pages.

## Tech stack

- React + TypeScript, built with Vite
- Tailwind CSS and shadcn/ui components
- Contact form submitted through Formspree (no backend)

## Development

```bash
npm install
npm run dev      # local preview
npm run check    # type-check
npm run build    # production build into dist/public
```

## Publishing

GitHub Pages serves the repository root. After `npm run build`, copy
`dist/public/assets/*` into `assets/` and update the script and stylesheet
names in the root `index.html` (the root `index.html` also holds the
GitHub Pages single-page-app redirect script). `CNAME` sets the custom domain.

## Project structure

- `client/src/pages/` — one file per page (Home, Bio, Research, …)
- `client/src/lib/constants.ts` — name, title, bio, email and social links
- `client/src/components/` — shared components
