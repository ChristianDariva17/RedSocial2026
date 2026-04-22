# Design: Social Network MVC

## Technical Approach

La V1 usará Express + EJS con MVC server-rendered y AJAX incremental acotado. La shell autenticada renderiza páginas completas para `feed`, `connections`, `favorites`, `albums`, `profile` y `search`; las interacciones rápidas devuelven JSON o parciales HTML desde controladores finos que delegan reglas a `services` y estado a `repositories/in-memory`.

## Architecture Decisions

| Decisión | Opciones | Elección | Rationale |
|---|---|---|---|
| Shell principal | SPA jQuery / SSR EJS | SSR EJS + AJAX incremental | Mantiene navegación clara, menor complejidad y degradación elegante para demo. |
| Persistencia | Estado ad-hoc / repositorios | `repositories/in-memory` + `services` | Centraliza mutaciones y deja contratos testeables entre feed, perfil, contactos y favoritos. |
| Ubicación de favoritos | Filtro dentro de `/connections` / vista propia | Vista SSR propia en `/favorites` y link fijo en navbar | Queda consistente con tasks, evita mezclar contactos con favoritos agrupados y simplifica discoverability. |
| Alcance búsqueda V1 | Usuarios+posts / usuarios+contactos | Usuarios y contactos solamente | Reduce scope AJAX inicial y alinea `tasks.md` con resultados navegables desde la shell social. |
| Formato AJAX | Solo JSON / solo HTML parcial / mixto | Mixto | JSON para toggles; HTML parcial para regiones reutilizadas como feed y search results. |

## Data Flow

```text
Browser -> Routes -> Controllers -> Services -> InMemory Repositories
       <- View render / JSON / partial HTML <-
```

Flujos clave:

```text
GET /favorites
  -> Favorites/Connections controller
  -> UserService + PostService + AlbumService
  -> render pages/favorites/index.ejs con secciones posts/photos/contacts

GET /ajax/search?q=
  -> SearchController.searchAjax
  -> SearchService.searchUsersAndContacts(query)
  -> render partials/search-results.ejs
```

## File Changes

| File | Action | Description |
|------|--------|-------------|
| `src/app.js` | Create | Bootstrap Express, sesiones, static assets, view engine y router root. |
| `src/routes/index.js` | Create | Montaje de rutas SSR y AJAX con guardas de auth. |
| `src/routes/{auth,feed,profile,connections,favorites,albums,search,ajax}.routes.js` | Create | Separación por módulo incluyendo vista propia de favoritos. |
| `src/controllers/*.controller.js` | Create | Render SSR, validaciones HTTP y respuestas AJAX acotadas. |
| `src/services/{auth,user,post,album,search}.service.js` | Create | Orquestación de reglas y agregación de favoritos por tipo. |
| `src/repositories/in-memory/{store,users,posts,albums,sessions}.repository.js` | Create | Seed data, índices simples y mutaciones centralizadas. |
| `src/views/pages/{auth,feed,profile,connections,favorites,albums,search}/**/*.ejs` | Create | Páginas SSR por módulo con shell compartida. |
| `src/views/partials/{navbar,post-card,post-actions,contact-card,search-results,album-card,sidebar-profile,empty-state,toast-stack,auth-form}.ejs` | Create | Reuso de markup entre render principal y parciales AJAX. |
| `public/js/{app,feed,profile,albums,search}.js` | Create | Wiring cliente para toggles, modal gallery y búsqueda incremental V1. |
| `public/css/app.css` | Create | Capa visual responsive sobre Bootstrap 5. |

## Interfaces / Contracts

```js
User { id, username, email, displayName, avatarUrl, bio, connectionIds[], favoriteContactIds[], albumIds[] }
Post { id, authorId, content, imageUrl, likeUserIds[], favoriteUserIds[], createdAt }
Album { id, ownerId, title, photos[] }
Photo { id, albumId, url, caption, favoriteUserIds[] }
SessionUser { id, username, displayName }
```

SSR routes:
- `GET /login`
- `GET /feed`
- `GET /profile/:username`
- `GET /connections`
- `GET /favorites`
- `GET /albums`
- `GET /albums/:id`
- `GET /search`

HTTP/AJAX routes:
- `POST /login`, `POST /register`, `POST /logout`
- `POST /posts`
- `POST /ajax/posts/:id/like`
- `POST /ajax/posts/:id/favorite`
- `POST /ajax/photos/:id/favorite`
- `POST /ajax/contacts/:id/favorite`
- `GET /ajax/feed`
- `GET /ajax/search?q=` -> parcial HTML con usuarios/contactos únicamente

## Navigation Flow

Navbar autenticada: `Feed | Contacts | Favorites | Albums | Search | My Profile | Logout`. `Favorites` entra a vista propia SSR; `Connections` conserva foco en alta/listado de contactos. La búsqueda vive en navbar y en `/search` como fallback SSR, pero en V1 solo devuelve usuarios/contactos.

## Testing Strategy

| Layer | What to Test | Approach |
|-------|-------------|----------|
| Unit | Auth, favoritos agrupados, búsqueda users/contacts | Servicios con store en memoria reiniciable. |
| Integration | Rutas SSR/AJAX, gating y parciales | `supertest` validando redirects, HTML y JSON/partials. |
| E2E | Smoke manual | Checklist en README o `docs/manual-smoke.md`. |

## Migration / Rollout

No migration required. Greenfield local con estado efímero en memoria.

## Open Questions

- [ ] Ninguna bloqueante para `sdd-tasks`; decisiones de favoritos y búsqueda V1 ya quedaron cerradas.
