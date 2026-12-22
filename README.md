# Sanjay Portfolio

Standalone React + SCSS portfolio copied from the original black-and-white
portfolio in `Desktop/practice react/Reactapp/src/4.portfolio`, including the
profile photo (`src/assets/portfolio-image.png`).

Crestline is featured as the first project in the Projects section.

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Adding projects

Open `src/components/Projects/Projects.jsx` and add an object to the
`projects` array:

```js
{
  title: "Project name",
  description: "Short summary shown on the card.",
  tech: ["Python", "React"],
  links: [
    { label: "Live Demo", href: "https://...", external: true },
    { label: "GitHub", href: "https://...", external: true },
  ],
}
```

Set `featured: true` to render the card full-width in black.

## Deployment

Pushing to `main` builds the site and publishes `dist` to the `gh-pages`
branch via `.github/workflows/deploy.yml`. GitHub Pages serves that branch at:

`https://ksanjay123576.github.io/Portfolio/`

The Vite `base` is `./` so assets resolve under the repository path.
