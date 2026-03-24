# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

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

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── find-it/            # FIND IT – AI-Based Misplaced Item Finder (React + Vite)
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```

## Application: FIND IT

**Purpose:** AI-Based Misplaced Item Finder app

**Features:**
- Splash screen with animated logo and tagline
- Auth: Login, Signup, Guest mode (cookie-based sessions)
- Home page with navigation grid
- Simulated AI scanning (camera viewfinder, detection overlay, confidence score)
- Find My Item with preset items (Phone, Keys, Wallet, Earbuds, Watch) + custom item
- Search Result page with save to history
- Scan History with view/delete/clear all
- Community Lost & Found (pre-populated demo listings, report lost/found)
- Settings (dark mode, notifications, sound, language)
- Help/Tutorial with contact support
- Profile page with stats and edit form

**Color Palette:**
- Primary: #2E7D32 (dark green)
- Secondary: #A5D6A7 (light green)
- Accent: #FFC107 (amber)
- Background: #F1F8E9
- Text: #212121

## DB Schema (lib/db/src/schema/)

- `users` — id, name, email, passwordHash, phone, createdAt
- `sessions` — id, userId, token, createdAt, expiresAt
- `scan_history` — id, userId, itemName, status, confidenceScore, imageData, notes, scannedAt
- `community_listings` — id, userId, userName, type, itemName, description, location, date, imageUrl, contactEmail, contactPhone, isDemo, createdAt

## API Routes (artifacts/api-server/src/routes/)

- `GET /api/healthz`
- `POST /api/auth/login`
- `POST /api/auth/signup`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET /api/history`
- `POST /api/history`
- `DELETE /api/history/:id`
- `DELETE /api/history/clear`
- `GET /api/community/listings`
- `POST /api/community/listings`
- `GET /api/community/listings/:id`
- `GET /api/profile`
- `PUT /api/profile`

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Packages

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server with pino logging, cookie-based auth, and all FIND IT routes.

### `artifacts/find-it` (`@workspace/find-it`)

React + Vite frontend with all pages, mobile-phone-frame UI, framer-motion animations, and react-hook-form forms.

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL.

- `pnpm --filter @workspace/db run push` — apply schema changes in development
