# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

French auto-entrepreneur (micro-entrepreneur) tax calculator. Single-page React app that computes social charges, income tax, VAT thresholds, and net revenue based on 2026 French tax brackets. All UI text is in French.

## Commands

- **Dev server:** `npm run dev`
- **Build:** `npm run build` (runs `tsc && vite build`)
- **Preview production build:** `npm run preview`
- **Type check only:** `npx tsc --noEmit`

No test framework or linter is configured.

## Architecture

**Stack:** React 19 + TypeScript + Vite 8 + Tailwind CSS v4 + shadcn/ui components

**Path alias:** `@/*` maps to `./src/*` (configured in both tsconfig.json and vite.config.ts)

### Core layers

1. **Tax constants** (`src/lib/tax-constants.ts`) — All tax rates, brackets, thresholds, and activity type definitions. Four activity types: `vente`, `services_bic`, `services_bnc`, `liberal_cipav`. This is the single source of truth for fiscal parameters.

2. **Tax calculator** (`src/lib/tax-calculator.ts`) — Pure function `calculateTaxes(TaxInput): TaxResult`. Computes social contributions (with ACRE variant), CFP, income tax via progressive brackets or versement libératoire, VAT status, and recoverable VAT on purchases. No side effects.

3. **Form state hook** (`src/hooks/useTaxCalculator.ts`) — `useTaxCalculator()` manages form state and memoizes `calculateTaxes` results. Provides CRUD operations for purchase items. All string-to-number parsing happens here.

4. **UI components** (`src/components/`) — `TaxForm` (inputs), `TaxResults` (output breakdown), `PurchaseSection` (purchase line items), `InfoSection` (reference info tab). All state is lifted to App via the hook.

5. **Formatters** (`src/lib/formatters.ts`) — French locale (fr-FR) currency/percent/number formatting via `Intl.NumberFormat`.

### Key design decisions

- Calculation logic is fully separated from React (pure functions in `src/lib/`), making it testable independently.
- The UI is a two-column layout: form on the left, live results on the right, with a secondary "Informations utiles" tab.
- UI primitives are in `src/components/ui/` (shadcn/ui pattern with CVA + tailwind-merge).

## Tax Domain Notes

- **Activity types** each have distinct rates for: social contributions, ACRE-reduced contributions, versement libératoire, CFP (formation professionnelle), and forfait abatement.
- **ACRE** halves social contribution rates for eligible new entrepreneurs.
- **Versement libératoire** is a flat-rate income tax option (alternative to progressive brackets). Both paths are computed.
- **Income tax** uses the quotient familial system (revenue divided by `nbParts`, tax multiplied back).
- **VAT** threshold determines if the entrepreneur is subject to TVA; if so, TVA on purchases becomes recoverable.
