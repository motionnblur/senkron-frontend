<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Senkron Frontend - Project Overview

Welcome, Agent! This repository is the frontend codebase for **Senkron**, a premium real-time messaging and community synchronization platform.

---

## Technical Stack
- **Framework**: Next.js (App Router)
- **UI & Components**: Material UI (MUI v6)
- **Styling**: Vanilla Emotion CSS, MUI System / custom `theme.ts` overrides
- **Runtime / Language**: React 19 + TypeScript

---

## Project Architecture & Directory Structure

To support scaling and domain isolation, this project strictly adheres to a **Feature-Based Architecture**. All custom modules are located within `src/` organized as follows:

```
src/
├── app/                # Next.js App Router entry points (layouts, pages, globals.css)
├── assets/             # Global static resources (images, icons, fonts)
├── components/         # Reusable presentation-only UI elements (buttons, inputs, cards)
├── hooks/              # Global custom hooks (useLocalStorage, useWindowSize)
├── features/           # Self-contained domain-specific modules (business logic + domain UI)
│   ├── landing/        # Landing page layout, hero banners, and features list grid
│   │   ├── components/ # Landing-specific components (Hero, FeaturesList)
│   │   └── index.ts    # Public API entry point for the landing feature
│   └── auth/           # All authentication logic (LoginForm, useLogin, index.ts - upcoming)
├── layouts/            # Global structural layouts (Navbar, Footer, index.ts)
├── routes/             # App routing configuration and paths constants
├── services/           # Global API clients (Axios/Fetch setups, sockets)
├── utils/              # Pure, testable utility functions (formatDate, cn)
├── theme.ts            # Global Material UI dark theme configuration
└── globals.css         # Minimal global styles
```

---

## Guidelines for AI Coding Agents

When working on this codebase, always respect these rules:

1. **Path Mapping Aliases**:
   Use TypeScript path mappings to reference core folders cleanly. Import components using the `@/` prefix (configured in `tsconfig.json`):
   - Global components: `@/components`
   - Global layouts: `@/layouts`
   - Specific features: `@/features/landing`, `@/features/auth`, etc.

2. **Feature Encapsulation**:
   - Do **NOT** dump page-specific logic, unique icons, API service calls, or localized hooks into the global directories. Place them under the corresponding `src/features/<feature_name>/` subfolders.
   - Access features only via their public API `index.ts` file. Avoid importing from deep feature internals directly unless absolutely necessary.

3. **Routing vs Presentation**:
   - Keep Next.js page components inside `src/app/` extremely lean.
   - Use page files (`page.tsx`) purely as routing layout coordinators that import layouts from `@/layouts` and domain content from `@/features/`.

4. **Styling & UI Tokens**:
   - Prioritize using the curated, custom dark palette and spacing tokens from the MUI theme located in `src/theme.ts`.
   - Leverage MUI's `sx` prop or styled components for component variations instead of adding ad-hoc CSS modules or globals.
