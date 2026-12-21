# Plan — gonna-pay-mobile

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
    ├── _layout.tsx                # Tab bar: dashboard, costs, groups, contacts
    ├── index.tsx                  # → features/dashboard/dashboard-screen.tsx
    ├── costs.tsx                  # → features/costs/costs-screen.tsx
    ├── groups.tsx                 # → features/groups/groups-screen.tsx
    └── contacts.tsx               # → features/contacts/contacts-screen.tsx
```

Auth guard en `_layout.tsx` raíz: si no hay sesión → redirige a `(auth)/sign-in`.

---

## Feature Colocation

```
src/features/
├── auth/
│   ├── components/
│   ├── hooks/
│   │   └── use-auth-mutations.ts
│   ├── types.ts
│   ├── sign-in-screen.tsx
│   ├── sign-up-screen.tsx
│   ├── verify-email-screen.tsx
│   ├── forgot-password-screen.tsx
│   └── reset-password-screen.tsx
├── dashboard/
│   ├── hooks/
│   │   └── use-dashboard-query.ts
│   └── dashboard-screen.tsx
├── contacts/
│   ├── components/
│   ├── hooks/
│   │   ├── use-contacts-query.ts
│   │   └── use-contact-mutations.ts
│   ├── types.ts
│   └── contacts-screen.tsx
├── groups/
│   ├── components/
│   ├── hooks/
│   │   ├── use-groups-query.ts
│   │   └── use-group-mutations.ts
│   ├── types.ts
│   └── groups-screen.tsx
└── costs/
    ├── components/
    ├── hooks/
    │   ├── use-costs-query.ts
    │   └── use-cost-mutations.ts
    ├── types.ts
    └── costs-screen.tsx
```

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
├── client.ts       # base HTTP instance + interceptor de auth [PENDING]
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

## Auth [PENDING]

Decisión pendiente: **cookies HTTP-only** vs **Authorization header + SecureStore**.

Afecta:
- `services/client.ts` → cómo se envían los tokens en cada request
- `auth-store.ts` → si guarda el token o solo el user
- Interceptor de refresh → cómo se reintenta el request fallido
- `POST /auth/refresh` → cómo se envía el refresh token

Opciones a debatir:
- **A) Cookies** (como el backend web): usar `react-native-cookies` + `credentials: 'include'`
- **B) SecureStore** (nativo mobile): guardar access + refresh token en `expo-secure-store`, enviar en `Authorization: Bearer <token>` header, interceptar 401 para refresh
