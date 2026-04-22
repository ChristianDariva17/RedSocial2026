# Tasks: Social Network MVC

## Phase 1: Foundation Bootstrap

- [x] 1.1 Create `package.json`, `.gitignore`, `src/app.js`, `src/server.js` and npm scripts for `dev`, `start`, `test` with Express, EJS, express-session, Bootstrap assets, jQuery and test deps.
- [x] 1.2 Create `src/config/session.js`, `src/middlewares/auth.middleware.js`, `src/routes/index.js` and root error/not-found handling to wire protected SSR modules before feature work.
- [x] 1.3 Create `src/repositories/in-memory/store.repository.js` plus `users.repository.js`, `posts.repository.js`, `albums.repository.js`, `sessions.repository.js` with resettable seed data and entity helpers.
- [x] 1.4 Create `src/services/auth.service.js`, `user.service.js`, `post.service.js`, `album.service.js`, `search.service.js` with contracts that isolate repo access and cross-feature mutations.

## Phase 2: Auth, Shell and Shared UI

- [x] 2.1 Create `src/controllers/auth.controller.js` and `src/routes/auth.routes.js` for `GET /login`, `POST /login`, `POST /register`, `POST /logout` with duplicate checks and session bootstrapping.
- [x] 2.2 Create `src/views/layouts/main.ejs`, `src/views/partials/navbar.ejs`, `toast-stack.ejs`, `empty-state.ejs`, `auth-form.ejs` and flash/toast locals shared across pages.
- [x] 2.3 Create `public/css/app.css` and `public/js/app.js` for Bootstrap 5 theme overrides, responsive shell behavior, toast helpers, generic spinners and modal bootstrapping.
- [x] 2.4 Create `src/views/pages/auth/login.ejs` and navbar search/fallback entry points reflecting the decisions: `/favorites` as separate view and AJAX search V1 limited to users/contacts.

## Phase 3: Social Modules SSR

- [x] 3.1 Create `src/controllers/feed.controller.js`, `src/routes/feed.routes.js`, `src/views/pages/feed/index.ejs`, `src/views/partials/post-card.ejs`, `post-actions.ejs` for feed listing and post publishing validation.
- [x] 3.2 Create `src/controllers/profile.controller.js`, `src/routes/profile.routes.js`, `src/views/pages/profile/show.ejs`, `sidebar-profile.ejs` for own/foreign profiles and in-memory profile edits.
- [x] 3.3 Create `src/controllers/connections.controller.js`, `src/routes/connections.routes.js`, `src/views/pages/connections/index.ejs`, `favorites.ejs`, `contact-card.ejs` for contact add flow and grouped favorites sections.
- [x] 3.4 Create `src/controllers/albums.controller.js`, `src/routes/albums.routes.js`, `src/views/pages/albums/index.ejs`, `show.ejs`, `album-card.ejs`, `photo-modal.ejs` for album lists, detail pages and modal gallery markup.

## Phase 4: Incremental AJAX and Client Wiring

- [x] 4.1 Create `src/routes/ajax.routes.js` plus AJAX controller methods for `POST /ajax/posts/:id/like`, `POST /ajax/posts/:id/favorite`, `POST /ajax/photos/:id/favorite`, `POST /ajax/contacts/:id/favorite`, `GET /ajax/feed` returning minimal JSON/partials.
- [x] 4.2 Create `public/js/feed.js` to submit posts, toggle likes/favorites, refresh affected cards, and show inline validation, loading states and success/error toasts.
- [x] 4.3 Create `public/js/profile.js` and `public/js/albums.js` for profile edit UX, album modal behavior, photo favorite toggles and preserved scroll/route context.
- [x] 4.4 Create `src/controllers/search.controller.js`, `src/routes/search.routes.js`, `src/views/pages/search/index.ejs`, `src/views/partials/search-results.ejs`, `public/js/search.js` for SSR fallback plus AJAX V1 user/contact results only.

## Phase 5: Verification and Sanity Checks

- [x] 5.1 Add unit tests in `test/unit/{auth,post,user,album,search}.service.test.js` covering duplicate registration, post validation, grouped favorites integrity and user/contact search scope.
- [x] 5.2 Add integration tests in `test/integration/{auth,feed,profile,connections,albums,search}.routes.test.js` with `supertest` for redirects, SSR HTML, AJAX JSON/partial responses and session gating.
- [x] 5.3 Add lightweight demo checks in `README.md` or `docs/manual-smoke.md` describing restart-memory limitations, seed credentials and manual sanity steps without running a final build.
