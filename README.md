# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## Arquitectura (breve)

- **Auth store** (`app/stores/auth.ts`): controla sesión falsa (email + `isAuthenticated`) y persiste estado.

- **Books store** (`app/stores/books.ts`): filtros, resultados, paginación, loading/error y lógica de sincronización con query params.

- **Routing + guards**: middleware global (`app/middleware/auth.global.ts`) para proteger `/dashboard`.

- **Componentes**: `FiltersPanel`, `BookCard`, `PaginationControls`.

## Decisiones relevantes

- Filtros implementados: **autor**, **año**, **idioma (preferencia)** y **ordenación**.

- Sincronización URL: `/dashboard?title=...&author=...&year=...&lang=...&sort=...&page=...&limit=...`

- Se usa el parámetro `fields` de Open Library para pedir solo los campos necesarios (mejor performance).