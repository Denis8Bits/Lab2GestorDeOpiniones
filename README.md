# Gestor de Opiniones - Laboratorio #2

**Fundación Kinal**  
**Curso:** Backend con Node.js, Express y MongoDB  
**Estudiante:** Denis Rafael Morales Tote - 2024433  
**Fecha:** 23 de Febrero 2025  

Este proyecto implementa un **gestor de opiniones** similar a publicaciones de Facebook, con autenticación segura, gestión de perfiles, publicaciones y comentarios, cumpliendo todos los requerimientos del Laboratorio #2.

## Requerimientos cumplidos
- Autenticación segura: registro y login con JWT, encriptación de contraseñas (bcryptjs), middleware de protección de rutas.
- Login permite usar **correo o nombre de usuario**.
- Gestión de perfil: ver perfil propio, editar datos (username/email), cambiar contraseña **verificando la anterior**.
- Publicaciones: CRUD completo (crear, leer, editar, eliminar) con **control de autoría** (solo el autor puede modificar/eliminar).
- Comentarios: CRUD completo con **control de autoría** (solo el autor del comentario puede editar/eliminar).
- Validaciones manuales en todas las rutas principales + manejo de errores coherente.
- Estructura modular: separación clara en **models**, **controllers**, **routes**, **middleware** y **config**.
- Uso de async/await, try/catch y mensajes de error claros.

## Tecnologías utilizadas
- Node.js
- Express
- MongoDB + Mongoose
- JWT (jsonwebtoken)
- bcryptjs (encriptación de contraseñas)
- dotenv (variables de entorno)
- cors
- nodemon (desarrollo)


## Instalación y ejecución

1. Clonar el repositorio
2. Instalar
3. Crear archivo .env y completar:
4. Iniciar MongoDB local (Compass o mongod)
    Ejecutar el servidor:Bashpnpm dev
    # o
    npm run dev


## ENDPOINTS PRINCIPALES
## Método                   Descripción                 Ejemplo                     Token necesario (Si/no)
-- AUTENTICACIÓN
POST || /api/auth/register || Registrar usuario nuevo || { "username": "dennys", "email": "dennys@ej.com", "password": "12345678" } || No necesita token

POST || /api/auth/login || Iniciar sesión (email o username) || { "emailOrUsername": "dennys", "password": "12345678" } || No necesita token


-- PERFIL DE USUARIO
GET || /api/users/me || Ver perfil propio || --- || Sí necesita token

PUT || /api/users/me || Editar username y/o email || { "username": "nuevo", "email": "nuevo@ej.com" } || Sí necesita token

PUT || /api/users/me/password || Cambiar contraseña (verifica anterior) || { "currentPassword": "12345678", "newPassword": "nueva123" } || Sí necesita token


-- PUBLICACIONES
POST || /api/posts || Crear publicación || { "title": "Título", "category": "opinion-general", "content": "Texto..." } || Sí necesita token

GET || /api/posts || Listar todas las publicaciones || --- || No necesita token

GET || /api/posts/:id || Ver una publicación || --- || No necesita token

PUT || /api/posts/:id || Editar publicación (solo autor){ "title": "Nuevo título", "content": "Texto actualizado" } || Sí

DELETE || /api/posts/:id || Eliminar publicación (solo autor) || --- ||Sí necesita token


--COMENTARIOS
POST || /api/comments || Crear comentario{ "content": "Buena opinión!", "post": "ID_DEL_POST" } || Sí necesita token

GET || /api/comments/post/:postId || Listar comentarios de una publicación || --- || No necesita token

PUT || /api/comments/:id || Editar comentario (solo autor) || { "content": "Comentario corregido" } || Sí necesita token

DELETE || /api/comments/:id || Eliminar comentario (solo autor) || -- || Sí necesita token


## Notas importantes
- Todas las rutas que modifican datos (POST/PUT/DELETE) están protegidas con middleware JWT.
- Solo el autor puede editar o eliminar sus propias publicaciones y comentarios.
- Validaciones manuales en controladores + manejo de errores consistente.
- Contraseñas encriptadas con bcryptjs.
- No se permite eliminar perfiles de usuario.

## Posibles mejoras futuras
Paginación en listas (posts y comentarios)
Búsqueda por categoría o texto
Likes/reacciones
Subir imágenes a publicaciones