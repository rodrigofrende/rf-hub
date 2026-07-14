# RF — Voz de marca

Guía de wording para todos los universos RF. Se construye en sesiones de wording
(Claude propone → Rodrigo ajusta → se aplica a `rf-hub/src/content/es.ts` → recién ahí se traduce a `en.ts`).

## Principios

1. **Rioplatense sin disfraz.** Voseo, humor seco, cero corporativismo. Si una frase la diría
   un manual de marketing, se reescribe. Hits que definen el tono: "sin ponerse solemne",
   "otras yerbas", "perder sin sentir que fue al pedo".
2. **Honestidad de estudio.** Los estados son reales: lo que está en producción se dice, lo que
   es prototipo también. Nada de "coming soon" inflado — mejor "juntando coraje".
3. **Metáfora estable: estudio + universos.** RF es el estudio; cada proyecto es un universo con
   su clima, y el conjunto es el multiverso RF. El terminal es la puerta. No mezclar con otras
   metáforas (viaje, jardín, etc.).
4. **EN con la misma personalidad, no literal.** La versión inglesa traduce la intención y el
   humor, no las palabras. Modismos intraducibles se reemplazan por equivalentes con la misma
   temperatura.

## Estado de las sesiones de wording

| Sección | Estado |
|---|---|
| Hero (kicker, H1, lede, cta, tip) | 📝 propuesta aplicada — a cierre de Rodrigo |
| Terminal (descripciones por universo) | 📝 propuesta aplicada — a cierre de Rodrigo |
| Ahora mismo (estados, stats, tags, quién está atrás) | 📝 propuesta aplicada — a cierre de Rodrigo |
| También sale del estudio (proyectos GitHub) | 📝 propuesta aplicada — a cierre de Rodrigo |
| Footer (nota, labels) | 📝 propuesta aplicada — a cierre de Rodrigo |
| Palette (placeholder, empty, hints) | 📝 propuesta aplicada — a cierre de Rodrigo |
| Traducción EN final | ⏳ bloqueada hasta cerrar ES |

## Decisiones tomadas

- 2026-07-13 — `taller` → `estudio` y `constelación` → `multiverso` (EN: `studio` / `multiverse`).
  Los conceptos quedan, los términos viejos no se usan más en copy ni metadatos.
- 2026-07-13 — Se elimina la sección "Mismo taller" (manifiesto + marquee). Los tags de stack
  pasan a chips por universo en "Ahora mismo" (tech + dominio, campo `tags` en `UniverseContent`).
  Los tags de RF-fit son placeholder hasta confirmar su stack real.
- 2026-07-13 — Los proyectos con deploy real viven en su propia sección **"También sale del
  estudio"** después de "Ahora mismo": RF-fit (producto insignia) + Furia FC + RF Lottery +
  RF3D Shop. RF-fit aparece también como universo en "Ahora mismo" porque cuentan cosas
  distintas: el universo dice qué está pasando; la card muestra el producto con su versión.
  Cada card muestra una captura real del sitio deployado (assets estáticos JPEG 1024x512 en
  `public/previews/`, se re-capturan a mano cuando el sitio cambia), versión visible que espeja
  el `package.json` del repo en formato semver completo (sin releases inventadas) y etapa del
  proyecto con la escala **en desarrollo → alfa → beta → release** en el LiveBadge.
- 2026-07-14 — RF-fit está en **beta** (v0.1.5): el universo y la card de proyecto muestran la
  misma etapa, siempre sincronizados.
- 2026-07-14 — RF-music se redefine: es un repo para subir pistas de audio propias, no un alter
  ego musical. La idea está en whitepaper y no se avanzó: se muestra "próximamente" (EN: "coming
  soon") con status `paused`.
