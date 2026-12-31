# Changelog

## 0.1.0-alpha.13

- Added clean named subpath exports: `./dataHealthCheck`, `./ownershipAttribution`, and `./speciesMemo`.

## 0.1.0-alpha.12

- Rewrote `dataHealthCheck/*` internal imports (`models`, `animalConflicts`, `pedigreeCalculator`) to `@askkim/pedigree-host/domain/*` so downstream bundlers deduplicate against the host's single domain chunks.

## 0.1.0-alpha.9

- Decoupled `dataHealthCheck/repair.ts` from plugin-owned normalizers (`journal`, `judgeNotebook`, `mileageTaxLog`) via optional `HealthRepairNormalizers` parameter so `@askkim/pedigree-host` is self-contained.

## 0.1.0-alpha.8

- Added `dataHealthCheck` (non-destructive workspace database health analyzer and auto-repair engine, 6 files under `src/host/src/domain/`).

## 0.1.0-alpha.4 (2026-12-29)

- Bundle `src/domain/printPageBox.ts` and `src/domain/speciesMemo.ts` for Stage 2 plugin cutovers.

## 0.1.0-alpha.3 (2026-12-29)

- Include missing `src/domain/customSpeciesFields.ts` referenced by `models/herdRecords.ts` and `models/settingsAndSpecies.ts`.

## 0.1.0-alpha.2 (2026-12-29)

- Added clean subpath exports (`./domain/*`, `./components/*`, `./utils/*`).
- Rewrote all `@engine/*` imports in `src/host/` to `@askkim/offline-pwa-engine/engine/*` (8 file(s)).

## 0.1.0-alpha.1 (2026-12-29)

- Initial Alpha V1 release extracting the 9 shared host contracts (61 transitive source files) from `AskKim/A3-5`.
- Added thin, non-hardcoded GitHub Actions workflows reusing `AskKim/offline-pwa-engine`.
