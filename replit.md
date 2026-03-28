# Workspace

## Overview

pnpm workspace monorepo using TypeScript — проект InfoFi Labz (клонирован из https://github.com/alex-labz/Labz3.git).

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
- **Frontend**: React + Vite + Tailwind CSS + shadcn/ui
- **Routing**: wouter

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express API server (port 8080)
│   └── infofi-labz/        # React+Vite frontend (port 22122)
├── lib/
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```

## API Routes

- `GET /api/healthz` — health check
- `POST /api/auth/register` — registration
- `POST /api/auth/login` — login
- `GET/POST /api/kols` — KOL influencers
- `GET/POST /api/campaigns` — campaigns
- `GET/POST /api/cases` — case studies
- `GET/POST /api/applications` — applications
- `GET/POST /api/sections` — sections
- `GET/POST /api/tags` — tags
- `GET/POST /api/users` — users
- `GET/POST /api/posts` — admin feed posts
- `POST /api/upload` — file upload

## Database Schema

Tables: kols, campaigns, cases, applications, sections, tags, users, posts

## Running

- Frontend: `PORT=22122 BASE_PATH=/ pnpm --filter @workspace/infofi-labz run dev`
- API: `pnpm --filter @workspace/api-server run dev`
- DB push: `pnpm --filter @workspace/db run push`
