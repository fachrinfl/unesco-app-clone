# 🏦 React Native Large Scale Project Structure (Expo + Modular Architecture)

This documentation explains the folder structure, file purpose, naming conventions, and general rules to onboard team members for a large-scale React Native project using **Expo Router**, with modular and scalable architecture.

---

## 🧾 Root Project

```
my-app/
├── app.tsx
├── index.js
├── .eslintrc.js
├── .prettierrc.js
├── babel.config.js
├── tsconfig.json
├── eas.json
├── app.config.ts
├── jest.config.js
```

**Descriptions:**

- `app.tsx`: Main entry point for Expo app.
- `index.js`: Bootstraps the React Native app.
- ESLint/Prettier/Babel/TS/Jest configs: Project-wide linting, formatting, compilation, and testing configuration.
- `eas.json`: Expo Application Services config.
- `app.config.ts`: Dynamic configuration for Expo based on environment.

---

## 📁 `assets/`

```
assets/
├── fonts/
│   ├── Poppins-Regular.ttf
│   ├── Poppins-Bold.ttf
│   └── ...
├── images/
│   ├── logos/
│   │   ├── app-logo.png
│   │   └── brand-icon.svg
│   ├── illustrations/
│   │   ├── empty-state.png
│   │   └── onboarding-1.png
│   ├── icons/
│   │   ├── arrow-left.png
│   │   └── menu.png
│   └── backgrounds/
│       └── splash-bg.png
```

- `fonts/`: Custom font files registered in the app (e.g., Google Fonts or brand fonts).
- `images/`: Organized image assets:
  - `logos/`: App logos, favicons, and identity assets.
  - `illustrations/`: Used for onboarding, empty states, or landing visuals.
  - `icons/`: UI icons such as arrows, toggles, etc.
  - `backgrounds/`: Fullscreen images for splash, login, or landing pages.

> Keeping these structured helps asset reuse and avoids conflicts in large teams.

---

## 📁 `src/app/` – **Routing Layer (Expo Router)**

---

Folder used by Expo Router to define file-based routes.

- `_layout.tsx`: Global layout wrapper (e.g., navigation, theming).
- `index.tsx`: Root screen — typically handles splash, auth redirect, or landing.
- `(nested screens...)`: Additional route files/folders.
- `(middleware, error boundaries, etc)`: Optional advanced routing features.

### 📌 Extended Example Structure

```
src/app/
├── _layout.tsx
├── index.tsx                # '/' - root route (splash or redirect)
├── login.tsx                # /login - standalone login screen
├── register.tsx             # /register - register screen
├── (auth)/
│   ├── forgot-password.tsx  # /auth/forgot-password
│   └── reset-password.tsx   # /auth/reset-password
├── (tabs)/
│   ├── _layout.tsx          # Bottom Tab Navigator
│   ├── dashboard.tsx        # /tabs/dashboard
│   ├── notifications.tsx    # /tabs/notifications
│   └── settings.tsx         # /tabs/settings
├── settings/
│   ├── index.tsx            # /settings
│   └── profile.tsx          # /settings/profile
```

> `login.tsx` and `register.tsx` are placed outside `(auth)/` to avoid inheriting layout context and for standalone presentation.

> Each screen file should only import UI logic from `features/`, not contain logic directly.

---

## 📁 `src/application/`

Global configuration, providers, and base dependencies.

### 🔹 `navigation/`

- `root-navigator.tsx`: Manual navigator (if needed).
- `linking-config.ts`: Deep linking config.

### 🔹 `providers/`

React context providers:

- `app-provider.tsx`: Combined root provider.
- `auth-provider.tsx`, `theme-provider.tsx`, `zustand-provider.tsx`: Context-specific wrappers.
- `firebase-provider.tsx`, `sentry-provider.tsx`, `analytics-provider.tsx`: Third-party integrations.
- `query-client.ts`: React Query client instance.

### 🔹 `contexts/`

- `locale-context.tsx`: Locale/language state.
- `auth-context.tsx`: Authentication context.
- `analytics-context.tsx`: User interaction tracking.

### 🔹 `hooks/`

- `use-auth.ts`, `use-theme.ts`, etc.: Access hooks for global contexts.

---

## 📁 `src/features/` – **Modular Business Logic by Domain**

Modularize by business feature/domain (auth, dashboard, etc).

Example: `auth`, `product`, `notifications`, `settings`, `dashboard`

Each feature contains:

- `screens/`: Feature screen components.
- `components/`: UI components specific to this feature.
- `hooks/`: Feature-specific hooks.
- `services/`: API or business logic.
- `store/`: Zustand store for local state.
- `types/`: TypeScript definitions.

### 📌 Dashboard Feature Example

```
src/features/dashboard/
├── screens/
│   └── DashboardScreen.tsx
├── components/
│   ├── StatsCard.tsx
│   └── RecentActivities.tsx
├── hooks/
│   └── useDashboardData.ts
├── services/
│   ├── dashboard-service.ts
│   └── dashboard-socket.ts
├── store/
│   └── dashboard-store.ts
├── types/
│   └── dashboard-types.ts
```

### Descriptions:

- `screens/`: Top-level screen files mapped to routes.
- `components/`: Presentation components like cards, charts, or grouped UI.
- `hooks/`: Encapsulated logic such as fetching dashboard stats.
- `services/`: Handles data fetching and side effects. `dashboard-socket.ts` contains WebSocket setup and listeners.
- `store/`: Local state with Zustand (if not shared globally).
- `types/`: Strong typing for dashboard-specific data structures.

> This structure encourages **scalability**, **domain isolation**, **testability**, and **team autonomy** for each feature.

If a feature uses real-time updates (e.g., notifications or dashboard), place the WebSocket logic in `services/` as `feature-socket.ts`, separate from the fetch service.

You can also include `__tests__/` per feature if local unit tests are tightly coupled.

---

## 📁 `src/shared/`

Code reused across all features.

### 🔹 `components/`

Atomic design system:

```
src/shared/components/
├── atoms/
│   ├── Button.tsx
│   ├── Icon.tsx
│   └── TextLabel.tsx
├── molecules/
│   ├── SearchBar.tsx
│   ├── FormField.tsx
│   └── HeaderBar.tsx
├── organisms/
│   ├── ProductCard.tsx
│   ├── UserList.tsx
│   └── EmptyState.tsx
```

- `atoms/`: Basic UI elements (buttons, icons, text elements)
- `molecules/`: Group of atoms performing a single function (form fields, search inputs)
- `organisms/`: Complex UI components that combine multiple atoms/molecules (cards, item lists)

> These components should receive props and remain stateless/presentational whenever possible.

### 🔹 `hooks/`

Utility hooks:

- `use-debounce.ts`
- `use-is-mounted.ts`
- `use-previous.ts`
- `use-network-status.ts`
- `use-copy-to-clipboard.ts`

### 🔹 `services/`

Cross-app services:

- `storage-service.ts`: Wrapper over AsyncStorage.
- `logger-service.ts`: Logs and sends error to Sentry.
- `notifier-service.ts`: Shows toast/alert globally.
- `api-client.ts`: Central API abstraction (uses axios-instance).
- `websocket-client.ts`: WebSocket client connection and listener manager.

### 🔹 `utils/`

Reusable helpers:

- `format-rupiah.ts`
- `capitalize.ts`
- `convert-date.ts`
- `validate-email.ts`
- `uuid.ts`

### 🔹 `constants/`

Static values:

- `COLORS.ts`, `FONTS.ts`, `ROUTES.ts`, `API_URL.ts`, `LOCALES.ts`

### 🔹 `configs/`

App-wide configuration:

- `theme.ts`: Theme variables.
- `i18n.ts`: i18next setup.
- `date-format.ts`: Default date formats.
- `react-query-config.ts`: QueryClient settings.

### 🔹 `types/`

Global types:

- `user.ts`, `navigation.ts`, `api-response.ts`, `form.ts`, `localization.ts`

---

## 📁 `src/injectables/`

SDK setup and shared instances:

- `axios-instance.ts`: Global Axios config.
- `firebase.ts`: Firebase initialization.
- `posthog.ts`: PostHog analytics.
- `sentry.ts`: Sentry error tracking.
- `zustand-store.ts`: Global Zustand store setup.

---

## 🔪 `tests/`

Project tests organized by type.

### 🔺 `unit/`: Pure function/component/hook tests

- `hooks/`, `components/`, `services/`, `utils/`, `store/`

### 🔺 `integration/`: Multi-feature flow tests

- `auth-flow.test.ts`
- `product-workflow.test.ts`

### 🔺 `e2e/`: End-to-end behavioral tests

- `maestro/`: YAML-based UI flows.
- `detox/`: Native-level mobile tests.

### 🔺 `setup/`: Test bootstrapping

- `jest.setup.ts`: Jest global setup.
- `test-utils.tsx`: Render helpers with providers.
- `mocks/`: Mocked services and APIs.

---

## 🏋️‍♂️ File Naming Conventions

To ensure consistency and readability:

### ✅ Use PascalCase for React component files:

```
LoginScreen.tsx, ProductCard.tsx
```

### ✅ Use kebab-case for non-JSX logic files:

```
use-auth.ts, auth-service.ts, theme-provider.tsx, format-currency.ts
```

### ❌ Avoid snake_case (e.g., auth_service.ts) — common in Python, not JS/TS.

### 📁 Folder names: Use kebab-case

```
src/features/product/screens/
```

> Use `.tsx` for files that return JSX, `.ts` for logic-only modules.

---

## ✅ Additional Recommendations

- Include `.env.example` with required environment variables.
- Document CLI scripts in `package.json`
- Keep this `README` updated for new developers.
- Integrate CI/CD (e.g., GitHub Actions, EAS Build).
- Create a `CONTRIBUTING.md` to enforce standards.

---

For contributions or questions, contact the project maintainer.

> This structure can be further adapted to match your team’s needs, including advanced tooling, generators, and automation.

---
