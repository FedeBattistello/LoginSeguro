# Aplicación de Inicio de Sesión

Una aplicación simple de inicio de sesión construida con Node.js, Express y JWT para autenticación.

## Características

- Registro e inicio de sesión de usuarios
- Validación de email y contraseña
- Longitud mínima de contraseña de 8 caracteres
- Hash de contraseñas utilizando bcrypt
- Autenticación basada en JWT
- Almacenamiento local de tokens
- Vista de panel protegido
- Funcionalidad de cierre de sesión
- Mensajes de error y éxito visuales
- Prevención de usuarios duplicados
- Backend organizado con rutas y controladores
- Base de datos en memoria simple (para demostración)
- Diseño responsive adecuado para estudiantes
- No almacenamiento de contraseñas en texto plano
- No exposición de información sensible en las respuestas del servidor

## Requisitos previos

- Node.js (v14 o superior)
- npm (Administrador de Paquetes de Node)

## Instalación

1. Clone o descargue este repositorio
2. Navegue al directorio del proyecto
3. Instale las dependencias:
   ```
   npm install
   ```

## Ejecución de la Aplicación

Para iniciar el servidor:
```
npm start
```

Para desarrollo con reinicio automático:
```
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## Estructura del Proyecto

```
login-app/
├── public/
│   ├── index.html      # Archivo HTML principal
│   ├── styles.css      # Estilos CSS
│   └── app.js          # JavaScript frontend
├── server.js           # Servidor backend con Express
├── package.json        # Dependencias del proyecto y scripts
└── README.md           # Este archivo
```

## Cómo funciona

### Backend (server.js)

- Utiliza Express.js para manejar solicitudes HTTP
- Implementa middleware de autenticación JWT
- Usa bcrypt para el hash de contraseñas
- Almacena usuarios en memoria (para fines de demostración)
- Proporciona puntos finales de API para:
  - `/api/register` - Registro de usuario
  - `/api/login` - Inicio de sesión de usuario
  - `/api/dashboard` - Ruta de panel protegido
  - `/api/logout` - Endpoint de cierre de sesión

### Frontend (public/)

- HTML/CSS/JavaScript para la interfaz de usuario
- Almacenamiento local para tokens JWT
- Validación de formularios
- Manejo de rutas protegidas
- Diseño responsive

## Notas de seguridad

⚠️ **Importante**: Esta aplicación es solo para fines educativos.

- El secreto JWT está hardcodeado y debería almacenarse en variables de entorno en producción
- El almacenamiento de usuarios está en memoria y se reinicia cuando el servidor se reinicia
- Para uso en producción, reemplace con una base de datos adecuada (MongoDB, PostgreSQL, etc.)
- Implemente HTTPS en producción
- Agregue registro adecuado de errores
- Implemente limitación de tasa para prevenir ataques de fuerza bruta

## Puntos finales de la API

### POST `/api/register`
Registrar un nuevo usuario

**Cuerpo de la solicitud:**
```json
{
  "email": "usuario@ejemplo.com",
  "password": "contraseña123"
}
```

**Respuesta:**
```json
{
  "message": "Usuario registrado exitosamente",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "usuario@ejemplo.com"
  }
}
```

### POST `/api/login`
Iniciar sesión de un usuario existente

**Cuerpo de la solicitud:**
```json
{
  "email": "usuario@ejemplo.com",
  "password": "contraseña123"
}
```

**Respuesta:**
```json
{
  "message": "Inicio de sesión exitoso",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "usuario@ejemplo.com"
  }
}
```

### GET `/api/dashboard`
Acceder al panel protegido (requiere token JWT en el encabezado de Autorización)

**Encabezados:**
```
Authorization: Bearer <token>
```

**Respuesta:**
```json
{
  "message": "Bienvenido a tu panel",
  "user": {
    "id": 1,
    "email": "usuario@ejemplo.com"
  }
}
```

### POST `/api/logout`
Cerrar sesión del usuario (eliminación del token del lado del cliente)

**Respuesta:**
```json
{
  "message": "Cerrado sesión exitosamente"
}
```

## Compatibilidad con navegadores

Esta aplicación utiliza características web modernas y funciona mejor en:
- Chrome (última versión)
- Firefox (última versión)
- Safari (última versión)
- Edge (última versión)

## Licencia

Este proyecto es de código abierto y está disponible para uso educativo.