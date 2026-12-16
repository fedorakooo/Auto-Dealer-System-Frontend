# Public Storefront UI Implementation Plan

> **For agentic workers:** Use superpowers:subagent-driven-development or superpowers:executing-plans after plan approval. Track progress with the checkboxes.

**Goal** — Make it quicker to get from the homepage to in-stock cars, refine results on mobile, and compare individual vehicles at a glance.

**Approved scope** — The homepage, mobile controls on the in-stock listing, and vehicle cards. This plan records the approved scope and proposes the interaction and layout details for review.

**Architecture** — Update the existing React components with the current Tailwind tokens and Inter typography. Read filter values from the URL as the page does today. Track disclosure visibility locally. Keep a single set of filter controls and one shared vehicle card.

**Constraints** — Use the deployed brand configuration, bundled fallback imagery, and English and Russian dictionaries. Preserve feature-gated links, public routes, model-first stock browsing, query parameters, pagination, photo provenance, and currency formatting. The shared card's visual treatment will also appear in customer favorites. API, authentication, and staff workflows are outside this scope.

## 1. Clarify the homepage entry points

**Files** — `src/widgets/home/HomeHeroPromoStrip.jsx`, `src/widgets/home/HomeIntro.jsx`, and `src/pages/HomePage.jsx`.

- [ ] Keep the configured hero image, title, and description. Replace the 38rem mobile minimum with content-driven spacing (`py-12 sm:py-16`) and use a desktop minimum from `lg` upward. Use a stronger image scrim on small screens where text and imagery overlap. Check the image crop in both portrait and landscape layouts.
- [ ] Keep the two existing links and make **Cars in stock** the filled primary action. Give **Explore the range** a quieter outlined treatment and use the shared `arrowRight` icon for the primary action. Stack the two controls when labels need the width and use a minimum 44px touch height.
- [ ] Remove the duplicate stock promo adjacent to the hero action and the decorative numbering. Keep the dealership and feature-gated test-drive links. Let the promo items span the available width when only one applies. Remove decorative numbers from the benefits section and use its existing `textKey` values as React keys.
- [ ] Place actionable quick tiles immediately after the hero. Keep service content below the discovery section. The homepage composition will be:

  ```jsx
  <HomeHeroPromoStrip />
  <HomeQuickTiles />
  <HomeIntro />
  <HomeServiceStrip />
  ```

- [ ] Verify at 375px and 1440px with both languages. The heading and stock action should be above the fold at 375 × 812 for default copy. With a long brand title, verify that it wraps and both actions remain reachable. Check the destinations and verify that the test-drive promotion follows the existing feature flag. Check text contrast and keyboard focus against the hero with the fallback image and a bright configured image.

## 2. Make mobile inventory filters collapsible

**Files** — `src/pages/VehiclesPage.jsx` and `src/shared/i18n/locales/{en,ru}/catalog.js`.

- [ ] Add a compact, collapsed-by-default disclosure below the page header on viewports narrower than `md`. Label it **Filters and sort** / **Фильтры и сортировка**, with the current number of active controls visible when greater than zero. Use `aria-expanded` and `aria-controls`. Keep the same five labeled selects permanently visible at and above `md`. Render each select once.

  ```jsx
  const [filtersOpen, setFiltersOpen] = useState(false)
  const filtersId = useId()

  // Inside the existing filter section.
  <Button
    variant="secondary"
    className="min-h-11 w-full md:hidden"
    aria-expanded={filtersOpen}
    aria-controls={filtersId}
    onClick={() => setFiltersOpen((open) => !open)}
  >
    {t('catalog.filters.controls')}
    {activeFilters.length > 0 ? ` (${activeFilters.length})` : ''}
  </Button>
  <div
    id={filtersId}
    className={clsx(
      'gap-4 md:grid md:grid-cols-2 xl:grid-cols-5',
      filtersOpen ? 'mt-4 grid grid-cols-1 sm:grid-cols-2 md:mt-0' : 'hidden',
    )}
  >
    {/* Move the existing model select and FILTER_SELECTS mapping here. */}
  </div>
  ```

- [ ] Keep removals, clear-all, and the result count visible independently of the disclosure. Let long chips wrap and give remove and reset controls a minimum 44px touch height. Keep the panel open across select changes so users can adjust multiple fields without reopening it. Use the existing `setFilter` and `resetFilters` handlers and keep selection-driven page resets.
- [ ] At 375px, open and close with Enter and Space. Confirm that closed selects are skipped by Tab and the toggle keeps focus. Open `/vehicles?view=all&page=2`, apply a filter, and confirm the URL resets to page 1. Check filter removal, clearing, reload, and Back/Forward, including when a filter is present on the initial URL. At 768px and 1440px verify that all selects are available without opening a disclosure. Verify loading, empty, and retry states with a compatible API or controlled responses.

## 3. Improve vehicle-card comparison

**File** — `src/features/vehicles/components/VehicleCard.jsx`. Review the existing uses in `VehiclesPage.jsx`, `ModelStockByTrim.jsx`, `DealershipStock.jsx`, and `FavoritesPage.jsx`.

- [ ] Keep the 16:10 media area, lazy loading, and current `getVehiclePhotos` selection. Retain the **Model photo** badge when showing a model image. Use the existing car icon on the neutral surface when neither image exists.
- [ ] Establish a consistent order of model title, trim, year and exterior color, then price and details action. Remove the repeated model title from the metadata. Keep the secondary model destination as a distinct **About the {name}** link using `catalog.vehicles.aboutModel`, only when `showModel && vehicle.model_id`. Keep it above the stretched vehicle link's hit area with `relative z-10`. When the caller groups vehicles by trim and supplies `showModel={false}`, omit the secondary link and repeated trim.
- [ ] Omit missing metadata cleanly and use the existing price formatter.

  ```jsx
  const specifications = [vehicle.production_year, vehicle.exterior_color]
    .filter(Boolean)
    .join(' · ')
  const showTrim = showModel && Boolean(vehicle.trim_name)
  ```

  Keep the heading link as the first tab stop, and add `focus-visible:underline` to distinguish its focus from the shared card's focus ring. Keep the secondary link's own focus indicator. Let the price/action row wrap using `flex flex-wrap items-baseline justify-between gap-2` and align it at the bottom with `mt-auto`. Use `motion-reduce:transition-none` for image or arrow transitions.

- [ ] Compare cards with long names, long prices, missing metadata, and the three image cases. Tab to both links, follow each one, and verify that tapping the image or price still opens the specific vehicle. Confirm that grouping by trim does not introduce duplicate trim text. At 375px, confirm no horizontal page overflow and legible prices in both languages.

## 4. Verify the storefront as a flow

- [ ] Run `npm run lint`, `npm test`, and `npm run build` from the frontend repository using the documented Node 22 runtime. Run `npx --no-install prettier --check` on the changed files and `git diff --check`.
- [ ] Run the browser journey from homepage stock CTA through model selection or all cars, filter and sort, and vehicle details. Repeat at 375px, 768px, 1024px, and 1440px as appropriate. Spot-check a 320px layout, 200% zoom, keyboard focus, reduced motion, and both languages. Repeat card navigation in the model and dealership contexts and check favorites when a customer session is available.
- [ ] Record the viewports, locales, and data source used for visual checks. Identify which results used controlled responses and flag any live API or authenticated route that could not be verified. Review the final diff against the boundaries above.
