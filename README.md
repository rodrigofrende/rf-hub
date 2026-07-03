# RF Brand Universes

Workspace local para prototipar la constelacion RF antes de separar cada universo en su repo propio.

## Proyectos

- `rf-hub`: mapa principal de universos RF.
- `rf-dev`: portfolio con `Story mode` y `Recruiter mode`.
- `rf-music`: persona artistica, links simples y catalogo liviano.
- `rf-games`: arcade curado con fichas de juegos y salida externa.

RF-fit queda enlazado como producto existente: https://rf-fit.netlify.app/

## Stack

- pnpm
- React 19
- Vite
- lucide-react

## Comandos

```bash
pnpm install
pnpm run build
pnpm dev:hub
pnpm dev:dev
pnpm dev:music
pnpm dev:games
```

## Repos sugeridos

Cuando GitHub CLI este disponible y autenticado:

```bash
gh repo create rf-hub --private --source rf-hub --remote origin --push
gh repo create rf-dev --private --source rf-dev --remote origin --push
gh repo create rf-music --private --source rf-music --remote origin --push
gh repo create rf-games --private --source rf-games --remote origin --push
```

Si preferis publicos desde el inicio, cambiar `--private` por `--public`.
