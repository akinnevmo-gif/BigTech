# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Current App

- **Social HK** (`artifacts/social-hk`) is the main React/Vite web app at `/`.
- Brand: SAS Tech Inc, Liberia, 2026.
- Public pages include home, live streams, legal TV directory, entertainment, tutorials, services, contact, a free-play Aviator-style demo, and an admin route.
- Admin access is designed for `sokpahakinsaye@gmail.com` through Clerk-based sign-up/sign-in.
- The Aviator feature is entertainment-only using demo credits. It must not be converted into real-money betting, deposits, withdrawals, or manipulated gambling.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/social-hk run dev` — run Social HK locally
- `pnpm --filter @workspace/social-hk run build` — build Social HK for static hosting

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
