# gonna-pay-mobile

Text

## Directory structure

```
src/
├── app/                          # Routes and layouts (Expo Router)
│   ├── _layout.tsx               # Root layout
│   ├── (auth)/
│   │   ├── _layout.tsx
│   │   ├── sign-in.tsx
│   │   ├── sign-up.tsx
│   │   ├── forgot-password.tsx
│   │   ├── verify-email.tsx
│   │   └── reset-password.tsx
│   └── (tabs)/
│       ├── _layout.tsx
│       ├── index.tsx             # Dashboard
│       ├── costs.tsx
│       ├── groups.tsx
│       └── contacts.tsx
│
├── components/                   # Reusable components organized by domain
│   ├── auth/
│   ├── dashboard/
│   ├── costs/
│   ├── groups/
│   ├── contacts/
│   └── ui/                       # Base primitives (buttons, inputs, etc.)
│
├── stores/                       # Zustand stores — client state only
│   └── auth-store.ts             # user session
│
├── services/                     # API layer — one file per domain
│   ├── client.ts                 # base HTTP instance + interceptors
│   ├── auth.ts
│   ├── contacts.ts
│   ├── costs.ts
│   └── groups.ts
│
├── hooks/                        # Global reusable hooks
├── lib/                          # External library wrappers
├── types/                        # Global shared types
├── constants/
├── mock/                         # Mock data for development (not connected to API)
└── global.css
```

## Architecture

### Routes

Route files in `src/app/` are the screens. They contain the screen code directly and import reusable components from `src/components/<domain>/` when needed. No re-export indirection.

### Components

`src/components/` holds reusable components organized by domain. Extract a component here when it's shared across screens or complex enough to live outside the route file.

- **Single file** (`cost-card.tsx`): simple component
- **Own folder** (`cost-card/`): when the component needs subcomponents or its own types

### State management

| State | Tool | Where |
|-------|------|-------|
| Server data (API) | TanStack Query | `hooks/` inside the route file or `src/hooks/` |
| Global client state | Zustand | `src/stores/` |
| Auth tokens | expo-secure-store | only in `services/client.ts` and `services/auth.ts` |
| Local UI state | `useState` / `useReducer` | inside the component |

### Services layer

`src/services/` holds all backend calls, one file per domain. Screens never call the API directly — they use TanStack Query hooks that internally consume the services.

## Naming conventions

- **Files and folders**: always `kebab-case` (`sign-in.tsx`, `use-costs.ts`)
- **Components**: `PascalCase` for the exported component name
- **Types**: `type` by default; `interface` only when explicit `extends` is needed
- **Zustand stores**: `-store` suffix (`auth-store.ts`)
- **TanStack Query hooks**: `use-` prefix + domain (`use-costs.ts`, `use-groups.ts`)

## Testing

Focus on unit tests for critical logic: split calculations and Zustand stores. Component/screen tests come after the initial screen development phase.
