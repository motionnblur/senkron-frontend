# App Routing Configuration

Store routing definitions, navigation helpers, and route paths constants here.
Although Next.js uses file-system routing inside `src/app/`, defining paths and links in a central config ensures easy refactoring.

Example:
```ts
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
};
```
