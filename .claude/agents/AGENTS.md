This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there becomes a navigable route, `_layout.tsx` files define navigators.
- Route files are screens: they contain the screen code directly. Import reusable components from `src/components/<domain>/` when needed. No re-export indirection.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Architecture

All code is organized by domain across shared directories — there is no `src/features/` folder.

```
src/
├── app/           # routes (screens) — route files contain screen code directly
├── components/    # reusable components by domain
│   ├── auth/
│   ├── dashboard/
│   ├── costs/
│   ├── groups/
│   ├── contacts/
│   └── ui/        # base primitives (buttons, inputs, etc.)
├── hooks/         # global hooks and TanStack Query hooks (use-<domain>.ts)
├── stores/        # Zustand stores — one file per domain, -store suffix
├── services/      # API layer — one file per domain
├── types/         # global shared types (src/types/index.ts)
├── constants/     # global constants
├── lib/           # external library wrappers
└── mock/          # mock data for development
```

Extract a component to `src/components/<domain>/` when it is shared across screens or complex enough to live outside the route file.

### State management

Use the right tool for each kind of state:

- **TanStack Query** — server data (fetching, caching, mutations). Hooks live in `src/hooks/` with a `use-<domain>` prefix (`use-costs.ts`, `use-groups.ts`), or inline in the route file when used in a single place only.
- **Zustand** — global client state (user session, global UI state). Stores live in `src/stores/`, one file per domain with a `-store` suffix.
- **useState / useReducer** — local UI state that doesn't need to be shared.

Never fetch API data directly inside a component. Always go through a TanStack Query hook.

### Services layer

`src/services/` contains all API calls, one file per domain (`costs.ts`, `groups.ts`, etc.). `client.ts` holds the base HTTP instance and interceptors. Screens consume services only through TanStack Query hooks — never import services directly in components or screens.

## TypeScript

- Prefer `type` over `interface`. Use `interface` only when explicit `extends` is needed.
- All files and folders use `kebab-case`. Exported component names use `PascalCase`.

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise.
Docs: https://docs.expo.dev/eas/index.md

## Auth

The app uses **SecureStore + Bearer token** (`expo-secure-store`). The backend supports both cookies (web) and Bearer header (mobile).

- After login, store `access_token` and `refresh_token` via `expo-secure-store`. Never keep tokens in Zustand or component state.
- Every authenticated request must send `Authorization: Bearer <access_token>` — this is handled centrally in `services/client.ts`.
- On 401: read `refresh_token` from SecureStore, call `POST /auth/refresh` with `{ refresh_token }` in the body, save the new tokens, then retry the original request.
- On 401 after retry fails: clear SecureStore and Zustand, redirect to `(auth)/sign-in`.
- Logout: send `{ refresh_token }` in the body to `POST /auth/logout`, then clear SecureStore and Zustand.
- The Zustand `auth-store` holds only `user: UserResponse | null` — never tokens.

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries. Docs: https://docs.expo.dev/versions/latest/index.md
