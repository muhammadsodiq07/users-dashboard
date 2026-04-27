# UserFlow — Users Dashboard

A production-ready users dashboard built with modern React patterns, featuring server-side pagination, advanced filtering, and a clean Vercel/Linear-inspired design system.

![Dashboard Screenshot](./screenshots/dashboard.png)

## Tech Stack

| Tech | Why |
|------|-----|
| **Vite + React + TypeScript** | Fastest DX for React; TypeScript catches bugs at compile-time |
| **TanStack Query v5** | Declarative server-state management with caching, retries, and placeholder data out of the box — far superior to manual `useEffect+fetch` |
| **React Router v6** | Industry standard; `useSearchParams` enables URL-synced filter state |
| **Axios** | Interceptors, base URL config, and consistent error handling |
| **Tailwind CSS v3** | Utility-first; dark mode via `dark:` classes; design tokens via CSS variables |
| **Radix UI** | Accessible, unstyled primitives (Select, Avatar, etc.) |
| **Lucide React** | Consistent, tree-shakeable icon set |
| **DM Sans + Syne** | DM Sans for readability; Syne for distinctive display headings |

## Folder Structure

```
src/
├── api/
│   └── users.api.ts        # All Axios calls, typed return values
├── components/ui/           # Shared primitives (Button, Input, Badge, etc.)
├── features/users/
│   ├── components/          # UsersTable, UserFilters, UserStats, UserCard, Pagination
│   ├── hooks/               # useUsers, useUser, useUserFilters
│   ├── types/               # User, Address, Company, UserFilters interfaces
│   └── utils/               # Formatters, color maps, computeStats
├── layouts/
│   └── DashboardLayout.tsx  # Sticky topbar, theme toggle, navigation
├── pages/
│   ├── UsersPage.tsx        # List page: stats + filters + table + pagination
│   └── UserDetailPage.tsx   # Detail page: full profile card
└── lib/
    ├── queryClient.ts       # TanStack Query client configuration
    └── utils.ts             # cn() helper (clsx + tailwind-merge)
```

## Running Locally

```bash
pnpm install
pnpm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Architecture Decisions

### Feature-Based Folder Structure
Co-locating components, hooks, types, and utils by feature (not by type) keeps related code together. As the app scales, adding a new feature means adding one folder — not touching five separate directories.

### TanStack Query over `useEffect + fetch`
Manual data-fetching with `useEffect` requires you to hand-roll: loading states, error handling, caching, deduplication, background refetching, and optimistic updates. TanStack Query provides all of this declaratively. The `placeholderData` option enables smooth pagination without layout shifts.

### URL State for Filters
Storing filters (`?q=john&dept=Engineering&page=2`) in URL search params means:
- Filters survive page refresh
- Users can share/bookmark filtered views
- Browser back/forward works naturally
- No separate state synchronization needed

### Component Size Limit (150 lines)
Each component is kept under 150 lines. When a component grows too large, it signals a missing abstraction — splitting keeps components focused, testable, and comprehensible.
