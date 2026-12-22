# gonna-pay-mobile

Text

## Directory structure

```
src/
├── app/                          # Routes and layouts only (Expo Router) — thin files
│   ├── _layout.tsx               # Root layout
│   ├── (auth)/
│   │   ├── _layout.tsx
│   │   ├── sign-in.tsx           # → features/auth/sign-in-screen.tsx
│   │   ├── sign-up.tsx
│   │   ├── forgot-password.tsx
│   │   ├── verify-email.tsx
│   │   └── reset-password.tsx
│   └── (tabs)/
│       ├── _layout.tsx
│       ├── index.tsx             # → features/dashboard/dashboard-screen.tsx
│       ├── costs.tsx             # → features/costs/costs-screen.tsx
│       ├── groups.tsx
│       ├── contacts.tsx
│       └── payments.tsx
│
├── features/                     # Feature colocation
│   ├── auth/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── types.ts
│   │   └── sign-in-screen.tsx
│   ├── dashboard/
│   ├── costs/
│   ├── groups/
│   ├── contacts/
│   ├── payments/
│   └── profile/
│
├── components/                   # Global reusable UI components
│   └── ui/                       # Base primitives (buttons, inputs, etc.)
│
├── stores/                       # Zustand stores — client state only
│   ├── auth-store.ts             # user session
│   └── ui-store.ts               # global UI state (modals, loaders)
│
├── services/                     # API layer — one file per domain
│   ├── client.ts                 # base HTTP instance + interceptors
│   ├── auth.ts
│   ├── contacts.ts
│   ├── costs.ts
│   ├── groups.ts
│   └── users.ts
│
├── hooks/                        # Global reusable hooks
├── lib/                          # External library wrappers
├── types/                        # Global shared types
├── constants/
└── global.css
```

## Architecture

### Golden rule: `app/` is routes only

Every file inside `src/app/` becomes a navigable route. Route files must only import and render the screen component from the corresponding feature. All logic, components, and hooks live in `src/features/`.

### Feature colocation

Each feature owns everything that belongs to it:

```
features/costs/
├── components/
│   └── cost-card.tsx
├── hooks/
│   └── use-costs.ts        # TanStack Query for server data
├── types.ts
└── costs-screen.tsx
```

- **Single file** (`cost-card.tsx`): simple component with no satellites
- **Own folder** (`cost-card/`): only when the component grows and needs subcomponents, tests, or its own types

### State management

| State | Tool | Where |
|-------|------|-------|
| Server data (API) | TanStack Query | `features/<name>/hooks/` |
| Global client state | Zustand | `src/stores/` |
| Auth tokens | expo-secure-store | lidos/escritos só em `services/client.ts` e `services/auth.ts` |
| Local UI state | `useState` / `useReducer` | inside the component |

### Services layer

`src/services/` holds all backend calls, one file per domain. Features never call the API directly — they use TanStack Query hooks that internally consume the services.

## Naming conventions

- **Files and folders**: always `kebab-case` (`sign-in-screen.tsx`, `use-costs.ts`)
- **Components**: `PascalCase` for the exported component name
- **Types**: `type` by default; `interface` only when explicit `extends` is needed
- **Zustand stores**: `-store` suffix (`auth-store.ts`)
- **TanStack Query hooks**: `use-` prefix + domain (`use-costs.ts`, `use-groups.ts`)

## Testing

Focus on unit tests for critical logic: split calculations and Zustand stores. Component/screen tests come after the initial screen development phase.
