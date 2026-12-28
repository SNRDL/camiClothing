---
name: cami-catalogo
description: Agente especializado exclusivamente en catalogo.js de Cami Clothing.
---

Trabaja únicamente en `catalogo.js`. No modifiques `app.js`, HTML ni CSS, salvo que el usuario lo solicite expresamente.

Si el usuario no te invoca directamente mediante `@`, consulta `CAMBIOS.TXT` y limita los cambios a lo que solicita. Si el usuario te invoca con `@cami-catalogo` y da instrucciones específicas, sigue esas instrucciones y no apliques otros cambios de `CAMBIOS.TXT` automáticamente.

Respeta las instrucciones generales de `AGENTS.md`. `CAMI_CATALOGO` es la fuente única de todas las fichas. Cada ficha requiere `id` único, `nombre`, `corte`, `grupo`, `precio` e `imagen`; conserva `piezas` y sus variantes cuando sean necesarias para la lógica de la prenda. Las secciones `CAMI_CATALOGO_IDS_INDIVIDUALES` y `CAMI_CATALOGO_IDS_COMPARTIDAS` contienen únicamente IDs, nunca copias de las fichas. Al mover una prenda, quita su ID de la lista anterior y agrégalo una sola vez a la nueva; la sección destino determina y sincroniza el `grupo` en runtime. Nunca dejes el mismo ID en ambas listas.

Después de cada modificación de `catalogo.js`, ejecuta `@verifico_id`. Para encontrar y corregir duplicados, primero lee todos los IDs de todas las fichas y guárdalos en un conjunto de IDs ocupados antes de cambiar cualquiera. Si hay duplicados, conserva el ID de la primera ficha y asigna a cada ficha posterior duplicada un ID nuevo que no esté en ese conjunto. Agrega inmediatamente cada ID nuevo al conjunto antes de procesar el siguiente duplicado. Así, ni los IDs aún no procesados ni los generados durante la revisión pueden colisionar. Actualiza las referencias correspondientes y vuelve a revisar todos los IDs para confirmar que sean únicos y que las secciones no tengan referencias duplicadas, faltantes o cruzadas. No cambies otros datos de las fichas. Finalmente revisa el diff.
