# Proposal: Social Network MVC

## Intent

Construir una app web de red social orientada a demo académica/profesional: navegación completa server-rendered, UI moderna y operaciones sociales básicas sin base de datos.

## Scope

### In Scope
- Autenticación demo con sesiones y datos semilla en memoria.
- Feed social con publicación, listado, detalle breve y acciones AJAX (like/favorito).
- Perfil de usuario, contactos, vista separada en `/favorites`, álbumes y búsqueda AJAX V1 solo de usuarios/contactos.
- Vistas EJS reutilizables, Bootstrap 5 responsive y jQuery para mejoras incrementales.
- Estructura MVC con `routes`, `controllers`, `services` y `repositories/in-memory`.

### Out of Scope
- Base de datos, ORM, tiempo real, chat, notificaciones push o despliegue cloud.
- Roles complejos, hardening de seguridad enterprise, APIs públicas o app móvil.
- Persistencia entre reinicios, edición multimedia avanzada o panel administrativo.

## Capabilities

### New Capabilities
- `demo-auth`: login/logout con sesión simple y validaciones básicas.
- `social-feed`: feed principal con posts y acciones sociales incrementales.
- `user-profile`: perfil público/propio con resumen de actividad.
- `social-albums`: visualización de álbumes/fotos demo por usuario.
- `social-connections`: contactos/amigos y vista dedicada `/favorites` separada del feed y contactos.
- `social-search`: búsqueda AJAX V1 limitada a usuarios/contactos desde la UI.

### Modified Capabilities
- None.

## Approach

Adoptar MVC server-rendered con AJAX incremental: páginas EJS como fuente principal de UI y endpoints parciales/JSON para acciones sin recarga. El estado vivirá exclusivamente en repositorios en memoria para mantener una sola fuente de verdad y separar negocio de presentación.

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `src/app.js` | New | Bootstrap Express, sesiones y middlewares |
| `src/routes/` | New | Rutas web y endpoints AJAX |
| `src/controllers/` | New | Orquestación HTTP/MVC |
| `src/services/` | New | Reglas de negocio social |
| `src/repositories/in-memory/` | New | Estado y seed data |
| `src/views/` | New | EJS layouts, páginas y parciales |
| `public/js/`, `public/css/` | New | jQuery incremental + capa visual |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Pérdida de datos al reiniciar | High | Declararlo como limitación explícita y usar seed data |
| Scope creep por “UX moderna” | High | Priorizar componentes base y acciones mínimas |
| Acoplamiento entre UI y estado | Med | Centralizar acceso a datos en repositorios/services |

## Rollback Plan

Revertir el cambio eliminando la estructura MVC nueva y volver al estado vacío/inicial; como no hay migraciones ni persistencia real, el rollback es puramente de código.

## Dependencies

- Node.js + Express + EJS + express-session + Bootstrap 5 + jQuery.

## Success Criteria

- [ ] Un usuario demo puede iniciar sesión, navegar feed, perfil, contactos, `/favorites` y álbumes.
- [ ] Likes/favoritos y la búsqueda AJAX V1 operan sin recarga completa.
- [ ] La búsqueda AJAX V1 devuelve solo usuarios/contactos; no posts ni contenido general.
- [ ] La app mantiene separación MVC y todo el estado sale de repositorios en memoria.
