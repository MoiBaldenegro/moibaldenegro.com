# Issue #10 — Limpieza de búsqueda

- En Chrome, la X vaciaba el campo de `/search?q=arquitectura` y dejaba esa URL y sus resultados.
- Rojo. `node --test tests/search-clear.test.mjs` falló en 2 de 2 pruebas. Quedaba `q=arquitectura` en la URL y el índice pendiente volvía a ocultar la guía.
- Verde. Las dos pruebas pasaron y `./init.sh` completó la validación de formato, la suite y el build.
- Chrome con el build local verificó el envío desde el perfil y la portada, la búsqueda en vivo, la paginación, el aviso sin resultados y la limpieza con la X, el botón de resultados y Escape.
