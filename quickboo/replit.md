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

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Feature Modules

### Core Business
- **Customers / Vendors** — CRUD with address blocks, tax-exempt flag
- **Products** — SKU, unit (22 UNIT_OPTIONS from `lib/units.ts`), cost/sale price, inventory tracking
- **Quotes / Invoices** — Full PDF print, line items with SKU+unit+description, auto-tax from shipping state
- **Purchase Orders / Bills** — Vendor-side purchasing flow
- **Shipments** — Shipment tracking

### Accounting Module (`/accounting`)
8-tab page at `artifacts/dashboard/src/pages/Accounting.tsx`:
- **Overview** — Revenue, Net Profit, AR, AP, Bank Balance, Monthly P&L table
- **General Ledger** — All transactions (invoices, bills, expenses, payments) chronologically
- **Receivables (AR Aging)** — Invoice aging buckets (Current / 1-30 / 31-60 / 61-90 / 90+)
- **Payables (AP Aging)** — Bill aging buckets
- **Cash Flow** — Monthly cash in/out bar chart and table
- **Expenses** — Full CRUD expense tracking with 15 categories, payment methods
- **Banking** — Bank account management (checking/savings/credit/cash); balance cards
- **Reports** — Customer Revenue, Product Profitability, P&L Summary

### New API Routes (inline Zod, no api-spec codegen needed)
- `GET/POST/PATCH/DELETE /api/expenses`
- `GET/POST/PATCH/DELETE /api/bank-accounts`
- `GET /api/accounting/general-ledger`
- `GET /api/accounting/ar-aging`
- `GET /api/accounting/ap-aging`
- `GET /api/accounting/pnl`
- `GET /api/accounting/customer-revenue`
- `GET /api/accounting/product-profit`

### DB Tables Added
- `expenses` — date, description, category, amount, vendorId, paymentMethod, bankAccountId, reference
- `bank_accounts` — name, accountType, bankName, accountNumber, routingNumber, openingBalance, currentBalance

### Shared Libs
- `artifacts/dashboard/src/lib/units.ts` — 22 UNIT_OPTIONS (industrial units)
- `artifacts/dashboard/src/lib/usStates.ts` — STATE_TAX_RATES for all 50 states
- `artifacts/dashboard/src/lib/expenseCategories.ts` — 15 EXPENSE_CATEGORIES
