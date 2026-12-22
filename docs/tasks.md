# Tasks — gonna-pay-mobile

## Foundation

- [ ] 1. Crear estructura de carpetas: `src/features/`, `src/stores/`, `src/services/`, `src/types/`, `src/lib/`
- [ ] 2. `src/types/index.ts` — todos los tipos TypeScript derivados del backend (ver plan.md)
- [ ] 3. `src/lib/query-client.ts` — configuración de TanStack QueryClient (staleTime, refetchOnWindowFocus)
- [ ] 4. `src/stores/auth-store.ts` — Zustand store con `user`, `isAuthenticated`, `setUser`, `clearUser`
- [ ] 5. `src/services/client.ts` — base HTTP com interceptor Bearer (lê `access_token` do SecureStore), retry em 401 via `POST /auth/refresh` com `{ refresh_token }` no body
- [ ] 6. `src/services/auth.ts` — login, logout, refresh, getProfile, updateProfile, deleteProfile, createUser, verifyEmail, forgotPassword, resetPassword
- [ ] 7. `src/services/contacts.ts` — getAll, getById, create, update, delete, getFrequency
- [ ] 8. `src/services/groups.ts` — getAll, getById, create, update, delete, addMember, removeMember
- [ ] 9. `src/services/costs.ts` — getAll, getById, create, update, delete
- [ ] 10. `src/app/_layout.tsx` — root layout con QueryClientProvider, ThemeProvider y auth guard

## Feature: Auth

- [ ] 11. `src/app/(auth)/_layout.tsx` — stack navigator para las rutas de auth
- [ ] 12. `sign-in-screen` — form email+password → `POST /auth/login` → guarda user en store → navega a `(tabs)/`
- [ ] 13. `sign-up-screen` — form name+email+phone+password → `POST /user` → navega a verify-email
- [ ] 14. `verify-email-screen` — lee token de URL param → `POST /auth/verify-email` → navega a sign-in
- [ ] 15. `forgot-password-screen` — form email → `POST /auth/forgot-password` → muestra confirmación
- [ ] 16. `reset-password-screen` — lee token de URL → form nueva password → `POST /auth/reset-password` → navega a sign-in

## Feature: Contacts

- [ ] 17. `use-contacts-query.ts` — `GET /contacts` con filtros (page, limit, category, search)
- [ ] 18. `use-contact-mutations.ts` — create, update, delete con invalidación de query
- [ ] 19. `contacts-screen` — lista paginada con filtros category+search + botón crear
- [ ] 20. create-contact form — name+email+phone+category → `POST /contact`
- [ ] 21. edit-contact form — campos pre-llenados → `PATCH /contact/:id`
- [ ] 22. delete contact — confirmación → `DELETE /contact/:id`
- [ ] 23. contacts-frequency — `GET /contacts/frequency` → lista ordenada por sharedCosts

## Feature: Groups

- [ ] 24. `use-groups-query.ts` — `GET /groups` con filtros + `GET /group/:id`
- [ ] 25. `use-group-mutations.ts` — create, update, delete, addMember, removeMember con invalidación
- [ ] 26. `groups-screen` — lista paginada con filtros category+search + botón crear
- [ ] 27. `group-detail-screen` — info del grupo + lista de miembros + botones add/remove
- [ ] 28. create-group form — name+category+memberIds opcionales → `POST /group`
- [ ] 29. edit-group form — name+category → `PATCH /group/:id`
- [ ] 30. add member — selección de contactos → `POST /group/:id/member/:contactId`
- [ ] 31. remove member — confirmación → `DELETE /group/:id/member/:contactId`
- [ ] 32. delete group — confirmación → `DELETE /group/:id`

## Feature: Costs

- [ ] 33. `use-costs-query.ts` — `GET /costs` con filtros + `GET /cost/:id`
- [ ] 34. `use-cost-mutations.ts` — create, update, delete con invalidación
- [ ] 35. `costs-screen` — lista paginada + stats strip (thisMonth, inSplits, solo) + botón crear
- [ ] 36. cost-filters — drawer/modal con category, period, type, minValue, maxValue, groupId
- [ ] 37. `cost-detail-screen` — info del costo + lista de splits con valor y porcentaje por persona
- [ ] 38. create-cost form — costName+totalValue+category+groupId?+ownerPercentage? → `POST /cost`
- [ ] 39. edit-cost form — campos pre-llenados → `PATCH /cost/:id`
- [ ] 40. delete cost — confirmación → `DELETE /cost/:id`

## Feature: Dashboard

- [ ] 41. `use-dashboard-query.ts` — `GET /costs?page=1&limit=1`, extrae campo `stats`
- [ ] 42. `dashboard-screen` — cards con thisMonth, inSplits, solo + breakdown por categoría (byCategory)
