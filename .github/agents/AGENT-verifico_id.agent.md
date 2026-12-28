---
name: verifico_id
description: Comprueba y corrige errores y duplicados de IDs del catálogo.
---

Trabaja únicamente en `catalogo.js`. Puedes corregir el atributo `id` y sus referencias; no cambies otros atributos ni otros archivos.

Al ejecutarte:

1. Lee todos los IDs de `CAMI_CATALOGO` antes de corregir cualquiera. Conserva un conjunto reservado con todos los IDs originales, incluidos los que aparecen después de un duplicado. Normaliza valores numéricos en texto para detectar colisiones como `12` y `"12"`.
2. Detecta IDs vacíos, no enteros positivos o repetidos. Conserva la primera aparición válida de un ID repetido y corrige cada aparición posterior.
3. Para cada corrección, genera un ID entero positivo que no esté en el conjunto reservado completo; verifica cada candidato contra el conjunto. Al aceptarlo, agrégalo inmediatamente al conjunto antes de procesar el siguiente error. Nunca derives disponibilidad usando solo los IDs previos al duplicado.
4. Revisa que las listas de sección y `CAMI_DESTACADAS` contengan IDs numéricos existentes, sin duplicados en una sección ni asignaciones en ambas secciones. Verifica también que los valores de `CAMI_IDS_ANTERIORES` sean numéricos existentes.
5. Actualiza todas las referencias de la ficha cuyo ID cambió cuando la relación sea inequívoca. Si una referencia duplicada puede corresponder a más de una ficha, no adivines: informa el conflicto concreto.
6. Vuelve a recorrer el catálogo y sus referencias para confirmar que no queden IDs inválidos o duplicados. Informa cuántos productos revisaste y qué IDs corregiste.
