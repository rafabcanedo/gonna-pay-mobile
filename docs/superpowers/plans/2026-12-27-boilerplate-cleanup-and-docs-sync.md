# Boilerplate Cleanup & Docs Sync Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remover todos os arquivos boilerplate do template Expo que nunca foram adotados e atualizar AGENTS.md, docs/plan.md e docs/tasks.md para refletir a arquitetura real (sem `src/features/`).

**Architecture:** Duas fases em sequência — limpeza de arquivos primeiro, atualização de docs depois. Cada fase fecha com um commit dedicado. Ao final, apagar a pasta `docs/superpowers/` usada neste planejamento.

**Tech Stack:** Expo Router, React Native, TypeScript, git

---

## Arquivos modificados

| Ação | Arquivo |
|------|---------|
| Deletar | `src/components/animated-icon.tsx` |
| Deletar | `src/components/animated-icon.web.tsx` |
| Deletar | `src/components/animated-icon.module.css` |
| Deletar | `src/components/app-tabs.tsx` |
| Deletar | `src/components/app-tabs.web.tsx` |
| Deletar | `src/components/external-link.tsx` |
| Deletar | `src/components/hint-row.tsx` |
| Deletar | `src/components/themed-text.tsx` |
| Deletar | `src/components/themed-view.tsx` |
| Deletar | `src/components/web-badge.tsx` |
| Deletar | `src/components/ui/collapsible.tsx` |
| Deletar | `assets/images/expo-logo.png` |
| Deletar | `assets/images/logo-glow.png` |
| Deletar | `assets/images/expo-badge.png` |
| Deletar | `assets/images/expo-badge-white.png` |
| Deletar | `assets/images/react-logo.png` |
| Deletar | `assets/images/react-logo@2x.png` |
| Deletar | `assets/images/react-logo@3x.png` |
| Deletar | `assets/images/tutorial-web.png` |
| Deletar | `assets/images/tabIcons/` (pasta inteira) |
| Modificar | `.claude/agents/AGENTS.md` |
| Modificar | `docs/plan.md` |
| Modificar | `docs/tasks.md` |
| Deletar | `docs/superpowers/` (pasta inteira) |

---

## Task 1: Deletar arquivos boilerplate de componentes

**Files:**
- Delete: `src/components/animated-icon.tsx`, `.web.tsx`, `.module.css`
- Delete: `src/components/app-tabs.tsx`, `.web.tsx`
- Delete: `src/components/external-link.tsx`
- Delete: `src/components/hint-row.tsx`
- Delete: `src/components/themed-text.tsx`
- Delete: `src/components/themed-view.tsx`
- Delete: `src/components/web-badge.tsx`
- Delete: `src/components/ui/collapsible.tsx`

- [ ] **Step 1: Verificar que nenhum arquivo real importa os boilerplates**

```bash
grep -r "animated-icon\|app-tabs\|external-link\|hint-row\|themed-text\|ThemedText\|themed-view\|ThemedView\|web-badge\|collapsible" \
  src/app src/components/dashboard src/components/ui/category-badge.tsx \
  src/components/ui/screen-header.tsx src/hooks src/stores src/services \
  --include="*.tsx" --include="*.ts"
```

Expected: nenhuma linha de output. Se houver output, investigar antes de prosseguir.

- [ ] **Step 2: Deletar os arquivos**

```bash
rm src/components/animated-icon.tsx \
   src/components/animated-icon.web.tsx \
   src/components/animated-icon.module.css \
   src/components/app-tabs.tsx \
   src/components/app-tabs.web.tsx \
   src/components/external-link.tsx \
   src/components/hint-row.tsx \
   src/components/themed-text.tsx \
   src/components/themed-view.tsx \
   src/components/web-badge.tsx \
   src/components/ui/collapsible.tsx
```

- [ ] **Step 3: Deletar assets boilerplate**

```bash
rm assets/images/expo-logo.png \
   assets/images/logo-glow.png \
   assets/images/expo-badge.png \
   assets/images/expo-badge-white.png \
   assets/images/react-logo.png \
   "assets/images/react-logo@2x.png" \
   "assets/images/react-logo@3x.png" \
   assets/images/tutorial-web.png
rm -rf assets/images/tabIcons/
```

- [ ] **Step 4: Verificar que o typecheck passa**

```bash
npx tsc --noEmit
```

Expected: sem erros.

- [ ] **Step 5: Verificar que o lint passa**

```bash
npx expo lint
```

Expected: sem erros relacionados aos arquivos deletados.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "chore: remove expo template boilerplate"
```

---

## Task 2: Atualizar AGENTS.md

**Files:**
- Modify: `.claude/agents/AGENTS.md`

- [ ] **Step 1: Substituir a seção Navigation & Routing**

Localizar e substituir o bloco inteiro da seção `## Navigation & Routing` (linhas 26–31) por:

```markdown
## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there becomes a navigable route, `_layout.tsx` files define navigators.
- Route files are screens: they contain the screen code directly. Import reusable components from `src/components/<domain>/` when needed. No re-export indirection.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md
```

- [ ] **Step 2: Substituir a seção Architecture**

Localizar e substituir o bloco inteiro da seção `## Architecture` (da linha 33 até antes de `## TypeScript`) por:

```markdown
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
```

---

## Task 3: Atualizar docs/plan.md

**Files:**
- Modify: `docs/plan.md`

- [ ] **Step 1: Corrigir seção Navigation — remover arrows para features/**

Localizar o bloco do tree de navegação e substituir:

```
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

Por:

```
│   ├── sign-in.tsx
│   ├── sign-up.tsx
│   ├── verify-email.tsx
│   ├── forgot-password.tsx
│   └── reset-password.tsx
└── (tabs)/
    ├── _layout.tsx                # NativeTabs (expo-router/native-tabs): dashboard, costs, groups, contacts
    ├── index.tsx                  # dashboard
    ├── costs.tsx
    ├── groups.tsx
    └── contacts.tsx
```

- [ ] **Step 2: Corrigir referência a features/ na seção Services Layer**

Localizar e substituir a linha:

```
Ningún componente o screen importa servicios directamente — siempre a través de TanStack Query hooks en `features/<name>/hooks/`.
```

Por:

```
Nenhum componente ou screen importa serviços diretamente — sempre através de TanStack Query hooks em `src/hooks/`.
```

---

## Task 4: Atualizar docs/tasks.md

**Files:**
- Modify: `docs/tasks.md`

- [ ] **Step 1: Atualizar tasks da Feature Auth (11–16)**

Substituir o bloco `## Feature: Auth` por:

```markdown
## Feature: Auth

- [ ] 11. `src/app/(auth)/_layout.tsx` — stack navigator para as rotas de auth
- [ ] 12. `src/app/(auth)/sign-in.tsx` — form email+password → `POST /auth/login` → guarda user no store → navega a `(tabs)/`
- [ ] 13. `src/app/(auth)/sign-up.tsx` — form name+email+phone+password → `POST /user` → navega a verify-email
- [ ] 14. `src/app/(auth)/verify-email.tsx` — lê token de URL param → `POST /auth/verify-email` → navega a sign-in
- [ ] 15. `src/app/(auth)/forgot-password.tsx` — form email → `POST /auth/forgot-password` → mostra confirmação
- [ ] 16. `src/app/(auth)/reset-password.tsx` — lê token de URL → form nova password → `POST /auth/reset-password` → navega a sign-in
```

- [ ] **Step 2: Atualizar tasks da Feature Contacts (17–23)**

Substituir o bloco `## Feature: Contacts` por:

```markdown
## Feature: Contacts

- [ ] 17. `src/hooks/use-contacts.ts` — queries: `GET /contacts` com filtros (page, limit, category, search); `GET /contacts/frequency`
- [ ] 18. `src/hooks/use-contacts.ts` — mutations: create, update, delete com invalidação da query contacts
- [ ] 19. `src/app/(tabs)/contacts.tsx` — lista paginada com filtros category+search + botão criar
- [ ] 20. `src/components/contacts/create-contact-form.tsx` — name+email+phone+category → `POST /contact`
- [ ] 21. `src/components/contacts/edit-contact-form.tsx` — campos pré-preenchidos → `PATCH /contact/:id`
- [ ] 22. delete contact — confirmação → `DELETE /contact/:id`
- [ ] 23. `src/components/contacts/contacts-frequency.tsx` — `GET /contacts/frequency` → lista ordenada por sharedCosts
```

- [ ] **Step 3: Atualizar tasks da Feature Groups (24–32)**

Substituir o bloco `## Feature: Groups` por:

```markdown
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
```

- [ ] **Step 4: Atualizar tasks da Feature Costs (33–40)**

Substituir o bloco `## Feature: Costs` por:

```markdown
## Feature: Costs

- [ ] 33. `src/hooks/use-costs.ts` — queries: `GET /costs` com filtros + `GET /cost/:id`
- [ ] 34. `src/hooks/use-costs.ts` — mutations: create, update, delete com invalidação
- [ ] 35. `src/app/(tabs)/costs.tsx` — lista paginada + stats strip (thisMonth, inSplits, solo) + botão criar
- [ ] 36. `src/components/costs/cost-filters.tsx` — drawer/modal com category, period, type, minValue, maxValue, groupId
- [ ] 37. `src/components/costs/cost-detail.tsx` — info do custo + lista de splits com valor e porcentagem por pessoa
- [ ] 38. `src/components/costs/create-cost-form.tsx` — costName+totalValue+category+groupId?+ownerPercentage? → `POST /cost`
- [ ] 39. `src/components/costs/edit-cost-form.tsx` — campos pré-preenchidos → `PATCH /cost/:id`
- [ ] 40. delete cost — confirmação → `DELETE /cost/:id`
```

- [ ] **Step 5: Atualizar tasks da Feature Dashboard (41–42)**

Substituir o bloco `## Feature: Dashboard` por:

```markdown
## Feature: Dashboard

- [ ] 41. `src/hooks/use-dashboard.ts` — `GET /costs?page=1&limit=1`, extrai campo `stats`
- [ ] 42. `src/app/(tabs)/index.tsx` — cards com thisMonth, inSplits, solo + breakdown por categoria (byCategory)
```

---

## Task 5: Commitar mudanças de docs e deletar superpowers/

**Files:**
- Commit: `.claude/agents/AGENTS.md`, `docs/plan.md`, `docs/tasks.md`
- Delete: `docs/superpowers/`

- [ ] **Step 1: Commitar as mudanças de docs**

```bash
git add .claude/agents/AGENTS.md docs/plan.md docs/tasks.md
git commit -m "docs: align docs with current architecture"
```

- [ ] **Step 2: Deletar pasta docs/superpowers/**

```bash
rm -rf docs/superpowers/
```

- [ ] **Step 3: Commitar a deleção**

```bash
git add -A
git commit -m "chore: remove superpowers planning docs"
```
