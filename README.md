<h1 align="center">
  <img src="./public/favicon.svg" width="100" alt="Page Flow Library logo" />
  <br />
  Page Flow - Library
</h1>

---

Page Flow Library — a modern, responsive web application and personal digital library for discovering, searching, filtering, and organizing books, featuring detailed book & author profiles, reading status tracking (`Reading`, `Finished`, `Favorites`), paginated search results, and user account management.

The project follows **Feature-Sliced Design (FSD)** principles with a focus on clear separation of responsibilities, reusable domain modules, and maintainable application structure.

The development workflow also follows consistent **Git conventions**.

---

## Live Demo

- **Deployed App:** [Link to Deployment](https://page-flow-library.vercel.app/)
- **Design Core:** UI/UX concept inspired by [Figma Community](https://www.figma.com/community/file/1223285025012921986/my-book-shelf)
- **Books API:** [Open Library API](https://openlibrary.org/developers/api)
- **Supabase SDK:** [Link to BaaS](https://supabase.com/docs/guides/getting-started/quickstarts/reactjs)

---

## Screenshots

<p align="center">
  <img src="./screenshots/screenshot-1.webp" alt="Home page" />
</p>

<p align="center">
  <img src="./screenshots/screenshot-2.webp" alt="Search and filtering page" />
</p>

<p align="center">
  <img src="./screenshots/screenshot-3.webp" alt="Book and author details page" />
</p>

<p align="center">
  <img src="./screenshots/screenshot-4.webp" alt="My Shelf page" />
</p>

---

## Key Features & Architectural Highlights

### Application Views

- **Home & Discovery Feed:** Curated book sections (such as *Trending this Week* and *Classic Fiction*) with horizontal carousels, quick global search bar, and live header indicators (current time, date, and user profile menu).
- **Advanced Book Search & Explorer:** Dedicated search view displaying total match counts, structured result rows (`Title`, `Ratings`, `Category`, `Status`), and full page-by-page pagination.
- **Book & Author Details View:** Comprehensive book overview featuring cover art, synopsis, one-click `Add To Shelf` action, and an **About Author** section with author portrait, full name, birth date, and biography.
- **Personal Shelf (`My Shelf`):** Personal library management with status tabs (`All`, `Reading`, `Finished`, `Favorites`), per-book status switching, date added metadata, and item removal.
- **About & Info (`About`):** Application overview and licensing information accessible from the persistent navigation sidebar.

### Search, Filtering & Pagination

- **Search by Title / Query:** Interactive search bar supporting query submission (`Enter` in header or search input) to find books.
- **Multi-Category Filtering:** Filter search results across genres (`Fiction`, `Mystery`, `Fantasy`, `Romance`, `History`, `Biography`, `Programming`) with batch `Apply` confirmation.
- **Sorting & Pagination:** Sort results (such as by `Popular`) and navigate multi-page search results with pagination controls.

---

## Performance & Polish

- **Asset Optimization Pipeline:** Built-in automatic image compression via `vite-plugin-image-optimizer` relying on `sharp` and `svgo` runtimes to ensure minimal bundle footprints and fast loading times.
- **Skeleton Loading & Spinners:** Layout-aware loading placeholders and spinners implemented with `react-loading-skeleton` and `react-spinners` to provide a smoother loading experience and reduce cumulative layout shifts.
- **Responsive UI:** Interface adapted for different screen sizes and devices with a navigation sidebar and interactive carousels (`embla-carousel-react`).
- **Reusable Components:** Shared UI primitives are separated from domain-specific functionality to improve consistency and reusability.

---

## Tech Stack & Dependencies

### Core

- **React 19** — UI library (`react-compiler` enabled via Babel plugin)
- **TypeScript** — static type checking
- **Vite** — development server and build tool

### State & Data Management

- **Redux Toolkit & React Redux** — centralized application state management
- **Supabase JS (`@supabase/supabase-js`)** — backend-as-a-service (database, authentication, persistent shelf storage)

### Forms & Validation

- **React Hook Form** — form state management
- **@hookform/resolvers** — validation resolver integration
- **Zod** — schema validation and runtime type safety

### Routing

- **React Router DOM** — client-side routing, dynamic book detail routes, and navigation

### Styling & UI

- **Tailwind CSS v4** — utility-first styling
- **clsx** — conditional class composition
- **tailwind-merge** — resolving conflicting Tailwind utility classes
- **embla-carousel-react** — interactive book carousels
- **react-loading-skeleton** — loading states
- **react-spinners** — loading indicators

### Testing

- **Vitest** — unit and integration testing runner

### Build & Asset Optimization

- **vite-plugin-image-optimizer** — automatic image optimization
- **sharp** — image processing
- **svgo** — SVG optimization
- **vite-plugin-svgr** — importing SVG files as React components

### Code Quality

- **ESLint** — static code analysis
- **Prettier** — code formatting
- **prettier-plugin-tailwindcss** — automatic Tailwind CSS class sorting

---

## Feature-Sliced Design (FSD)

The project is organized according to the **Feature-Sliced Design** methodology:

```text
src/
├── 1_app/
├── 2_pages/
├── 3_widgets/
├── 4_features/
├── 5_entities/
└── 6_shared/
```

---

## Getting Started Locally

1. Clone the project locally:
```bash
git clone https://github.com/tin0x/page-flow-library.git
```
2. Boot into the source directory and pull production dependencies:
```bash
cd page-flow-library
pnpm install
```
3. Set up your environment variables (.env.development.local / .env.remote.local) with your Supabase credentials:
```bash
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLIC_KEY=your_supabase_key
```
4. Start the local development server:
```bash
pnpm run dev / pnpm run dev:remote
```
5. Run tests, static type checks, and compile production-ready assets:
```bash
pnpm test && pnpm build
```

6. Run ESLint and Prettier checks/formatting:
```bash
pnpm lint && pnpm format
```