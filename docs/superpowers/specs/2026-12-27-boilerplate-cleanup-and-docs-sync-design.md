# Design — Boilerplate Cleanup & Docs Sync

## Objetivo

Remover arquivos do template Expo que nunca foram adotados pelo projeto e atualizar os docs para refletir a arquitetura real (sem `src/features/`).

## Abordagem

Opção A — tudo de uma vez, dois commits organizados: um de limpeza, um de docs.

---

## Seção 1: Limpeza de arquivos boilerplate

### Arquivos `.tsx` / `.ts` / `.css` a deletar

```
src/components/animated-icon.tsx
src/components/animated-icon.web.tsx
src/components/animated-icon.module.css
src/components/app-tabs.tsx
src/components/app-tabs.web.tsx
src/components/external-link.tsx
src/components/hint-row.tsx
src/components/themed-text.tsx
src/components/themed-view.tsx
src/components/web-badge.tsx
src/components/ui/collapsible.tsx
```

### Assets a deletar

```
assets/images/expo-logo.png
assets/images/logo-glow.png
assets/images/expo-badge.png
assets/images/expo-badge-white.png
assets/images/react-logo.png
assets/images/react-logo@2x.png
assets/images/react-logo@3x.png
assets/images/tutorial-web.png
assets/images/tabIcons/          ← pasta inteira
```

### Assets a manter

```
assets/images/icon.png
assets/images/splash-icon.png
assets/images/favicon.png
assets/images/android-icon-foreground.png
assets/images/android-icon-background.png
assets/images/android-icon-monochrome.png
assets/expo.icon/
assets/gonna-pay/
```

### Commit

```
chore: remove expo template boilerplate
```

---

## Seção 2: Atualização de docs

### AGENTS.md

Reescrever seções **Navigation & Routing** e **Architecture**:

- Route files em `src/app/` contêm o código da screen diretamente — não são thin wrappers para `src/features/`
- Remover toda referência a `src/features/<name>/`
- TanStack Query hooks ficam em `src/hooks/` (prefixo `use-<domain>`) ou inline na route file quando usados em um único lugar
- Componentes reutilizáveis ficam em `src/components/<domain>/`

### docs/plan.md

Corrigir seção **Navigation**:
- Remover as setas `→ features/auth/sign-in-screen.tsx` etc.
- Route files são as screens, sem redirecionamento para features

### docs/tasks.md

Atualizar tasks 11–42 (features Auth, Contacts, Groups, Costs, Dashboard):
- Remover referências a `features/<domain>/`
- Screens ficam diretamente na route file (`src/app/(auth)/sign-in.tsx`, etc.)
- Hooks ficam em `src/hooks/use-<domain>.ts`
- Componentes ficam em `src/components/<domain>/`

### docs/spec.md

Sem alterações — descreve apenas contratos de API e user stories.

### Commit

```
docs: align docs with current architecture
```
