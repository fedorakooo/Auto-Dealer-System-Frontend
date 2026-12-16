# Model Pages Implementation Plan

**Goal:** Refresh the model catalog and detail pages to match the home page while preserving real data and behavior.

**Architecture:** Keep the existing React Query endpoints and routes. Render image-led cards with explicit server pagination, and reorganize model details around the existing gallery, stock and reviews. Reuse brand tokens and translations.

**Tech Stack:** React, React Router, TanStack Query, Tailwind CSS, Vitest.

**Spec:** User request in the current conversation.

## Global Constraints

- Preserve existing user changes, header, footer, routes, EN/RU translations, brands, trims, stock, and review feature flag.
- Never invent model data, prices, or photographs.
- Support missing and failed images, loading, errors, empty results, long content, keyboard navigation, and responsive layouts.

### Task 1: Catalog

**Files:** `src/pages/ModelsPage.jsx`, relevant EN/RU catalog translations, existing pagination component.

- [ ] Replace decorative cards with spacious image-led links and visible focus.
- [ ] Query the selected page using the existing `page` and `limit` parameters and render pagination using `total`; preserve all returned entries.
- [ ] Show stock count independently of nullable price and use a neutral fallback for missing or failed photos.
- [ ] Preserve loading, retryable error, and empty states.

### Task 2: Model details

**Files:** `src/pages/ModelDetailPage.jsx`, gallery component if needed, relevant translations.

- [ ] Recompose heading, description, gallery and available specifications with the home page's typography and spacing.
- [ ] Show only known values; do not treat null production status as discontinued or format a missing price.
- [ ] Preserve stock-by-trim, vehicle navigation, error handling, reviews and its feature flag.
- [ ] Ensure gallery handles absent and failed images and remains keyboard accessible.

### Task 3: Verification

- [ ] Capture before/after desktop and mobile screenshots of both pages, including missing-data scenarios; identify any mocked responses.
- [ ] Verify pagination beyond 50, image failure, keyboard focus, translations, and horizontal overflow.
- [ ] Run applicable tests, lint, and build; report pre-existing failures separately.
- [ ] Review the final diff without altering unrelated changes.
