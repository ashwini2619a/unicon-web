# unicon — Personal Website & Public Profile Hub

Personal website for **Ashwini Kumar** (**unicon**), anchored by the `@unicon26k` YouTube channel and a modular public profiles hub ready for LinkedIn and additional social accounts.

## Quick Start

```bash
npm install
npm run dev
```

## Verification Commands

```bash
npm run typecheck
npm test
npm run build
```

## Adding LinkedIn & Remaining Public Profiles

1. **In code (`src/data/profile.ts`)**: Update the `url` and `handle` fields inside `defaultProfile.profiles` (or add `featuredVideoUrls` under `defaultProfile.youtube`).
2. **In browser (`Link Studio`)**: Click **Links** in the top navigation bar (or **Add Link** on any pending card) to preview URLs live via `localStorage` and copy the generated JSON config.
