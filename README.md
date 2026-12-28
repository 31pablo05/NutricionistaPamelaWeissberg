# Web de la Lic. Pamela Weissberg

Astro, islas de React y Tailwind. Se publica en Vercel con cada push a `main`.
Necesita Node 22.23.4 o más nuevo (`node -v` para ver el tuyo).

## Reemplazar la versión anterior

El proyecto cambia de React + Vite a Astro, así que no alcanza con pisar archivos: hay que sacar los viejos.

1. Confirmá con `git status` que no tenés cambios sin guardar.
2. En la carpeta del repo borrá todo menos `.git` (y `.env` o `.vercel`, si los tenés).
3. Copiá ahí todo el contenido de este zip, incluido `.gitignore`.
4. Corré `npm install` y después `npm run dev` para verla en http://localhost:4321.
5. Corré `npm run build`. Si termina sin errores, hacé el commit y el push a `main`.

Archivos viejos que tienen que desaparecer: `index.html`, `vite.config.js`, `tailwind.config.js`,
`postcss.config.js`, `eslint.config.js`, `CHECKLIST.md`, `OPTIMIZACIONES.md`, `RESUMEN_EJECUTIVO.md`,
`TESTING.md` y el contenido anterior de `src/` y `public/`.

`vercel.json` ya le indica a Vercel que ahora es un proyecto Astro.

## Dónde se cambia cada cosa

| Qué | Archivo |
|---|---|
| Teléfono, email, redes, horarios, casilla que recibe los turnos, Google Analytics | `src/data/sitio.js` |
| Servicios, preguntas frecuentes, formación, recetas | `src/data/contenido.js` |
| Partes del plato | `src/data/plato.js` |
| Colores y tipografías | `src/styles/global.css` |
| Títulos y descripciones para Google | cada archivo de `src/pages/` |
