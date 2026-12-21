# TanStack Source (CI & Vault)

- **TypeScript CI**: workflows live in `.source/workflows/*.ts` with `ci/gate` required on `main`. Validate changes with `src ci plan` and reproduce failed jobs locally with `src ci run --repro <run>/<job> --docker`.
- **Production deploy**: merging into `main` triggers `.source/workflows/deploy.ts` (`deploy/deploy`, serialized, protected, using the Cloudflare OAuth connection of the `production` environment for Worker `tmauc-lab`).
- **Encrypted Vault**: pull local env files with `src vault pull` and update them with `src vault put` (never commit `.env*` or `.dev.vars`).
- **Scope**: keep `src` usage scoped to this repository without modifying global agent configs.
