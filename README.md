# Diplomado Convocatoria No. 28 · Banco diario de preguntas

Sitio estático para GitHub Pages que convierte cada sesión del **Diplomado Convocatoria No. 28 (ICDP)** en una tanda de preguntas con la metodología de la guía de pruebas de la PGN (Tipos I, II y III), con panel de avance, diagnóstico por áreas y puntos a mejorar.

Programa del diplomado: https://icdp.org.co/diplomado-convocatoria-no-28/

## Estructura

| Archivo | Función |
|---|---|
| `index.html` | Toda la aplicación (panel, quiz, actas). No necesitas tocarlo. |
| `data.js` | Banco de preguntas. **Es el único archivo que editas cada día.** |
| `README.md` | Esta guía. |

## Publicación en GitHub Pages (una sola vez)

1. Crea un repositorio (por ejemplo `diplomado-convocatoria-28`).
2. Sube `index.html`, `data.js` y `README.md` a la raíz.
3. En **Settings → Pages**, selecciona *Deploy from a branch* → rama `main` → carpeta `/ (root)`.
4. El sitio quedará en `https://TU-USUARIO.github.io/diplomado-convocatoria-28/`.

El progreso (tandas resueltas, aciertos por área) se guarda en el navegador con `localStorage`, así que se conserva entre visitas en el mismo dispositivo.

## Flujo diario

1. Al terminar la clase, lleva a Claude el material del docente del día (PDF, apuntes, diapositivas o tu resumen).
2. Pídele la tanda con un mensaje como este:

   > Aquí está el material del Día N del diplomado (docente: ___, tema: ___).
   > Genera la tanda de ~15 preguntas **en el formato `data.js` del sitio del
   > diplomado** (objeto con id, numero, fecha, titulo, docente, resumen y
   > preguntas Tipo I, II y III de la metodología PGN, con justificación y
   > fundamento), con dificultad de concurso.

3. Copia el objeto que te devuelva y pégalo **dentro del arreglo `dias`** en `data.js`, al inicio (el día más reciente queda de primero). No olvides la coma que separa los objetos.
4. `git add data.js && git commit -m "Día N" && git push`. GitHub Pages se actualiza en un par de minutos.

## Formato de las preguntas

La clave `a` es el índice de la respuesta correcta (0=A, 1=B, 2=C, 3=D).

```js
// Tipo I — única respuesta
{t:1, c:"Área", q:"Enunciado…", o:["A","B","C","D"], a:2, e:"Justificación…", b:"Fundamento…"}

// Tipo II — combinadas (clave fija: A=1,2,3 · B=1,3 · C=2,4 · D=solo 4)
{t:2, c:"Área", q:"Enunciado…", s:["afirmación 1","afirmación 2","afirmación 3","afirmación 4"], a:1, e:"…", b:"…"}

// Tipo III — Afirmación PORQUE Razón
{t:3, c:"Área", af:"Afirmación…", rz:"Razón…", a:0, e:"…", b:"…"}
```

En `data.js` hay una tanda de ejemplo funcionando y una plantilla comentada lista para copiar.
