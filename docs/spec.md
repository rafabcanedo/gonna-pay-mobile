# Spec — gonna-pay-mobile

## Feature: Auth

### User Stories
- Como usuario, quiero hacer login con email y contraseña para acceder a la app
- Como usuario, quiero registrarme con nombre, email, teléfono y contraseña
- Como usuario, quiero verificar mi email antes de poder usar la app
- Como usuario, quiero recuperar mi contraseña si la olvidé
- Como usuario, quiero ver y editar mi perfil (nombre, email, teléfono)
- Como usuario, quiero eliminar mi cuenta

### Behavior
- Sign up → el backend envía email de verificación; el usuario no puede hacer login hasta verificar
- Verify email → token llega por email como query param; se envía al backend via `POST /auth/verify-email`
- Forgot password → email → link con token; `POST /auth/reset-password` con token + nueva password
- Login → si exitoso, `access_token` e `refresh_token` são salvos no `expo-secure-store`; `user` vai pro Zustand; navega a `(tabs)/`
- Logout → envia `refresh_token` no body para `POST /auth/logout` (backend invalida), limpa SecureStore e Zustand, navega a `(auth)/`

### Inputs / Outputs

```
POST /user (sign up)
  body: { name: string, email: string, password: string (min 6), phone: string }
  201: UserResponse { id, name, email, phone }
  400: validation errors

POST /auth/login
  body: { email: string, password: string }
  200: { message, user: UserResponse, access_token: string, refresh_token: string }
  401: credenciales inválidas

POST /auth/verify-email
  body: { token: string }
  200: success

POST /auth/forgot-password
  body: { email: string }
  200: success (siempre, aunque email no exista)

POST /auth/reset-password
  body: { token: string, password: string (min 6) }
  200: success

GET /auth/profile
  200: UserResponse { id, name, email, phone }

PUT /auth/profile
  body: { name?, email?, phone? }
  200: updated UserResponse

DELETE /auth/profile
  200: account deleted

POST /auth/refresh
  body: { refresh_token: string }
  200: { message, access_token: string, refresh_token: string }
  401: refresh token inválido ou expirado

POST /auth/logout
  body: { refresh_token: string }
  200: { message }
```

### Edge Cases
- Login con email no verificado → error específico del backend
- Token de verificación o reset expirado → 400/401
- Email inexistente en forgot-password → backend responde 200 de igual forma (seguridad)
- Password min 6 chars → validar en cliente antes de enviar

---

## Feature: Contacts

### User Stories
- Como usuario, quiero ver mi lista de contactos para saber con quién divido gastos
- Como usuario, quiero crear un contacto con nombre, email, teléfono y categoría
- Como usuario, quiero editar un contacto existente
- Como usuario, quiero eliminar un contacto
- Como usuario, quiero ver mis contactos más frecuentes (con quiénes comparto más costos)

### Behavior
- Contactos son del usuario autenticado (OwnerID)
- Delete es soft delete — desaparece del listado pero su historial en costos se preserva
- Frecuencia ordena por `sharedCosts` descendente
- Listado tiene paginación (page, limit) y filtros (category, search)
- Stats del listado incluyen conteo por categoría

### Inputs / Outputs

```
GET /contacts
  query: page?(default 1), limit?(default 20), category?(Family|Friend|Work), search?
  200: ContactsListResponse {
    data: ContactResponse[],
    page, limit, total, totalPages,
    stats: { byCategory: { Family: n, Friend: n, Work: n } }
  }

GET /contacts/frequency
  200: ContactFrequencyResponse[] { contactId, contactName, sharedCosts }

POST /contact
  body: { name: string, email: string, phone: string, category: Family|Friend|Work }
  201: ContactResponse { id, name, email, phone, category, createdAt }

GET /contact/:id
  200: ContactResponse

PATCH /contact/:id
  body: { name?, email?, phone?, category? }
  200: ContactResponse

DELETE /contact/:id
  200: success
```

### Edge Cases
- Eliminar contacto que es miembro de un grupo activo → soft delete, historial preservado
- Buscar con search vacío → retorna todos
- Categoría inválida → 400

---

## Feature: Groups

### User Stories
- Como usuario, quiero crear un grupo con nombre y categoría para organizar gastos con personas
- Como usuario, quiero agregar y remover miembros de un grupo
- Como usuario, quiero ver los detalles de un grupo con su lista de miembros
- Como usuario, quiero editar el nombre o categoría de un grupo
- Como usuario, quiero eliminar un grupo

### Behavior
- Al crear un grupo se pueden pasar `memberIds[]` opcionales (IDs de contactos del usuario)
- El grupo tiene un owner (el usuario que lo creó)
- Listado tiene paginación y filtros (category, search)

### Inputs / Outputs

```
GET /groups
  query: page?(default 1), limit?(default 20, max 100), category?, search?
  200: PaginatedGroupResponse { data: GroupResponse[], page, limit, total, totalPages }

POST /group
  body: { name: string, category: Dinner|Lunch|Entertainment|Travel|Others, memberIds?: string[] }
  201: GroupDetailResponse { id, name, category, createdAt, updatedAt, members: MemberResponse[] }

GET /group/:id
  200: GroupDetailResponse

PATCH /group/:id
  body: { name?, category? }
  200: GroupDetailResponse

DELETE /group/:id
  200: success

POST /group/:id/member/:contactId
  200: success

DELETE /group/:id/member/:contactId
  200: success
```

### Edge Cases
- Crear grupo con memberIds que no son contactos del usuario → backend valida
- Intentar agregar miembro ya existente → backend maneja
- Eliminar grupo con costos asociados → costos quedan (groupId queda null en cost)
- Grupo sin miembros al crear costo → ownerPercentage=100 automáticamente (trato como solo)

---

## Feature: Costs

### User Stories
- Como usuario, quiero registrar un gasto y ver cuánto me toca pagar
- Como usuario, quiero dividir un gasto en un grupo y ver el split de cada miembro
- Como usuario, quiero definir qué porcentaje del gasto asumo yo
- Como usuario, quiero filtrar mis costos por categoría, período, tipo y valor
- Como usuario, quiero ver las estadísticas de mis gastos del mes
- Como usuario, quiero editar o eliminar un costo
- Como usuario, quiero ver el detalle de un costo con todos los splits

### Behavior
- Sin `groupId` → solo cost, `ownerPercentage=100`, sin splits
- Con `groupId` + `ownerPercentage` omitido → división igualitaria: `totalValue / (N miembros + 1)` para cada persona
- Con `groupId` + `ownerPercentage` → owner paga `totalValue * ownerPercentage / 100`; el resto se divide entre N miembros
- `ownerValue = totalValue * ownerPercentage / 100` (calculado en backend)
- Splits se calculan y guardan en el backend; no recalcular en el cliente
- Stats (`thisMonth`, `inSplits`, `solo`, `byCategory`) siempre se devuelven en `GET /costs`

### Inputs / Outputs

```
GET /costs
  query: page?(1), limit?(20, max 100), category?, period?(month|7days),
         type?(solo|group), minValue?, maxValue?, groupId?
  200: CostsListResponse {
    data: CostResponse[],
    page, limit, total, totalPages,
    stats: { thisMonth, inSplits, solo, byCategory: [{ category, total, percentage }] }
  }

POST /cost
  body: { costName: string, totalValue: float (>0), category: string, groupId?: string, ownerPercentage?: float }
  201: CostDetailResponse {
    id, costName, totalValue, ownerPercentage, ownerValue,
    category, groupId, groupName, splitCount, createdAt, updatedAt,
    splits: [{ id, contactId, contactName, value, percentage }]
  }

GET /cost/:id
  200: CostDetailResponse

PATCH /cost/:id
  body: { costName?, totalValue?, category?, ownerPercentage?, groupId? }
  200: CostDetailResponse (recalcula splits)

DELETE /cost/:id
  200: success
```

### Edge Cases
- `ownerPercentage` = 0 o = 100 → backend rechaza (debe ser exclusivo: 0 < x < 100)
- `totalValue` ≤ 0 → 400
- `groupId` con grupo sin miembros → trata como solo (ownerPercentage=100)
- Editar costo cambiando `groupId` → recalcula splits con nuevos miembros

---

## Feature: Dashboard

### User Stories
- Como usuario, quiero ver un resumen de mis gastos del mes al abrir la app
- Como usuario, quiero ver cuánto gasté en splits vs solo
- Como usuario, quiero ver el desglose por categoría

### Behavior
- Los datos vienen de `GET /costs` — las stats se devuelven siempre, independiente de los filtros de paginación
- No hay endpoint dedicado; los datos se derivan del campo `stats` de la respuesta de costos

### Inputs / Outputs

```
GET /costs?page=1&limit=1
  → usar solo el campo stats del response
  stats: { thisMonth, inSplits, solo, byCategory[] }
```

### Edge Cases
- Usuario sin costos → stats en 0, `byCategory` vacío
- `thisMonth` incluye todos los costos del mes calendario actual
