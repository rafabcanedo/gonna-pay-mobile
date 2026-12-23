# Plan — gonna-pay-mobile

## Theme System

Fonte de verdade: `src/constants/theme.ts` — objeto `Colors` com chaves `light` e `dark`.

Tokens disponíveis: `text`, `background`, `backgroundElement`, `backgroundSelected`, `textSecondary`, `primary`, `primaryHover`, `secondary`.

Hook: `useTheme()` em `src/hooks/use-theme.ts` → retorna `{ colors, scheme }`. Componentes nunca acessam `Colors` diretamente.

Preferência persistida via Zustand (`src/stores/theme-store.ts`) + `AsyncStorage`. Opções: `system` | `light` | `dark`. Default: `system`. Toggle disponível na tela `/configs`.

---

## Navigation (Expo Router)

```
src/app/
├── _layout.tsx                    # Root: ThemeProvider + QueryClientProvider + auth guard
├── (auth)/
│   ├── _layout.tsx                # Stack navigator
│   ├── sign-in.tsx                # → features/auth/sign-in-screen.tsx
│   ├── sign-up.tsx                # → features/auth/sign-up-screen.tsx
│   ├── verify-email.tsx           # → features/auth/verify-email-screen.tsx
│   ├── forgot-password.tsx        # → features/auth/forgot-password-screen.tsx
│   └── reset-password.tsx         # → features/auth/reset-password-screen.tsx
└── (tabs)/
    ├── _layout.tsx                # NativeTabs (expo-router/native-tabs): dashboard, costs, groups, contacts
    ├── index.tsx                  # → features/dashboard/dashboard-screen.tsx
    ├── costs.tsx                  # → features/costs/costs-screen.tsx
    ├── groups.tsx                 # → features/groups/groups-screen.tsx
    └── contacts.tsx               # → features/contacts/contacts-screen.tsx
```

Tab bar usa `NativeTabs` de `expo-router/native-tabs` — tab bar nativa (UITabBarController no iOS, BottomNavigationView no Android). Cores via `useTheme()`: `tintColor`, `iconColor`, `backgroundColor`. Ícones via `NativeTabs.Trigger.Icon` com lucide-react-native.

Auth guard en `_layout.tsx` raíz: si no hay sesión → redirige a `(auth)/sign-in`.

---

## Architecture

Route files em `src/app/` contêm o código da screen diretamente. Componentes reutilizáveis ficam em `src/components/<domain>/`. Não existe `src/features/`.

```
src/
├── app/           # rotas (screens)
├── components/    # componentes por domínio
│   ├── auth/
│   ├── dashboard/
│   ├── costs/
│   ├── groups/
│   ├── contacts/
│   └── ui/
├── hooks/         # hooks globais e TanStack Query hooks
├── stores/        # Zustand stores
├── services/      # camada HTTP (um arquivo por domínio)
├── types/         # tipos globais (src/types/index.ts)
├── constants/     # constantes globais
├── lib/           # wrappers de libs externas
└── mock/          # dados mock para desenvolvimento
```

Props de componente seguem o padrão `<ComponentName>Props` e ficam em `src/types/index.ts` quando compartilhadas, ou no próprio arquivo quando locais ao componente.

---

## TypeScript Types

```typescript
// src/types/index.ts

// --- Enums ---
type ContactCategory = 'Family' | 'Friend' | 'Work'
type TransactionCategory = 'Dinner' | 'Lunch' | 'Entertainment' | 'Travel' | 'Others'
type CostPeriod = 'month' | '7days'
type CostType = 'solo' | 'group'

// --- User ---
type UserResponse = {
  id: string
  name: string
  email: string
  phone: string
}

// --- Contacts ---
type ContactResponse = {
  id: string
  name: string
  email: string
  phone: string
  category: ContactCategory
  createdAt: string
}

type ContactFrequencyResponse = {
  contactId: string
  contactName: string
  sharedCosts: number
}

type ContactStatsResponse = {
  byCategory: Record<ContactCategory, number>
}

type ContactsListResponse = {
  data: ContactResponse[]
  page: number
  limit: number
  total: number
  totalPages: number
  stats: ContactStatsResponse
}

// --- Groups ---
type MemberResponse = {
  id: string
  name: string
  email: string
}

type GroupResponse = {
  id: string
  name: string
  category: TransactionCategory
  createdAt: string
  updatedAt: string
}

type GroupDetailResponse = GroupResponse & {
  members: MemberResponse[]
}

type PaginatedGroupResponse = {
  data: GroupResponse[]
  page: number
  limit: number
  total: number
  totalPages: number
}

// --- Costs ---
type SplitResponse = {
  id: string
  contactId: string
  contactName: string
  value: number
  percentage: number
}

type CostResponse = {
  id: string
  costName: string
  totalValue: number
  ownerPercentage: number
  ownerValue: number
  category: TransactionCategory
  groupId: string
  groupName: string
  splitCount: number
  createdAt: string
}

type CostDetailResponse = CostResponse & {
  updatedAt: string
  splits: SplitResponse[]
}

type CostCategoryBreakdown = {
  category: TransactionCategory
  total: number
  percentage: number
}

type CostStatsResponse = {
  thisMonth: number
  inSplits: number
  solo: number
  byCategory: CostCategoryBreakdown[]
}

type CostsListResponse = {
  data: CostResponse[]
  page: number
  limit: number
  total: number
  totalPages: number
  stats: CostStatsResponse
}

// --- Request types ---
type CreateUserRequest = {
  name: string
  email: string
  password: string
  phone: string
}

type LoginRequest = {
  email: string
  password: string
}

type UpdateProfileRequest = {
  name?: string
  email?: string
  phone?: string
}

type CreateContactRequest = {
  name: string
  email: string
  phone: string
  category: ContactCategory
}

type UpdateContactRequest = Partial<CreateContactRequest>

type CreateGroupRequest = {
  name: string
  category: TransactionCategory
  memberIds?: string[]
}

type UpdateGroupRequest = {
  name?: string
  category?: TransactionCategory
}

type CreateCostRequest = {
  costName: string
  totalValue: number
  category: TransactionCategory
  groupId?: string
  ownerPercentage?: number
}

type UpdateCostRequest = {
  costName?: string
  totalValue?: number
  category?: TransactionCategory
  ownerPercentage?: number
  groupId?: string | null
}

// --- Query filter types ---
type CostFilters = {
  page?: number
  limit?: number
  category?: TransactionCategory
  period?: CostPeriod
  type?: CostType
  minValue?: number
  maxValue?: number
  groupId?: string
}

type ContactFilters = {
  page?: number
  limit?: number
  category?: ContactCategory
  search?: string
}

type GroupFilters = {
  page?: number
  limit?: number
  category?: TransactionCategory
  search?: string
}
```

---

## Services Layer

```
src/services/
├── client.ts       # base HTTP instance + interceptor Bearer (SecureStore) + retry em 401
├── auth.ts         # login, logout, refresh, getProfile, updateProfile, deleteProfile,
│                   # createUser, verifyEmail, forgotPassword, resetPassword
├── contacts.ts     # getAll(filters), getById, create, update, delete, getFrequency
├── groups.ts       # getAll(filters), getById, create, update, delete,
│                   # addMember(groupId, contactId), removeMember(groupId, contactId)
└── costs.ts        # getAll(filters), getById, create, update, delete
```

Ningún componente o screen importa servicios directamente — siempre a través de TanStack Query hooks en `features/<name>/hooks/`.

---

## State Management

**Zustand** — `src/stores/auth-store.ts`
```typescript
type AuthStore = {
  user: UserResponse | null
  isAuthenticated: boolean
  setUser: (user: UserResponse) => void
  clearUser: () => void
}
```

**TanStack Query** — config global en `src/lib/query-client.ts`
```typescript
{
  staleTime: 60_000,
  refetchOnWindowFocus: false,
}
```

Invalidation pattern: cada mutation invalida la query del mismo dominio.
```typescript
// ejemplo
onSuccess: () => {
  queryClient.invalidateQueries({ queryKey: ['contacts'] })
}
```

---

## Auth

Mecanismo definido: **SecureStore + Bearer token** (`expo-secure-store`).

O backend foi adaptado para servir tanto o cliente web (cookies) quanto o mobile (Bearer):
- `POST /auth/login` → retorna `access_token` e `refresh_token` no body (além de setar cookies para web)
- `POST /auth/refresh` → aceita `{ refresh_token }` no body (mobile) ou cookie (web); retorna novos tokens no body
- `POST /auth/logout` → aceita `{ refresh_token }` no body (mobile) ou cookie (web)
- Middleware do backend → aceita `Authorization: Bearer <token>` primeiro, cookie como fallback

**Fluxo no mobile:**
1. Login → salva `access_token` e `refresh_token` no `expo-secure-store`; `user` vai pro Zustand
2. Cada request → `Authorization: Bearer <access_token>` via interceptor no `client.ts`
3. Interceptor de 401 → chama `POST /auth/refresh` com `{ refresh_token }` → salva novos tokens → retry do request original
4. Logout → envia `{ refresh_token }` para `POST /auth/logout`, limpa SecureStore e Zustand

**`auth-store.ts`** guarda apenas `user: UserResponse | null` — tokens ficam exclusivamente no SecureStore, nunca em memória JS.

**`services/client.ts`** — estrutura do interceptor:
```typescript
// lê access_token do SecureStore antes de cada request
// em 401: lê refresh_token, chama /auth/refresh, salva novos tokens, retry
// em 401 após retry falhar: limpa store, redireciona para (auth)/sign-in
```
