# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Portfolio Publishing Workflow

Portfolio information is maintained in:

`scripts/portfolio/projectRecords.js`

Each project has a publication status that determines whether it is included in the generated website.

### Generate Portfolio Content

```bash
npm run generate:portfolio
```

This command generates:

- Published portfolio data.
- Dedicated case study HTML pages.
- XML sitemap.

### Start Development

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

Portfolio generation runs automatically before development and production builds.

### Preview Production Build

```bash
npm run preview
```

### Generated Files

Do not manually edit:

- `src/data/portfolio/publishedProjects.js`
- Generated case study HTML files.
- `public/sitemap.xml`

Modify the master portfolio records or generator templates instead.

Do not place unpublished project assets in the public directory.

### Deployment

Production deployment is performed manually by uploading the contents of the tested `dist` directory to Hostinger.

Obsolete production files must also be removed when necessary.
