---
slug: software-dark-factories
title: Software Dark Factories y el papel de las pruebas de aceptación
author: Moises Baldenegro Melendez
img: arch-entry_05.webp
readtime: 2
description: Cómo una fábrica de software con agentes traduce una especificación en cambios y usa escenarios de aceptación para decidir si puede publicarlos.
tags: "#ingenieria-de-software #agentes-ia #automatizacion"
created: "29 Noviembre 2026"
updated: "29 Noviembre 2026"
---

Imagina que abres un issue para publicar un artículo. Escribes el tema, indicas qué portada se puede reutilizar y dices dónde debe aparecer. Un agente crea el Markdown, ejecuta las pruebas y corrige el cambio si hay un fallo. La publicación avanza cuando el sistema verifica el resultado. Ese flujo sirve para entender qué propone una *Software Dark Factory*.

## Qué significa trabajar a oscuras

El nombre viene de la idea de una fábrica que puede operar con las luces apagadas. En software, los agentes toman una especificación, implementan el cambio y usan los resultados de las pruebas para iterar. En el modelo que describe StrongDM, el ciclo de implementación y revisión del código transcurre sin intervención humana. El equipo define qué debe hacer el producto y qué resultados cuentan como aceptables. [Software Factories And The Agentic Moment](https://factory.strongdm.ai/)

## Cómo se comprueba que el cambio hizo lo pedido

Para el artículo de ejemplo, una prueba de compilación comprueba que el sitio puede construirse con el Markdown nuevo. Los escenarios de aceptación comprueban el resultado desde el sitio construido.

- Al abrir la ruta pública del artículo, el servidor devuelve el título y el cuerpo del texto.
- La portada carga desde una imagen que ya usa otro artículo.
- El post aparece en la portada y su título se puede encontrar en el índice de búsqueda.

StrongDM describe escenarios de extremo a extremo que pueden mantenerse fuera del repositorio que modifica el agente. Así, el agente recibe el resultado de la evaluación y el criterio se conserva entre intentos. También usa réplicas de servicios externos para reproducir fallos como un límite de peticiones sin depender de que ocurran en el servicio real. [Caso de StrongDM](https://factory.strongdm.ai/)

## Qué decide el equipo

El equipo fija los permisos del agente, el presupuesto de reintentos y las condiciones que detienen la publicación. Si la ruta devuelve un 404 al agotar los intentos, la corrida termina con evidencia del fallo para que alguien pueda investigarlo. Para una primera prueba como esta, el criterio es concreto y visible. El artículo debe poder abrirse, encontrarse y mostrar su portada.
