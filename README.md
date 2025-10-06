# Auth Backend - Next.js + Express + Prisma

Este proyecto implementa un módulo de **autenticación profesional** utilizando **Next.js**, **Express** y **Prisma**, siguiendo una **arquitectura híbrida** que combina **MVC**, **Clean Architecture** y **Hexagonal Architecture**.

---

## 📑 Índice
1. [Descripción General](#1️⃣-descripción-general)
2. [Flujo de Autenticación](#2️⃣-flujo-de-autenticación)
3. [Estructura de Carpetas](#3️⃣-estructura-de-carpetas)
4. [Descripción de Componentes](#4️⃣-descripción-de-componentes)
5. [Principios Profesionales Aplicados](#5️⃣-principios-profesionales-aplicados)
6. [Flujo de Dependencias](#6️⃣-flujo-de-dependencias)
7. [Tecnologías](#7️⃣-tecnologías)
8. [Cómo Ejecutar](#8️⃣-cómo-ejecutar)
9. [Endpoints de Autenticación](#9️⃣-endpoints-de-autenticación)
10. [Próximos Pasos / Mejoras Sugeridas](#1️⃣0️⃣-próximos-pasos--mejoras-sugeridas)

---

## 1️⃣ Descripción General

El proyecto está diseñado para ser **escalable, testable y mantenible**, aplicando principios SOLID y separación de responsabilidades.

- **MVC:** Controllers gestionan requests y responses HTTP.
- **Clean Architecture:** Use-cases contienen la lógica de negocio pura, desacoplada de frameworks o bases de datos.
- **Hexagonal:** Los repositorios actúan como puertos; Prisma es un adaptador concreto.

---

## 2️⃣ Flujo de Autenticación

### Registro (`POST /auth/register`)
- Valida `email`, `password` y `role`.
- Hashea la contraseña.
- Crea el usuario en la base de datos.
- Retorna el usuario creado.

### Login (`POST /auth/login`)
- Valida `email` y `password`.
- Compara hash de contraseña.
- Genera `accessToken` y `refreshToken`.
- Retorna usuario + tokens.

### Refresh Token (`POST /auth/refresh-token`)
- Verifica refresh token.
- Genera nuevos tokens.
- Guarda o revoca tokens según sea necesario.

### Reset Password (`POST /auth/reset-password`)
- Verifica JWT de acceso.
- Hashea nueva contraseña.
- Actualiza contraseña en la DB.

---

## 3️⃣ Estructura de Carpetas

```plaintext
src/
├─ config/            # Configuración de la app (env, cors, prisma)
├─ controller/        # Controllers (MVC)
│   └─ auth.controller.ts
├─ domain/            # Entidades y enums
│   ├─ user.ts
│   ├─ role.ts
│   └─ refreshToken.ts
├─ domain/ports/      # Interfaces (repositorios abstractos)
│   ├─ IUserRepository.ts
│   └─ IRefreshTokenRepository.ts
├─ infra/             # Repositorios concretos (Prisma)
│   ├─ prismaUserRepository.ts
│   └─ prismaRefreshTokenRepository.ts
├─ services/          # Servicios (authService, tokenService)
│   ├─ auth.service.ts
│   └─ token.service.ts
├─ use-cases/         # Casos de uso de negocio
│   ├─ register.usecase.ts
│   ├─ login.usecase.ts
│   ├─ refreshToken.usecase.ts
│   └─ resetPassword.usecase.ts
├─ middleware/        # Middlewares: Auth, ErrorHandler, RateLimit
│   ├─ auth.middleware.ts
│   ├─ errorHandler.ts
│   └─ rateLimit.ts
├─ utils/             # Utilidades
│   ├─ password.ts    # Hash y compare
│   └─ errors.ts      # HttpError y helpers
└─ routes/            # Rutas de Express
    └─ auth.routes.ts
```

## 4️⃣ Descripción de Componentes

### 🔹 Controllers
- Gestionan requests/responses HTTP.
- Llaman a **AuthService** para ejecutar la lógica de negocio.  
- **Ejemplo:** `auth.controller.ts`

### 🔹 Domain
- Define entidades y enums (`User`, `Role`, `RefreshToken`).
- Contiene interfaces de repositorio (**puertos**) para desacoplar la lógica de DB.

### 🔹 Infra
- Implementa repositorios concretos usando **Prisma**.
- Cumple contratos definidos en los puertos.

### 🔹 Services
- **AuthService:** Orquesta los use-cases y conecta con repositorios.
- **TokenService:** Genera/verifica JWT de acceso y refresh.

### 🔹 Use-Cases
- Lógica de negocio pura: `register`, `login`, `refresh`, `reset password`.
- Solo depende de interfaces y utilidades (`utils`).

### 🔹 Middleware
- `auth.middleware.ts`: Valida JWT y permisos por rol.
- `errorHandler.ts`: Manejo centralizado de errores.
- `rateLimit.ts`: Protege endpoints contra ataques de fuerza bruta.

### 🔹 Utils
- `password.ts`: Hash y comparación segura con bcrypt.
- `errors.ts`: Manejo profesional de errores HTTP.

### 🔹 Routes
- Define rutas y asigna controllers + middlewares.  
- **Ejemplo:** `POST /auth/login → authController.login`

---

## 5️⃣ Principios Profesionales Aplicados

### 🛠️ SOLID
- **S**: Cada clase/función tiene una sola responsabilidad.  
- **O**: Repositorios y servicios son extensibles.  
- **L**: Controllers y servicios dependen de interfaces.  
- **I**: Interfaces para repositorios (`IUserRepository`).  
- **D**: Dependencia de abstracciones, no de implementaciones concretas.  

### 🏗️ Clean Architecture
- Separación clara: `Entities → Use-cases → Services → Controllers → HTTP`.  
- Repositorios abstractos permiten cambiar la DB sin afectar use-cases.

### ⚙️ Hexagonal
- Repositorios son puertos.  
- Prisma es un adaptador.  
- Controllers y servicios interactúan a través de interfaces.

### 🔒 Seguridad y Buenas Prácticas
- Hash de passwords con **bcrypt**.  
- JWT para acceso y refresh tokens.  
- Middleware de autorización por rol.  
- Rate limiting para protección contra ataques.

---

## 6️⃣ Flujo de Dependencias

Controller → AuthService → Use-cases → Repositorios (puertos) → Prisma DB

Controller: HTTP → Service
Service: Orquesta → Use-case + TokenService
Use-case: Lógica pura, depende de interfaces
Repository: Implementación concreta de acceso a DB


## 7️⃣ Tecnologías
- Next.js + Express
- Prisma ORM con PostgreSQL
- bcryptjs para hash de contraseñas
- jsonwebtoken para JWT
- Zod/Joi para validaciones (sugerido)
- Winston/Pino para logging (sugerido)

## 8️⃣ Cómo Ejecutar

# Instalar dependencias
```npm install```

# Levantar servidor en modo desarrollo
```npm run dev```

# Build
```npm run build```
```npm start```

# Asegúrate de configurar tus variables de entorno en .env:
- DATABASE_URL
- JWT_SECRET
- REFRESH_TOKEN_SECRET
- PORT

## 9️⃣ Endpoints de Autenticación

1. Registro
POST /auth/register
Content-Type: application/json

```plaintext
{
    "email": "usuario@test.com",
    "password": "Password123",
    "role": "ADMIN"
}
```

Response:
```plaintext
{
  "id": "uuid",
  "email": "usuario@test.com",
  "role": "ADMIN",
  "createdAt": "2025-09-09T12:00:00.000Z"
}
```

2. Login
POST /auth/login
Content-Type: application/json

```plaintext
{
  "email": "usuario@test.com",
  "password": "Password123"
}
```

Response:
```plaintext
{
  "user": {
    "id": "uuid",
    "email": "usuario@test.com",
    "role": "ADMIN"
  },
  "accessToken": "jwt-access-token",
  "refreshToken": "jwt-refresh-token"
}
```

3. Refresh Token
POST /auth/refresh-token
Content-Type: application/json
```plaintext
{
  "refreshToken": "jwt-refresh-token"
}
```

Response: 
```plaintext
{
  "accessToken": "nuevo-jwt-access-token",
  "refreshToken": "nuevo-jwt-refresh-token"
}
```

4. Reset Password
POST /auth/reset-password
Authorization: Bearer jwt-access-token
Content-Type: application/json
```plaintext
{
  "newPassword": "NuevaPassword123"
}
```

Response: 
```plaintext
{
  "message": "Contraseña actualizada correctamente"
}
```

## 1️⃣0️⃣ Próximos Pasos / Mejoras Sugeridas
- Tests unitarios para use-cases y servicios.
- Gestión de roles dinámica y permisos avanzados.
- Implementar refresh tokens persistentes con revocación segura.