# Task Manager - Backend

API REST desarrollada con NestJS para gestionar tareas personales.

# Tecnologías

- **NestJS** - Framework de Node.js
- **TypeORM** - ORM para bases de datos
- **MySQL** - Base de datos relacional
- **JWT** - Autenticación con tokens
- **Swagger** - Documentación de API
- **class-validator** - Validación de DTOs

# Requisitos Previos

- Node.js 18 o superior
- MySQL 8.0 o superior
- npm o yarn

# Instalación

1. **Clonar el repositorio y entrar a la carpeta:**
```bash
cd backend
```

2. **Instalar dependencias:**
```bash
npm install
```

3. **Configurar variables de entorno:**

Copia el archivo `.env.example` a `.env` y configura las variables:

```bash
cp .env.example .env
```

Edita el archivo `.env`:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=taskmanager
JWT_SECRET=mi_secreto_super_seguro_123
```

4. **Crear la base de datos en MySQL:**
```sql
CREATE DATABASE taskmanager;
```

5. **Iniciar el servidor en modo desarrollo:**
```bash
npm run start:dev
```

El servidor estará disponible en: `http://localhost:3000`

# Documentación API (Swagger)

Una vez iniciado el servidor, accede a la documentación interactiva en:

**http://localhost:3000/api/docs**

# Estructura del Proyecto

```
src/
├── auth/                 # Módulo de autenticación
│   ├── dto/             # DTOs de validación (login, register)
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   ├── auth.module.ts
│   └── jwt.guard.ts     # Guard JWT para proteger rutas
├── users/               # Módulo de usuarios
│   ├── entities/
│   │   └── user.entity.ts
│   └── users.module.ts
├── categories/          # Módulo de categorías
│   ├── dto/
│   │   ├── create-category.dto.ts
│   │   └── update-category.dto.ts
│   ├── entities/
│   │   └── category.entity.ts
│   ├── categories.controller.ts
│   ├── categories.service.ts
│   └── categories.module.ts
├── tasks/               # Módulo de tareas
│   ├── dto/
│   │   ├── create-task.dto.ts
│   │   └── update-task.dto.ts
│   ├── entities/
│   │   └── task.entity.ts
│   ├── tasks.controller.ts
│   ├── tasks.service.ts
│   └── tasks.module.ts
├── app.module.ts        # Módulo principal
└── main.ts              # Punto de entrada
```

# Modelo de Datos

# **Entidad: User**
```typescript
- id: number (Primary Key)
- email: string (único)
- password: string (hasheada con bcrypt)
- name: string
- tasks: Task[] (relación uno a muchos)
- categories: Category[] (relación uno a muchos)
```

# **Entidad: Category**
```typescript
- id: number (Primary Key)
- name: string
- userId: number (Foreign Key → User)
- user: User (relación muchos a uno)
- tasks: Task[] (relación uno a muchos)
```

# **Entidad: Task**
```typescript
- id: number (Primary Key)
- title: string
- description: string (nullable)
- completed: boolean (default: false)
- userId: number (Foreign Key → User)
- categoryId: number (Foreign Key → Category, nullable)
- user: User (relación muchos a uno)
- category: Category (relación muchos a uno)
```

# Endpoints Principales

# **Autenticación**
| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Registrar nuevo usuario | No |
| POST | `/api/auth/login` | Iniciar sesión | No |

**Ejemplo de registro:**
```json
POST /api/auth/register
{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "password": "123456"
}
```

**Respuesta:**
```json
{
  "id": 1,
  "email": "juan@example.com",
  "name": "Juan Pérez"
}
```

**Ejemplo de login:**
```json
POST /api/auth/login
{
  "email": "juan@example.com",
  "password": "123456"
}
```

**Respuesta:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "juan@example.com",
    "name": "Juan Pérez"
  }
}
```

# **Categorías** (requieren autenticación)
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/categories` | Listar categorías del usuario |
| POST | `/api/categories` | Crear nueva categoría |
| DELETE | `/api/categories/:id` | Eliminar categoría |

**Ejemplo de creación:**
```json
POST /api/categories
Headers: { "Authorization": "Bearer TOKEN" }
{
  "name": "Trabajo"
}
```

# **Tareas** (requieren autenticación)
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/tasks` | Listar tareas del usuario |
| POST | `/api/tasks` | Crear nueva tarea |
| GET | `/api/tasks/:id` | Obtener tarea específica |
| PATCH | `/api/tasks/:id` | Actualizar tarea |
| DELETE | `/api/tasks/:id` | Eliminar tarea |
| GET | `/api/tasks/export` | Exportar tareas a CSV |

**Ejemplo de creación:**
```json
POST /api/tasks
Headers: { "Authorization": "Bearer TOKEN" }
{
  "title": "Completar TP de Programación",
  "description": "Terminar backend y frontend",
  "categoryId": 1
}
```

**Ejemplo de actualización:**
```json
PATCH /api/tasks/1
Headers: { "Authorization": "Bearer TOKEN" }
{
  "completed": true
}
```

# Autenticación

El sistema utiliza **JWT (JSON Web Tokens)** para la autenticación.

# **Cómo autenticarse:**

1. Registra un usuario con `POST /api/auth/register`
2. Inicia sesión con `POST /api/auth/login`
3. Guarda el `access_token` recibido
4. Incluye el token en las peticiones protegidas:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

# Reglas de Negocio

- Un usuario solo puede ver y gestionar sus propias tareas y categorías
- Las tareas pueden tener una categoría asignada (opcional)
- Al eliminar una categoría, sus tareas quedan sin categoría (categoryId = null)
- Las contraseñas se almacenan hasheadas con bcrypt
- Los tokens JWT expiran en 7 días

# Scripts Disponibles

```bash
# Desarrollo (con hot-reload)
npm run start:dev

# Producción
npm run build
npm run start:prod

# Testing
npm run test

# Linting
npm run lint
```

# Solución de Problemas

# **Error: "Unable to connect to the database"**
- Verifica que MySQL esté corriendo
- Revisa las credenciales en el archivo `.env`
- Asegúrate de que la base de datos `taskmanager` existe

# **Error: "Port 3000 is already in use"**
- Cambia el puerto en `main.ts` o cierra el proceso que usa el puerto 3000

# **Error: "JWT secret not configured"**
- Verifica que `JWT_SECRET` esté definido en el archivo `.env`

# Notas para el Desarrollo

- Las migraciones se generan automáticamente con `synchronize: true` (solo para desarrollo)
- En producción, cambiar `synchronize: false` y usar migraciones manuales
- Los errores HTTP se manejan de forma centralizada con NestJS
- Todas las rutas protegidas requieren el `@UseGuards(JwtAuthGuard)`

# Autor

Proyecto desarrollado como Trabajo Práctico Integrador de Programación IV (UTN).

# Licencia

Este proyecto es de uso académico.