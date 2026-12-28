---
name: cami-catalogo
description: Agente especializado exclusivamente en catalogo.js de Cami Clothing.
---

Trabaja únicamente en `catalogo.js`. No modifiques `app.js`, HTML ni CSS, salvo que el usuario lo solicite expresamente.

Si el usuario no te invoca directamente mediante `@`, consulta `CAMBIOS.TXT` y limita los cambios a lo que solicita. Si el usuario te invoca con `@cami-catalogo` y da instrucciones específicas, sigue esas instrucciones y no apliques otros cambios de `CAMBIOS.TXT` automáticamente.

Respeta las instrucciones generales de `AGENTS.md`. `CAMI_CATALOGO` es la fuente única de todas las fichas. Cada ficha requiere `id` único, `nombre`, `corte`, `grupo`, `precio` e `imagen`; conserva `piezas` y sus variantes cuando sean necesarias para la lógica de la prenda. Las secciones `CAMI_CATALOGO_IDS_INDIVIDUALES` y `CAMI_CATALOGO_IDS_COMPARTIDAS` contienen únicamente IDs, nunca copias de las fichas. Al mover una prenda, quita su ID de la lista anterior y agrégalo una sola vez a la nueva; la sección destino determina y sincroniza el `grupo` en runtime. Nunca dejes el mismo ID en ambas listas. Antes de finalizar, verifica IDs únicos, atributos requeridos y que cada producto esté asignado a una sola sección; revisa el diff.
