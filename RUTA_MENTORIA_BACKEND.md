# Ruta de mentoría Backend — Dommy

## Objetivos

- Terminar Dommy como una aplicación full-stack funcional y presentable para reclutadores.
- Entender y poder defender las decisiones de backend en una entrevista.
- Aprender fundamentos antes de delegar la implementación a IA.
- Pasar a Cloud Engineering después de terminar Dommy y estudiar System Design después de adquirir bases de backend y Cloud.
- Disponibilidad estimada: 15–20 horas por semana.

## Forma de trabajo

- Explicar primero el problema y los conceptos; después usar ejemplos y ejercicios.
- Analizar el código actual antes de proponer cambios.
- No modificar archivos sin explicar antes qué se cambiará y por qué.
- Usar Dommy como laboratorio, medir antes de optimizar y distinguir necesidades de proyecto pequeño frente a producción.
- Mantener las respuestas en español y evitar escribir grandes cantidades de código sin contexto.

## Estado de aprendizaje

1. Flujo API y paginación en Dommy — **concluida**.
2. Explain Plan e índice compuesto para publicaciones — **concluida como laboratorio**. Atlas usa `{ usuario: 1, createdAt: -1 }` y el plan mostró `IXSCAN`, examinando 1 clave y 1 documento en la muestra. Falta asegurar que el índice se recree de forma reproducible en nuevos entornos.
3. Race conditions y unicidad de guardados — **pospuesta por el usuario**. Se comprobó duplicación con solicitudes rápidas en red lenta; aún no existe índice único `{ usuario, publicacion }` en el modelo/controlador revisados.

## Estado actual de Dommy relevante para mentoría

- Stack: React/Vite, Node/Express, MongoDB Atlas/Mongoose, JWT y bcrypt.
- El backend separa rutas, controladores y modelos.
- `GET /publicaciones` es privado al usuario autenticado, pagina resultados y devuelve `datos`, `hayMas` y `totalPublicaciones`.
- La paginación requiere endurecer validación de `pagina` y `limite` (valores enteros positivos y límite máximo).
- La UI actualiza `posts` y el total al crear/eliminar publicaciones.
- `/buscar` actualmente busca anime en una API externa.
- `GET /perfil` devuelve el perfil del usuario actual. No hay todavía búsqueda pública de usuarios ni página de perfil ajeno.
- `Post.likes` es un arreglo de IDs de usuarios. El endpoint `PUT /publicaciones/:id` solo edita `text` e `imagen`, está limitado al propietario y no es el endpoint adecuado para likes.
- El esquema/controlador de guardados permite duplicados; la UI tampoco deshabilita el botón mientras la petición está pendiente.
- `frontend/rutas/src/utils/Api.js` apunta a `http://localhost:3110`; requiere configuración por entorno antes de desplegar.
- El script `test` de backend es un placeholder. La galería ordena por `createdAt`, pero su esquema no declara `timestamps`.
- Hay cambios locales del usuario en el repositorio. Revisar `git status` y preservar esos cambios antes de editar.

## Funcionalidad planteada: explorar perfiles

Objetivo: buscar personas sin mezclar sus publicaciones en el feed propio; mostrar tarjetas de resultados; abrir un perfil ajeno de solo lectura; permitir likes y guardados, pero impedir editar o borrar contenido ajeno.

Flujo recomendado:

1. Búsqueda limitada por username, devolviendo solo campos públicos (username, nombre visible, avatar); nunca email ni contraseña.
2. Tarjeta de resultado que navega a una ruta como `/usuarios/:username`.
3. Endpoint separado para leer perfil público y publicaciones paginadas. Mantener `GET /perfil` y `GET /publicaciones` como consultas del propio usuario.
4. Operaciones de like separadas de edición: `$addToSet` para dar like y `$pull` para quitarlo, usando `req.user.id`.
5. Guardados gestionados como relación entre usuario autenticado y publicación, con restricción única para evitar duplicados.
6. Edición y borrado siguen verificando propiedad en backend.

La clase de race condition fue pospuesta. La duplicación de guardados es un problema confirmado y debe resolverse antes de considerar fiables los guardados en esta funcionalidad.

## Ruta reducida propuesta

### Antes de Cloud: completar Dommy y bases backend

1. Paginación robusta y contrato de API: validar parámetros, entradas, límites y errores.
2. Seguridad esencial: JWT, respuestas de login no enumerables, validación, CORS por entorno y no filtrar errores internos.
3. Concurrencia/idempotencia aplicada a guardados: auditar y limpiar duplicados, índice único, respuesta a duplicados y bloqueo de UI pendiente.
4. Búsqueda de usuarios y perfil público de solo lectura; distinguir permisos de ver, dar like, guardar, editar y borrar.
5. Likes atómicos con `$addToSet`/`$pull`; respetar propiedad para editar/borrar.
6. Pruebas de integración de autenticación, permisos, paginación, duplicados y errores.
7. Preparación para mostrar Dommy: URL de API por entorno, configuración segura, logs básicos y despliegue sencillo.

Estimación inicial para el trabajo restante: ~24–39 horas enfocadas, 2–3 semanas a 15–20 h/semana. Reestimar según el alcance de UI y despliegue.

### Después: Cloud Engineering

Aprender Linux, procesos/redes, Docker, configuración/secrets y despliegue práctico. Health checks básicos al desplegar. Nginx solo si el despliegue elegido requiere administrar un proxy propio; balanceo/escalado según arquitectura concreta.

### Más adelante: System Design

Aplicar diseño de sistemas a Dommy y otros proyectos después de bases backend y Cloud. Posponer Redis, colas, microservicios, paginación por cursor, pruebas de carga y escalabilidad avanzada hasta que haya una necesidad medida o un ejercicio de diseño que lo requiera.

## Próximo punto de continuación

Diseñar el contrato de búsqueda: decidir qué campos de perfiles son públicos y si el buscador muestra usuarios con perfil únicamente. Después revisar juntos la implementación por etapas, sin escribir todo el código por el usuario.



12/18/26
aplicamos la 