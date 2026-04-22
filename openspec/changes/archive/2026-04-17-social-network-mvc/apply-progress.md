# Apply Progress: social-network-mvc

## Implementation Progress

**Change**: social-network-mvc  
**Mode**: Standard

### Completed Tasks
- [x] 1.1 Foundation bootstrap and npm scripts
- [x] 1.2 Session/auth middleware and route shell
- [x] 1.3 Resettable in-memory repositories with seed data
- [x] 1.4 Auth/user/post/album/search services
- [x] 2.1 Demo auth controllers and routes
- [x] 2.2 Shared layout, navbar, toasts and reusable partials
- [x] 2.3 Responsive CSS and shared client helpers
- [x] 2.4 Auth page plus search/favorites navigation entry points
- [x] 3.1 Feed SSR and reusable post cards/actions
- [x] 3.2 Profile SSR and in-memory profile edits
- [x] 3.3 Contacts SSR plus dedicated favorites page and grouped sections
- [x] 3.4 Albums SSR, detail gallery and modal markup
- [x] 4.1 AJAX routes for posts, photos, contacts, feed partial and search partial
- [x] 4.2 Feed client wiring for publish, like/favorite, refresh and toasts
- [x] 4.3 Profile/albums client wiring for edits, modal and photo favorites
- [x] 4.4 Search SSR fallback + AJAX V1 users/contacts-only results
- [x] 5.1 Unit tests for service contracts
- [x] 5.2 Integration tests with supertest for routing and session gating
- [x] 5.3 Manual smoke docs and README

### Files Changed
- `src/` — app, routes, controllers, services, repositories, utilities and views for the full MVC app
- `public/` — CSS theme and jQuery/AJAX client wiring
- `test/` — unit and integration coverage using node:test + supertest
- `package-lock.json` — dependency lockfile generated after install
- `docs/manual-smoke.md`, `README.md` — manual sanity checks, seed credentials and memory-only limitations
- `openspec/changes/social-network-mvc/tasks.md` — tasks marked complete
- `src/middlewares/auth.middleware.js` — stale in-memory sessions are invalidated after restart/reset so auth truly dies with process memory
- `test/integration/{auth,feed,profile,connections,albums,search}.routes.test.js` — runtime evidence expanded for verify gaps (restart reset, publish, like JSON path, foreign profile, add contact, grouped favorites, modal hooks, empty state, shared shell)
- `test/unit/ui-contracts.test.js` — source-contract evidence for MVC layering, incremental like behavior, modal in-place behavior and responsive search shell CSS
- `docs/manual-smoke.md` — stronger manual verification checklist for UI-heavy restart/modal/no-reload scenarios
- `src/controllers/favorites.controller.js`, `src/routes/favorites.routes.js`, `src/controllers/connections.controller.js` — `/favorites` now uses a dedicated controller split aligned with the design
- `public/js/albums.js`, `src/views/partials/photo-modal.ejs` — photo favorite UI now syncs the targeted album card and modal button without relying on a reload
- `src/views/pages/profile/show.ejs`, `public/css/app.css` — profile page now exposes explicit narrow-viewport layout hooks for stacked edit controls and overflow protection
- `test/integration/auth.routes.test.js` — duplicate username registration now has end-to-end evidence that the guest remains unauthenticated and sees validation feedback
- `test/integration/connections.routes.test.js` — duplicate contact add now has route/UI evidence with visible feedback and single-relationship assertions
- `test/integration/albums.routes.test.js`, `test/unit/ui-contracts.test.js` — photo favorite incremental behavior and profile narrow-viewport hooks now have stronger route/client evidence

### Deviations from Design
None — implementation matches the V1 MVC + in-memory + AJAX incremental design, including the dedicated favorites controller split.

### Issues Found
- `openspec/config.yaml` does not exist, so apply mode/testing capabilities were resolved from the change artifacts and project files directly.
- `express-session` keeps stale session cookies unless the app re-validates the in-memory user on protected/guest gates; verify exposed this gap during restart-memory evidence work.
- The photo favorite modal reused the same selector as the album card control, so updating only the first match left the modal button visually stale until the client sync logic was centralized.

### Remaining Tasks
None.

### Status
19/19 tasks complete. Ready for re-verify with expanded runtime evidence for duplicate username/contact handling, profile narrow-viewport hooks, and photo favorites without reload.
