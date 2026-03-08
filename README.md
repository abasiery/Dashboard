# Responsive Dashboard

A responsive dashboard built with **React**, **Next.js**, **Tailwind CSS**, and **Redux Toolkit**. It includes mocked authentication, a dynamic data table (sorting, filtering, pagination, PDF/Excel export), Recharts visualizations, and is Docker-ready for deployment.

---

## Tech Stack

| Area | Technology |
|------|------------|
| Framework | Next.js 15 (App Router) |
| UI | React 19, Tailwind CSS 4, Radix UI / shadcn-style components |
| State | Redux Toolkit (auth slice + RTK Query for API data) |
| Table | TanStack Table (React Table v8) |
| Charts | Recharts |
| Export | jspdf + jspdf-autotable (PDF), xlsx (Excel) |

---

## Setup Instructions

### Prerequisites

- **Node.js** 18+ (20 recommended)
- **npm** (or yarn/pnpm)
- **Git**

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPO_URL>
cd dashboard-example-main
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment variables

Create a `.env` file in the project root (or copy from `.env.example` if present):

```env
# API base URL for dashboard data (e.g. JSONPlaceholder)
NEXT_PUBLIC_API_URL=https://jsonplaceholder.typicode.com
```

The app uses this URL for Users, Posts, Albums, and Todos. If omitted, ensure your app handles a missing env (e.g. fallback or mock).

### 4. Run locally

**Development:**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You will be redirected to the login page.

**Production build:**

```bash
npm run build
npm start
```

### 5. Login (mocked auth)

Use either of these mock accounts:

| Email | Password |
|-------|----------|
| `admin@dashboard.com` | `password123` |
| `demo@dashboard.com`  | `password123` |

After login you’ll be redirected to the Home dashboard.

---

## Docker

### Build and run with Docker Compose

```bash
docker-compose up --build
```

The app will be available at [http://localhost:3000](http://localhost:3000).

### Custom API URL at build time

```bash
docker-compose build --build-arg NEXT_PUBLIC_API_URL=https://your-api.com
docker-compose up -d
```

### Run with plain Docker

```bash
docker build -t dashboard .
docker run -p 3000:3000 dashboard
```

---

## Implementation Approach

### 1. User authentication (mocked API)

- **Redux slice** (`lib/features/authSlice.ts`): Stores `user` and `isAuthenticated`. Actions: `login`, `logout`, `rehydrateAuth`. Mock users are defined in code; any password is accepted for demo (in production you’d validate against an API or Firebase).
- **Persistence**: On login, the user object is written to `localStorage`. On load, `rehydrateAuth` runs in the client to restore the session so refreshes keep the user logged in.
- **Route protection**: A client-side `AuthGuard` wraps the app. It runs after rehydration: unauthenticated users are redirected to `/login`; on `/login`, authenticated users are redirected to `/`. The login page is the only route rendered without the sidebar shell.
- **UI**: Login form at `/login`. Sidebar footer shows the current user and a “Log out” action that dispatches `logout` and clears `localStorage`.

### 2. Dynamic data table (sorting, filtering, pagination)

- **Library**: TanStack Table v8 in `components/data-table.tsx`.
- **Sorting**: Column-level sorting is enabled for columns with an accessor. Table state includes `sorting`; headers are clickable and show sort direction (asc/desc).
- **Filtering**: A single “Search all columns…” input drives the table’s `globalFilter`. A custom `globalFilterFn` stringifies each row (including nested fields) and checks for the filter string so all columns are searchable.
- **Pagination**: Built-in pagination with configurable page size (10, 20, 30, 40, 50) and first/previous/next/last controls. State is held in the table’s `pagination` state.
- **Export**: “Export PDF” and “Export Excel” buttons export the **currently filtered** rows. PDF uses `jspdf` + `jspdf-autotable`; Excel uses `xlsx`. Each table page can pass `exportFilename` (e.g. `users`, `posts`). Export columns are derived from the table columns that have an `accessorKey` and string header, or can be overridden via `exportColumns`.

### 3. Chart component (Recharts)

- **Radial charts**: Existing radial (semi-donut) cards on the Home page show counts for Users, Posts, Albums, and Completed Todos using Recharts (`RadialBarChart`) and the shared `ChartContainer` / `ChartTooltip`.
- **Bar chart**: A new `DashboardBarChart` component (`components/bar-chart.tsx`) uses Recharts’ `BarChart` with `Bar`, `XAxis`, `YAxis`, and `CartesianGrid`. The Home page includes an “Overview” bar chart of counts by resource type (Users, Posts, Albums, Todos, Completed). All chart data comes from RTK Query (same as the table data).

### 4. Redux Toolkit for state management

- **Store** (`lib/store.ts`): A single store is created with `combineReducers`—one slice for `auth` and one reducer per RTK Query API (users, posts, comments, albums, todos). Each API slice’s middleware is added for caching and refetch behavior.
- **Auth**: Global auth state lives in the `auth` slice; no API call for login in the mock.
- **Server data**: All server-backed data is fetched and cached via RTK Query (e.g. `useGetUsersQuery()`), keeping the table and charts in sync and avoiding prop drilling.

### 5. Mobile-friendly design (Tailwind CSS)

- **Viewport**: `viewport` in the root layout sets `width: device-width`, `initial-scale=1`, and a reasonable `maximumScale` for accessibility.
- **Layout**: Sidebar is collapsible to an icon strip on small screens. Main content uses `flex`, `min-h-0`, and responsive padding (`p-4 md:p-6`). Grids use responsive breakpoints (e.g. `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`) so cards and charts stack on mobile.
- **Table**: The table lives in an `overflow-x-auto` container so it scrolls horizontally on small screens. Filter, export, and pagination controls use `flex-wrap` and responsive visibility (e.g. “Export PDF” text hidden on very small screens, first/last page buttons hidden on small) so the table remains usable on touch devices.

### 6. PDF and Excel export

- Implemented inside the shared `DataTable` component. Export uses the same filtered row set as the table. Column set is either auto-derived from columns with `accessorKey` and string header or passed in via `exportColumns`. Nested fields (e.g. `address.city`) are supported in export columns via a small `getNestedValue` helper.

### 7. Dockerization

- **Dockerfile**: Multi-stage build. Builder stage runs `npm ci` and `npm run build` with optional `NEXT_PUBLIC_API_URL` build arg. Runner stage uses Node 20 Alpine, copies only `.next/standalone` and `static` plus `public`, and runs `node server.js` (Next.js standalone output). Runs as a non-root user.
- **docker-compose.yml**: Defines a single service that builds the image and exposes port 3000; env vars can be set for the API URL or other config.
- **.dockerignore**: Excludes `node_modules`, `.next`, `.git`, and other unneeded files to keep the build context small.

### 8. Git Flow and commit messages

- **CONTRIBUTING.md** documents the branching model (`main`, `develop`, `feature/*`, `release/*`, `hotfix/*`) and the commit message format: `type(scope): description` (e.g. `feat(auth): add mocked login`). This keeps the GitHub repo history clear and review-friendly.

---

## Demo Recording Script

Use this as a script or checklist when recording your demo. Speak clearly and show each part in the UI.

1. **Intro (≈30 s)**  
   - “This is the responsive dashboard built with React, Next.js, Tailwind CSS, and Redux Toolkit. I’ll walk through authentication, the data table, charts, and running it with Docker.”

2. **Authentication (≈1–2 min)**  
   - Open the app; show redirect to `/login`.  
   - Enter `admin@dashboard.com` / `password123`, submit, show redirect to Home.  
   - Show the sidebar: current user and “Log out.”  
   - Click “Log out”; show redirect back to login.  
   - Optionally: refresh while logged in and show session persists (rehydration from `localStorage`).

3. **Data table (≈2 min)**  
   - Log in again, go to **Users** (or Posts/Albums/Todos).  
   - **Sorting**: Click “Name” (or another column) header; show arrow and order change. Click again for opposite order.  
   - **Filtering**: Type in “Search all columns…” and show rows updating.  
   - **Pagination**: Change “Rows per page,” go to next/previous page, show “Page X of Y.”  
   - **Export**: Click “Export PDF” and open the downloaded PDF. Then “Export Excel” and open the `.xlsx` file. Mention that export uses the current filtered set.

4. **Charts (≈1 min)**  
   - Go to **Home**.  
   - Point out the radial cards (Users, Posts, Albums, Todos / Completed).  
   - Point out the “Overview” bar chart and briefly explain it shows counts by resource type.

5. **Docker (≈1 min)**  
   - In a terminal: `docker-compose up --build`. Show the build and “Listening on port 3000.”  
   - Open the app in the browser and show the same login and one quick table/chart interaction.  
   - “The app runs the same in Docker as it does with `npm run dev`.”

6. **Outro (≈20 s)**  
   - “The repo includes a README with setup instructions and this implementation approach. Thanks for watching.”

---

## Project Structure (high level)

```
├── app/
│   ├── layout.tsx          # Root layout, StoreProvider, ThemeProvider, AuthGuard
│   ├── page.tsx            # Home: radial + bar charts
│   ├── login/page.tsx      # Login form
│   ├── users/              # Users table page + column defs
│   ├── posts/              # Posts table page + column defs
│   ├── albums/             # Albums table page + column defs
│   └── todos/              # Todos table page + column defs
├── components/
│   ├── auth-guard.tsx      # Route protection, rehydration, redirects
│   ├── dashboard-shell.tsx  # Sidebar + main layout (authenticated)
│   ├── app-sidebar.tsx     # Nav links, user footer, logout
│   ├── data-table.tsx      # Table with sort, filter, pagination, PDF/Excel export
│   ├── radial-chart.tsx    # Radial (semi-donut) cards
│   ├── bar-chart.tsx       # Bar chart for overview
│   └── ui/                 # Reusable UI primitives
├── lib/
│   ├── store.ts            # Redux store (auth + RTK Query)
│   ├── features/
│   │   ├── authSlice.ts    # Auth state and mock login/logout
│   │   ├── usersApiSlice.ts
│   │   ├── postsApiSlice.ts
│   │   └── ...
│   └── interfaces/         # TypeScript types for API models
├── Dockerfile
├── docker-compose.yml
├── CONTRIBUTING.md         # Git Flow + commit message guide
└── README.md               # This file
```




