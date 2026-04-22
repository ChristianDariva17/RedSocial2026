# Manual Smoke Checklist

## Seed demo

- Usuario: `alexcurator`
- Password: `demo123`
- Importante: todo vive solo en memoria y se reinicia al apagar el proceso.

## Sanity steps

1. Iniciar la app con `npm install` y luego `npm run dev`.
2. Abrir `/login` e ingresar con `alexcurator / demo123`.
3. Verificar que `/feed` renderiza cards, que publicar vacío muestra validación y que una publicación válida aparece arriba sin cambiar de página.
4. Marcar like y favorito en un post; confirmar que solo cambia la card afectada y no hay recarga completa.
5. Ir a `/profile/alexcurator`, editar datos y confirmar actualización inmediata. Después abrir `/profile/david` y validar que NO aparecen controles de edición.
6. Ir a `/connections`, agregar una sugerencia y confirmar toast + aparición inmediata en la lista. Marcar un contacto favorito.
7. Abrir `/favorites` y verificar secciones separadas para posts, fotos y contactos; al favoritar un contacto, los grupos de posts/fotos deben seguir intactos.
8. Ir a `/albums`, abrir un álbum, lanzar el modal de foto, cerrarlo desde la `x` o backdrop y confirmar que seguís en la misma ruta/scroll del álbum.
9. Buscar desde navbar o `/search` y confirmar que V1 solo devuelve usuarios/contactos; para un término sin matches debe verse el empty state “Sin coincidencias”.
10. Reiniciar el servidor, volver a entrar y verificar que usuarios creados, sesión activa, likes/favoritos y posts nuevos vuelven al seed original.
