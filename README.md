# RF Brand Universes

Monorepo pnpm de la constelacion RF: un design system local (`@rf/brand`) + 4 apps Vite/React 19,
antes de separar cada universo en su repo propio.

## Arquitectura

```
packages/
  rf-brand/     # @rf/brand — design system: tokens, estilos base, hooks y componentes (TS estricto)
rf-hub/         # mapa principal de universos (TSX, rediseño terminal/dev-core)
rf-dev/         # portfolio con Story mode y Recruiter mode
rf-music/       # persona artistica, links simples y catalogo liviano
rf-games/       # arcade curado con fichas de juegos
```

RF-fit queda enlazado como producto existente: https://rf-fit.netlify.app/

## Brand: RF Void

- Tokens CSS con prefijo `--rf-` en `packages/rf-brand/src/tokens/tokens.css` (fuente de verdad)
  y espejo tipado en `tokens.ts`.
- Paleta dark violeta (`#0b0812` / violetas `#a78bfa`–`#7c3aed` / magenta `#e879f9`), un acento por
  universo (fit teal, dev violeta, music rosa, games cian) activable con `data-tone`.
- Tipografia self-hosted via `@fontsource-variable`: Space Grotesk (display), Inter (cuerpo),
  JetBrains Mono (terminal/kickers). Cero CDNs.
- Componentes Storybook-ready (exports nombrados, props con JSDoc, CSS co-locado):
  Button, Badge, Kicker, SectionHeading, GlowCard, TerminalWindow, TypeText, GridBackdrop,
  Reveal, TopBar, Footer.

Las apps consumen el paquete asi:

```ts
import "@rf/brand/tokens.css";
import "@rf/brand/base.css";
import { TopBar, Footer, GlowCard } from "@rf/brand";
```

## Stack

- pnpm workspaces
- React 19 + Vite 7
- TypeScript estricto (`tsconfig.base.json` compartido)
- motion, lucide-react
- ESLint flat config (typescript-eslint + react-hooks + jsx-a11y) + Prettier

## Comandos

```bash
pnpm install
pnpm typecheck     # tsc en rf-brand y rf-hub
pnpm lint          # eslint en todo el workspace
pnpm run build     # build de las 4 apps
pnpm dev:hub       # 127.0.0.1:5173
pnpm dev:dev       # 127.0.0.1:5174
pnpm dev:music     # 127.0.0.1:5175
pnpm dev:games     # 127.0.0.1:5176
```

## Seguridad

- Links externos con `rel="noopener noreferrer"` (los componentes de `@rf/brand` lo agregan solos).
- Assets y fuentes 100% self-hosted, sin requests a terceros.
- `vercel.json` por app con CSP, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`
  y `Permissions-Policy`.

## Roadmap

- Repo Storybook separado consumiendo `@rf/brand` (los componentes ya siguen sus convenciones;
  solo falta agregar `*.stories.tsx` y el build del paquete con tsup).
- Rediseño profundo de los 3 satelites sobre los tokens RF.
- CI: lint + typecheck + audit.
