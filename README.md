# Web de la Lic. Pamela Weissberg

Astro, islas de React y Tailwind. Se publica en Vercel con cada push a `main`.
Necesita Node 22.23.4 o más nuevo (`node -v` para ver el tuyo).

## Trabajar en la web

- `npm install`: instala las dependencias.
- `npm run dev`: la abre en http://localhost:4321.
- `npm run build`: la compila; si termina sin errores, está lista para el push.

## Dónde se cambia cada cosa

| Qué | Archivo |
|---|---|
| Teléfono, email, redes, horarios, casilla que recibe los turnos, Google Analytics | `src/data/sitio.js` |
| Servicios, preguntas frecuentes, formación, recetas | `src/data/contenido.js` |
| Partes del plato | `src/data/plato.js` |
| Íconos y enlaces de redes | `src/data/redes.js` |
| Colores y tipografías | `src/styles/global.css` |
| Títulos y descripciones para Google | cada archivo de `src/pages/` |
