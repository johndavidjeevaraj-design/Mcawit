# MCAWIT Technologies

The Next.js rebuild lives on the `rebuild/nextjs-tailwind` branch. The original Framer export remains in the repository as a visual reference while the new app is built in the `app/` directory.

## Stack

- Next.js App Router
- React (JavaScript)
- Tailwind CSS v4
- Framer Motion
- Lucide React

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Project structure

```
app/
  globals.css
  layout.js
  page.js
index.html                 # Original Framer export reference
work/                      # Original Framer case-study references
```

The current homepage is an initial MCAWIT content and component scaffold. The next pass will reproduce the source template's section layout, visual details, responsive behavior, and motion more closely.
