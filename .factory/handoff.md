# Handoff

- Issue #9 «Test autopublic» completado. El artículo en español está en `src/content/posts/general/02-software-dark-factories.md` y se sirve en `/posts/software-dark-factories`.
- La portada provisional `arch-entry_05.webp` proviene de «Diseño Arquitectónico vs. Diseño Detallado».
- Las dos pruebas nuevas fallaron primero por la ausencia del artículo y pasaron tras añadirlo. `./init.sh` pasó con la suite completa y el build. El Worker construido sirvió el artículo, la portada, `/home`, el índice de búsqueda y el sitemap en la prueba local.
- Siguiente paso: la fábrica debe ejecutar su verificación y publicar el cambio. Para sustituir la portada más adelante, colocar la nueva imagen en `public/assets/content/` y actualizar `img` en el Markdown.
