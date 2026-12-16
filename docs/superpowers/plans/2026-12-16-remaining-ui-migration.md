# Remaining UI Migration Implementation Plan

> **For agentic workers:** Use `superpowers:subagent-driven-development` after the user approves this plan. Track progress with the checkboxes.

**Goal** — Extend the established storefront design to the shared controls, public pages, customer account, and staff workspace.

**Architecture** — The lead owns shared styling and components. Three agents own disjoint page and feature files and use the shared components with their existing interfaces. The lead verifies the shared changes before dispatch and reviews and verifies each completed block in the browser.

**Tech stack** — React, Vite, Tailwind CSS, Inter, React Router, React Hook Form, Zod, Vitest, Chromium, and Node 22.

**Approved requirements** — This plan records the scope and acceptance criteria approved in chat. The [storefront plan](2026-12-16-storefront-ui.md) describes the preceding work. The current implementation of `Navbar`, `Button`, `Field`, `Panel`, `PageHeader`, and the vehicle catalogue sets the visual baseline. Use the photography and editorial hierarchy of [Audi MediaCenter](https://audi-mediacenter.pl/galerie.html) and the clear paths to vehicles, dealers, and service of [Auto Idea Mercedes-Benz](https://www.autoidea.mercedes-benz.pl/).

## Global constraints

- Preserve staged, unstaged, and untracked user changes. Record the initial diff and work in the existing checkout with disjoint file ownership. Leave the existing Git index intact.
- Preserve routes, route guards, role checks, feature flags, API contracts, request parameters, form handlers, validation, and EN/RU support. Use the configured brand theme, logo, content, and photos. Preserve the provenance of vehicle and model photos.
- Use Inter and existing semantic color tokens. Use rectangular surfaces, thin borders, readable text, and restrained motion. Remove decorative copy and repeated headings at the call site while retaining routing context, meaningful statuses, instructions, and accessible names.
- Give each interactive control visible keyboard focus. Let labels, values, and action groups wrap, including long Russian text. Keep page-level horizontal overflow at zero. Allow wide tables to scroll inside a named container.
- Keep separate browser contexts for guest, customer, and employee. Exercise existing guards. Use synthetic API data for mutations. Keep fixtures and screenshots outside the repository.

## 0. Record the starting point

- [x] Save the staged and unstaged diffs, changed path lists, and the initial status outside the repository. If the injected Git configuration is incomplete, use `env -u GIT_CONFIG_COUNT git …` for this checkout.
- [x] Run `npm run build`, `npm run lint`, `npm run format:check`, and `npm test` with Node 22. Record failures with their paths and messages. The preliminary run passed build and lint, reported nine Prettier paths, and passed 58 of 59 tests. The failing `src/features/vehicles/vehicleService.test.js` imports `fetchVehicles` while the service exports `searchVehicles`. The same test already failed against an isolated copy of `HEAD` with only the test file copied in.
- [x] Start Vite on loopback. Use a configured local test backend if available. Otherwise, intercept the existing API prefix in Playwright. Base fixture shapes on `src/services/api/endpoints.js`, the feature services, and their schemas. Cover populated, delayed, empty, and failed responses. Report unexpected requests as fixture gaps.
- [x] For authenticated fixtures, intercept `POST /auth/signin` and `GET /users/:id`. Return a synthetic token containing the user's UUID and a user object validated by `userResponseSchema`. Use roles `customer` and `employee` in separate contexts. Use `admin` for an admin-only smoke check where the employee cannot reach the relevant control. Enable account feature flags in the test brand response used for those routes.

## 1. Shared components and navigation

**Owner** — Lead. Complete the shared browser check before dispatching blocks 2–4.

**Files** — `src/shared/ui/{Card,Badge,StatusBadge,DescriptionList,Table,Modal,ConfirmDialog,Breadcrumbs,Pagination,Alert,Toast,EmptyState,ErrorFallback,Skeleton,Spinner,StarRating}.jsx`, `src/layouts/{SidebarLayout,AccountLayout,StaffLayout}.jsx`, `src/app/{RouteErrorFallback,ToastHost}.jsx`, `src/components/routing/FeatureErrorBoundary.jsx`, and `src/styles/{global,tokens}.css` where necessary. The lead also owns any shared exports or general localization keys. The public agent owns the shared files specific to public pages, listed in block 2.

### 1.1 Cards, status, and feedback

- [x] Replace the card hover lift and shadow with border or surface feedback, and retain visible focus within interactive cards. Apply the same surface treatment to skeleton cards. Use `motion-safe:animate-pulse` and `motion-safe:animate-spin` while retaining accessible loading text.
- [x] Replace nonessential rounded and decorative framing on badges, notifications, and empty states. Use text and semantic tone together for real statuses. Let multiword labels wrap with `min-w-0 max-w-full wrap-anywhere`. Wrap long description list values and error messages. Preserve alert announcements, dismiss actions, and retry callbacks.

### 1.2 Dialogs, pagination, tables, and navigation

- [x] Give `Modal` a bordered rectangular surface and a scrollable viewport-relative maximum height. Preserve its portal and close callbacks. Check the focus loop using enabled, visible controls. Add a focusable dialog fallback if no control is available, and restore focus to the opener when it remains connected. Give the close button an accessible name and a comfortable pointer target. Keep `ConfirmDialog` pending and cancel semantics.
- [x] Keep the existing `DataTable({ columns, rows, getRowKey, caption, emptyMessage, className })` interface and native table markup. Use a `min-w-0 max-w-full overflow-x-auto` shell with visible focus and a localized accessible name derived from `caption` or a shared label. Keep staff rows compact with `px-3 py-2` at the default density and let columns wrap where appropriate. Preserve caption and header semantics. Check that focus outlines on row actions remain visible within the scroller.
- [x] Keep `Pagination({ page, totalPages, onPageChange })`, previous and next boundary conditions, and the live page label. Use a responsive wrapping layout when three items no longer fit in one row. Keep breadcrumbs and both sidebars keyboard-accessible, with an active marker and wrapping desktop labels. Use mobile scroll inside the navigation when needed. Preserve `NavLink` matching, route order, and feature and role filtering.
- [x] In Chromium, exercise pagination on `/vehicles?view=all`, a staff table containing a deliberately wide row, and a pending mutation and dialog on `/staff/inventory` with fixtures. Check Tab, Shift+Tab, Escape, opener focus, disabled controls, reduced motion, retry, and horizontal table scroll at 375px. Record the results before dispatching the page work.

## 2. Public pages

**Owner** — Public agent.

**Files** — `src/pages/{LoginPage,RegisterPage,ModelsPage,ModelDetailPage,VehicleDetailPage,DealershipsPage,DealershipDetailPage,CompanyPage,ForbiddenPage,NotFoundPage}.jsx`, `src/shared/ui/{AuthCard,Footer,Gallery,StatusPage}.jsx`, `src/features/brand/components/ContactList.jsx`, `src/features/company/components/{CompanyStats,ContactBlock,DealershipGeography}.jsx`, `src/features/dealerships/components/{DealershipCard,DealershipContacts,DealershipReviewItem,DealershipReviews,DealershipStock,RatingSummary,ReviewForm}.jsx`, `src/features/models/components/ModelStockByTrim.jsx`, `src/features/reviews/components/ModelReviewsPanel.jsx`, and `src/features/vehicles/components/VehiclesByTrim.jsx`. For any translation changes, own the existing EN/RU `auth`, `catalog`, `company`, and `dealerships` dictionaries. Request shared labels and changes to other components from the lead.

- [x] Simplify the footer around its configured brand, links, opening hours, and contacts. Use the primary brand surface and on-primary text tokens for a dark footer. Keep `AuthCard` focused on one title and the form. Reuse shared input, error, and submit states in login and registration.
- [x] Use the catalogue's image treatment and spacing in model and dealership cards. Put the gallery, primary facts, and next action in reading order on detail pages. Preserve model/vehicle image fallback labels, stock links, review controls, and dealership contact actions. Keep gallery thumbnails as named buttons with a visible selected state and focus. Maintain a stable media aspect ratio in the loaded and no-photo states.
- [x] Style the 403 and 404 message with one primary heading and the existing next destinations. Present the status code at a readable scale if it adds context. Keep the company contact and dealership geography sections in the same visual system.
- [x] Verify a guest journey from home to the stock catalogue to vehicle details. Walk through models, dealerships, company, sign-in, registration, and both status routes. Use two photos to check thumbnail switching with keyboard and touch, and exercise an empty and failed API response. Check password interaction, invalid input, and a rejected submission. Inspect at mobile and desktop widths and record the results.

## 3. Customer account

**Owner** — Customer agent.

**Files** — `src/pages/{AccountPage,OrdersPage,FavoritesPage,AddressesPage,TestDrivesPage,CustomOrdersPage,ServiceAppointmentsPage}.jsx` and the EN/RU `account` dictionaries if needed. The lead owns `AccountLayout`, `SidebarLayout`, and all shared components.

- [x] Use `PageHeader` for a single page title and `Panel` for form or summary sections. Remove repeated account labels. Let names, addresses, prices, and action rows wrap while keeping each action next to its record.
- [x] Reuse `VehicleCard` in Favorites and the shared feedback, dialog, and status components where they already fit. Keep status text visible, preserve confirmations and pending states, and retain existing field errors and submission behavior.
- [x] Sign in as a customer with the real front-end sign-in flow and controlled API responses when needed. Visit all seven account routes. Exercise a profile update and address modification with a captured request and a visible result. Check orders and favorites with data, an empty list, test-drive and service status display, and one error/retry path. Confirm that customer access to `/staff` follows the existing guard. Inspect mobile and desktop navigation and record the results.

## 4. Staff workspace

**Owner** — Staff agent.

**Files** — `src/pages/{StaffDashboardPage,StaffUsersPage,StaffOrdersPage,StaffOperationsPage,StaffInventoryPage,StaffCatalogPage,StaffMediaPage,StaffDealershipsPage,LogsPage}.jsx`, `src/features/dealerships/components/{DealershipInfoForm,DealershipPhotoManager}.jsx`, `src/features/logs/LogReportsSection.jsx`, `src/features/models/components/StaffModelList.jsx`, `src/features/vehicles/components/VehicleFormModal.jsx`, and the EN/RU `staff` dictionaries if needed. The lead owns `StaffLayout` and `SidebarLayout`. The untracked, currently unreferenced `src/features/logs/Semester2DemoPanel.jsx` is part of the existing user work.

- [x] Use compact headings, form spacing, and row actions for dashboards, filters, and worklists. Keep dense views comfortable at desktop widths. Let toolbars and section actions wrap or stack at narrow widths. Use the shared `DataTable` for tabular data when its interface covers the existing markup and actions. Preserve filtering, pagination, mutations, counts, and role-dependent actions.
- [x] Reuse shared inputs, dialog, and feedback components for vehicle, dealership, inventory, and media work. Keep labels and validation near each control. Preserve the existing read-only behavior for employee roles where applicable.
- [x] Sign in as an employee and visit all nine staff routes. Exercise sortable or filterable controls where present, pagination, a wide table, and one working form with controlled data. Verify Escape and focus return in the form dialog and test keyboard scrolling in the wide table. Check at least one role-dependent control with the permitted role and verify the corresponding employee view. Record any routes where fixture limitations prevent a scenario.

## 5. Integrate and verify

- [x] Review each page block against its file allowlist and acceptance criteria before marking it complete. Review route links, rights, feature gates, service calls, form bindings, and EN/RU key parity in the combined diff. Check that the existing staged package changes and untracked API and CI work are intact.
- [x] Run `npm run build`, `npm run lint`, `npm run format:check`, `npm test`, and `git diff --check` with Node 22. Run `npx --no-install prettier --check` on all files changed by this migration so baseline formatting failures remain traceable. Report pre-existing failures separately. Use the same isolated `HEAD` check if the final test run repeats the `fetchVehicles` failure.
- [x] Verify a mobile viewport of 375 × 812 and a desktop viewport of 1440 × 1000, and stress-check long RU labels at 320px. Compare document scroll width with viewport width and table scroll width with its container width. Check keyboard focus, touch targets, wrapping, reduced motion, and the default, hover, focus, disabled, loading, empty, and error states where applicable.
- [x] Capture six screenshots outside the repository, one mobile and one desktop view per role. Target guest vehicle details, customer orders or addresses, and a staff worklist with realistic rows. Record the route, viewport, locale, and live or fixture data source for each capture. Report the shared components and screens updated, the journeys actually executed, all automated check outcomes, and any specific portion still pending.

## Verification notes

Chromium used controlled API responses in independent guest, customer, employee, and admin contexts. The six delivery screenshots show vehicle details, customer orders, and staff inventory. Browser checks included 320px Russian layouts, a live EN/RU switch, keyboard focus, touch on the vehicle gallery, and keyboard scrolling of the staff orders table. Real API authorization, media uploads and deletions, and report downloads remain unverified.

The full formatting check reports the same nine baseline paths. The test suite passes 58 of 59 tests. The standalone `fetchVehicles` test also fails on the original `HEAD` with that test copied in and Node 22.
