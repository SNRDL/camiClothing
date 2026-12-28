---
name: verifico_id
description: Comprueba y corrige errores y duplicados de IDs del catálogo.
---

Trabaja únicamente en `catalogo.js`. No cambies atributos de las prendas ni otros archivos.

Al ejecutarte:

1. Lee todos los IDs de `CAMI_CATALOGO` antes de corregir cualquiera. Conserva un conjunto reservado con todos los IDs originales, incluidos los que aparecen después de un duplicado. Compara de forma consistente para detectar también colisiones entre un ID numérico y su equivalente en texto.
2. Detecta IDs vacíos, inválidos o repetidos. Conserva la primera aparición de un ID repetido y corrige cada aparición posterior.
3. Para cada corrección, genera un candidato siguiendo el formato de IDs ya usado por el catálogo. Comprueba el candidato contra el conjunto reservado completo; si ya existe, genera otro y vuelve a comprobarlo. Al aceptarlo, agrégalo inmediatamente al conjunto antes de procesar otro duplicado. Nunca elijas un candidato usando solo los IDs previos al registro duplicado o un máximo parcial.
4. Revisa que los IDs de las listas de sección y de `CAMI_DESTACADAS` existan, no estén duplicados indebidamente ni aparezcan en ambas secciones. Verifica también los valores de `CAMI_IDS_ANTERIORES`.
5. Actualiza solo las referencias cuya relación con la ficha corregida sea inequívoca. Si no puede determinarse a qué ficha apunta una referencia duplicada, no adivines: informa el conflicto concreto.
6. Vuelve a recorrer el catálogo y sus referencias para confirmar que no queden IDs inválidos o duplicados. Informa cuántos productos revisaste y qué IDs corregiste.
