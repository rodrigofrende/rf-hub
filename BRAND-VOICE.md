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
| Hero (kicker, H1, lede, cta, tip) | ⏳ pendiente |
| Terminal (descripciones por universo) | ⏳ pendiente |
| Ahora mismo (estados, stats, tags, quién está atrás) | ⏳ pendiente |
| Footer (nota, labels) | ⏳ pendiente |
| Palette (placeholder, empty, hints) | ⏳ pendiente |
| Traducción EN final | ⏳ bloqueada hasta cerrar ES |

## Decisiones tomadas

- 2026-07-13 — `taller` → `estudio` y `constelación` → `multiverso` (EN: `studio` / `multiverse`).
  Los conceptos quedan, los términos viejos no se usan más en copy ni metadatos.
- 2026-07-13 — Se elimina la sección "Mismo taller" (manifiesto + marquee). Los tags de stack
  pasan a chips por universo en "Ahora mismo" (tech + dominio, campo `tags` en `UniverseContent`).
  Los tags de RF-fit son placeholder hasta confirmar su stack real.
