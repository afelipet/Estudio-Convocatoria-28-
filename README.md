# Estudio Convocatoria 28 · Simulador de preguntas

Sitio estático para GitHub Pages con dos simuladores de preparación, de uso **no oficial**, construidos a partir de normas públicas (Constitución Política, Decretos Ley 262/263/264/265 de 2000, Código Civil, Código Penal, Código General del Proceso, CPACA, Código Sustantivo del Trabajo y normas de familia, entre otras). No reproducen preguntas reales de ningún examen.

## Páginas

| Archivo | Qué es |
|---|---|
| `index.html` | **Simulador Mérito 2026.** Banco por categorías y tandas que cubre la Convocatoria 28 (Rama Judicial) y el concurso de la PGN 2026, con filtro por convocatoria, puntaje y repaso de falladas. |
| `banco-civil.html` | **Banco por niveles de dificultad.** Práctica enfocada en la Convocatoria 28 (Juez Civil Municipal), organizada por tema y por nivel (Fácil / Medio / Difícil / Mixto), con diagnóstico por área y por dificultad. |
| `data.js` | Banco de preguntas que alimenta `banco-civil.html`. |
| `README.md` | Esta guía. |

Ambas páginas guardan el progreso en el navegador con `localStorage`, así que se conserva entre visitas en el mismo dispositivo.

## Publicación en GitHub Pages (una sola vez)

1. En **Settings → Pages**, elige *Deploy from a branch* → rama `main` → carpeta `/ (root)` → **Save**.
2. En un par de minutos el sitio queda en `https://afelipet.github.io/Estudio-Convocatoria-28-/`.
   - Página principal (simulador): esa misma URL.
   - Banco por niveles: `.../banco-civil.html`.

## Actualizar las preguntas

- **`index.html` (simulador)** es autocontenido: las preguntas viven dentro del propio archivo, en el arreglo `CATEGORIES`.
- **`banco-civil.html`** lee las preguntas de `data.js`; ese es el archivo que se edita para ese banco.

La clave `a` es el índice de la respuesta correcta (0=A, 1=B, 2=C, 3=D). En `data.js` cada pregunta lleva además el nivel de dificultad `d` (1=Fácil, 2=Medio, 3=Difícil) y el área `c`.
