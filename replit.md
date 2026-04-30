# Workspace

## Overview

Personal portfolio website for **Aweem Ashar Bhatti** — Senior Backend Engineer & Data Science professional based in Lahore, Pakistan. Single-page React + Vite site designed to onboard clients and showcase services. Built to deploy as a static site (Vercel-ready).

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite, TailwindCSS, shadcn/ui, Framer Motion, lucide-react, wouter
- **API framework** (scaffold only, unused by portfolio): Express 5
- **Database** (scaffold only): PostgreSQL + Drizzle ORM

## Artifacts

- `artifacts/portfolio` — Main portfolio site (React + Vite, static, served at `/`)
- `artifacts/api-server` — Optional shared API server scaffold (not used by the portfolio)
- `artifacts/mockup-sandbox` — Local design canvas (not deployed)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/portfolio run dev` — run portfolio locally
- `pnpm --filter @workspace/portfolio run build` — build portfolio for production

## Deployment

The portfolio builds to a static bundle and can be deployed to Vercel, Netlify, or any static host. No backend is required.

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
