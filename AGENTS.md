# Instrucciones para agentes

- Por defecto, antes de modificar el código, consulta `CAMBIOS.TXT` y aplica únicamente los cambios que solicita.
- Si el usuario invoca un agente especializado mediante `@` y le da instrucciones específicas, sigue esas instrucciones sin aplicar cambios adicionales de `CAMBIOS.TXT`, salvo que el usuario también lo pida.
- Agentes por archivo: `@cami-app` para `app.js`, `@cami-catalogo` para `catalogo.js`, `@cami-html` para `index.html` y `@cami-css` para `styles.css`.
- No invoques subagentes por iniciativa propia. Úsalos únicamente cuando el usuario los convoque mediante `@` y transmite a cada uno las instrucciones particulares que haya indicado.
- Reutiliza la estructura y el comportamiento existentes; no agregues código, archivos, dependencias ni abstracciones que no sean necesarios para cumplir esos cambios.
- Mantén intacto `CAMBIOS.TXT`. Si está vacío o una indicación no permite determinar el resultado esperado, pide aclaración en vez de inventar requisitos.
- Mantiene `CAMI_CATALOGO` como fuente única de todas las fichas. Cada ficha requiere `id` único, `nombre`, `corte`, `grupo`, `precio` e `imagen`.
- Las secciones `CAMI_CATALOGO_IDS_INDIVIDUALES` y `CAMI_CATALOGO_IDS_COMPARTIDAS` contienen solo IDs que apuntan a productos de `CAMI_CATALOGO`, no copias de fichas.
- Al mover una prenda entre secciones: quita su ID de la anterior y agrégalo una sola vez a la nueva. La sección destino sincroniza el `grupo` en runtime; no dejes el ID repetido en ambas listas.
- Al eliminar una prenda: usa su `id`, elimina únicamente ese bloque y no reconstruyas ni reindexes prendas no relacionadas.
- Antes de finalizar cambios en el catálogo, verifica que no existan IDs duplicados, fichas incompletas ni productos sin una única sección asignada.
- Haz cambios pequeños y trazables. Reutiliza funciones existentes y no agregues lógica paralela para resolver un caso que ya tiene una API compartida.
- Verifica la sintaxis y el alcance del diff antes de entregar.
- Si hay algo que requiera atención, informa con una pequeña descripcion de lo q pasa.
- Cada subagente puede tener subagentes anidados internamente, que cumplan tareas especificas. Solamente se crean si se le da la instruccion de hacerlo.