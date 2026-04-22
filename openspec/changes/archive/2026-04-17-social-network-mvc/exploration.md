## Exploration: social-network-mvc

### Current State
El proyecto está vacío: solo existe `.atl/skill-registry.md`. No hay `openspec/config.yaml`, no existen specs previas, no hay código Node/Express, vistas EJS, assets, tests ni dependencias instaladas. Esto convierte el cambio en una implementación greenfield donde primero hay que definir estructura MVC, estrategia de estado en memoria y límites claros entre renderizado del servidor e interacciones AJAX.

### Affected Areas
- `openspec/changes/social-network-mvc/exploration.md` — artefacto inicial de exploración para destrabar propuesta y specs.
- `src/app.js` — punto de entrada sugerido para Express, middlewares, sesiones y bootstrap general.
- `src/routes/` — rutas HTTP para feed, perfil, álbumes, contactos, favoritos y auth.
- `src/controllers/` — orquestación MVC para render server-side y endpoints AJAX.
- `src/services/` — reglas de negocio para posts, contactos, favoritos, álbumes, búsqueda y auth.
- `src/repositories/in-memory/` — almacenamiento exclusivo en arreglos/objetos JavaScript con datos semilla y acceso centralizado.
- `src/views/` — EJS layouts, páginas, parciales reutilizables, modales, toasts y estados vacíos.
- `public/js/` — jQuery + AJAX, spinners, validación visual, toasts y actualización parcial de UI.
- `public/css/` — capa visual sobre Bootstrap 5 para look profesional y responsive.

### Approaches
1. **MVC server-rendered con AJAX incremental** — páginas EJS completas y endpoints parciales/JSON para acciones sin recarga.
   - Pros: encaja perfecto con Express + EJS + jQuery; menor complejidad inicial; mantiene SEO/navegación simple; reutiliza parciales de servidor.
   - Cons: hay que diseñar bien qué devuelve HTML parcial y qué devuelve JSON; riesgo de duplicar presentación si no se centralizan parciales.
   - Effort: Medium

2. **Backend JSON-first + render client-side con jQuery** — Express expone APIs y jQuery arma gran parte del DOM.
   - Pros: interacciones AJAX muy flexibles; separa datos de presentación.
   - Cons: choca con el objetivo de usar EJS como capa principal; aumenta complejidad de templates en cliente; más fácil degradar la mantenibilidad.
   - Effort: High

3. **Rutas monolíticas con estado en memoria ad-hoc** — controladores grandes y arreglos globales sin capas intermedias.
   - Pros: arranque rápido.
   - Cons: mala escalabilidad, difícil testeo, acoplamiento alto, riesgo de inconsistencias en favoritos/contactos/álbumes.
   - Effort: Low

### Recommendation
Recomiendo **MVC server-rendered con AJAX incremental** y una capa explícita de `repositories/services/controllers`. La app puede renderizar páginas EJS completas para navegación base y usar AJAX para likes, favoritos, búsqueda, formularios y modales, manteniendo una sola fuente de verdad en memoria desde repositorios centralizados. Esto equilibra velocidad de entrega, claridad arquitectónica y UX moderna sin inventar una SPA disfrazada.

### Risks
- El almacenamiento solo en memoria reinicia usuarios, sesiones, posts y favoritos al reiniciar el servidor; hay que dejar esta limitación visible en alcance y demo data.
- Sin una capa de repositorio, los arreglos/objetos compartidos pueden generar mutaciones inconsistentes entre feed, perfil, contactos y favoritos.
- Auth en proyecto vacío puede derivar en seguridad superficial; para demo conviene sesiones simples y validaciones claras, no prometer persistencia real.
- La UX moderna pedida puede inflar alcance si no se priorizan componentes reutilizables desde el inicio.

### Ready for Proposal
Yes — el cambio está listo para pasar a `sdd-propose` con foco en: estructura MVC base, modelo de datos en memoria, navegación principal, componentes reutilizables y endpoints AJAX mínimos para una primera versión funcional.
