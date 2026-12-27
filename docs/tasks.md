# Tasks — gonna-pay-mobile

## Foundation

- [ ] 1. Crear estructura de carpetas: `src/stores/`, `src/services/`, `src/types/`, `src/lib/`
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

- [ ] 11. `src/app/(auth)/_layout.tsx` — stack navigator para as rotas de auth
- [ ] 12. `src/app/(auth)/sign-in.tsx` — form email+password → `POST /auth/login` → guarda user no store → navega a `(tabs)/`
- [ ] 13. `src/app/(auth)/sign-up.tsx` — form name+email+phone+password → `POST /user` → navega a verify-email
- [ ] 14. `src/app/(auth)/verify-email.tsx` — lê token de URL param → `POST /auth/verify-email` → navega a sign-in
- [ ] 15. `src/app/(auth)/forgot-password.tsx` — form email → `POST /auth/forgot-password` → mostra confirmação
- [ ] 16. `src/app/(auth)/reset-password.tsx` — lê token de URL → form nova password → `POST /auth/reset-password` → navega a sign-in

## Feature: Contacts

- [ ] 17. `src/hooks/use-contacts.ts` — queries: `GET /contacts` com filtros (page, limit, category, search); `GET /contacts/frequency`
- [ ] 18. `src/hooks/use-contacts.ts` — mutations: create, update, delete com invalidação da query contacts
- [ ] 19. `src/app/(tabs)/contacts.tsx` — lista paginada com filtros category+search + botão criar
- [ ] 20. `src/components/contacts/create-contact-form.tsx` — name+email+phone+category → `POST /contact`
- [ ] 21. `src/components/contacts/edit-contact-form.tsx` — campos pré-preenchidos → `PATCH /contact/:id`
- [ ] 22. delete contact — confirmação → `DELETE /contact/:id`
- [ ] 23. `src/components/contacts/contacts-frequency.tsx` — `GET /contacts/frequency` → lista ordenada por sharedCosts

## Feature: Groups

- [ ] 24. `src/hooks/use-groups.ts` — queries: `GET /groups` com filtros + `GET /group/:id`
- [ ] 25. `src/hooks/use-groups.ts` — mutations: create, update, delete, addMember, removeMember com invalidação
- [ ] 26. `src/app/(tabs)/groups.tsx` — lista paginada com filtros category+search + botão criar
- [ ] 27. `src/components/groups/group-detail.tsx` — info do grupo + lista de membros + botões add/remove
- [ ] 28. `src/components/groups/create-group-form.tsx` — name+category+memberIds opcionais → `POST /group`
- [ ] 29. `src/components/groups/edit-group-form.tsx` — name+category → `PATCH /group/:id`
- [ ] 30. add member — seleção de contatos → `POST /group/:id/member/:contactId`
- [ ] 31. remove member — confirmação → `DELETE /group/:id/member/:contactId`
- [ ] 32. delete group — confirmação → `DELETE /group/:id`

## Feature: Costs

- [ ] 33. `src/hooks/use-costs.ts` — queries: `GET /costs` com filtros + `GET /cost/:id`
- [ ] 34. `src/hooks/use-costs.ts` — mutations: create, update, delete com invalidação
- [ ] 35. `src/app/(tabs)/costs.tsx` — lista paginada + stats strip (thisMonth, inSplits, solo) + botão criar
- [ ] 36. `src/components/costs/cost-filters.tsx` — drawer/modal com category, period, type, minValue, maxValue, groupId
- [ ] 37. `src/components/costs/cost-detail.tsx` — info do custo + lista de splits com valor e porcentagem por pessoa
- [ ] 38. `src/components/costs/create-cost-form.tsx` — costName+totalValue+category+groupId?+ownerPercentage? → `POST /cost`
- [ ] 39. `src/components/costs/edit-cost-form.tsx` — campos pré-preenchidos → `PATCH /cost/:id`
- [ ] 40. delete cost — confirmação → `DELETE /cost/:id`

## Feature: Dashboard

- [ ] 41. `src/hooks/use-dashboard.ts` — `GET /costs?page=1&limit=1`, extrai campo `stats`
- [ ] 42. `src/app/(tabs)/index.tsx` — cards com thisMonth, inSplits, solo + breakdown por categoria (byCategory)
