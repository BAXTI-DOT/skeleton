# 🛠 Skeleton Project

**Skeleton** is a boilerplate backend project built with **NestJS** and **PostgreSQL**, designed to provide a modular, scalable, and production-ready REST API setup.  
It includes authentication, product management, error handling, validation, Swagger API documentation, and Docker support.

---

## 📂 Project Structure

```
.
├── Dockerfile                 # Docker image definition
├── docker-compose.yml          # Docker + PostgreSQL setup
├── package.json                # Project dependencies
├── tsconfig.json               # TypeScript configuration
├── nest-cli.json               # NestJS configuration
├── .env.example                # Example environment variables
├── src/
│   ├── main.ts                 # Application entry point
│   ├── app.module.ts           # Root application module
│   ├── configs/                # Application configurations
│   │   ├── app.config.ts
│   │   ├── db.config.ts
│   │   ├── swagger.config.ts
│   │   ├── jwt.config.ts
│   │   └── mailer.config.ts
│   ├── postgres/               # PostgreSQL integration
│   │   ├── pg.module.ts
│   │   ├── pg.service.ts
│   │   └── seed.sql
│   ├── exceptions/             # Custom exceptions & filters
│   │   ├── exception.filter.ts
│   │   └── forbidden.exception.ts
│   ├── interceptors/           # Global and request interceptors
│   │   ├── token.interceptor.ts
│   │   └── transform.interceptor.ts
│   ├── validators/             # Custom validators
│   │   ├── is-strong-password.validator.ts
│   │   └── is-unique.validator.ts
│   ├── dtos/                   # Shared DTOs for requests/responses
│   │   ├── common-response.dto.ts
│   │   ├── forbidden.dto.ts
│   │   └── unprocessable-entity.dto.ts
│   ├── modules/                # Feature modules
│   │   ├── auth/               # Authentication & authorization
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.module.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── dtos/           # Auth DTOs
│   │   │   │   ├── login.dto.ts
│   │   │   │   └── signup.dto.ts
│   │   │   └── strategies/     # Passport & JWT strategies
│   │   └── product/            # Product management (CRUD)
│   │       ├── product.controller.ts
│   │       ├── product.module.ts
│   │       ├── product.service.ts
│   │       ├── dtos/           # Product DTOs
│   │       │   ├── product-create.dto.ts
│   │       │   ├── product-update.dto.ts
│   │       │   ├── product-search.dto.ts
│   │       │   └── product-response.dto.ts
│   │       └── entities/       # Product entity/model
│   │           └── product.entity.ts
└── test/                       # Unit and E2E tests
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/BAXTI-DOT/skeleton.git
cd skeleton/products2
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Copy `.env.example` → `.env` and update values:
```env
# Server
PORT=3000

# PostgreSQL
DATABASE_URL=postgresql://user:password@localhost:5432/products

# JWT
JWT_SECRET=super_secret_key
JWT_EXPIRES_IN=3600s
```

### 4. Run with Docker
```bash
docker-compose up --build
```

### 5. Run locally
```bash
npm run start:dev
```

---

## 📖 API Documentation

Swagger UI is available at:
```
http://localhost:3000/api/docs
```

---

## 🔑 Authentication

- **Signup** → `POST /auth/signup`
- **Login** → `POST /auth/login` → returns JWT
- **Protected routes** require `Authorization: Bearer <token>`

---

## 📌 API Examples

### 🔹 Auth
```http
POST /auth/signup
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "123456"
}
```

```http
POST /auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "123456"
}
```

### 🔹 Products
```http
POST /products
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "iPhone 15",
  "price": 1200,
  "category": "Electronics"
}
```

```http
GET /products?search=phone&minPrice=500&maxPrice=2000
```

```http
PATCH /products/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "price": 999
}
```

```http
DELETE /products/:id
Authorization: Bearer <token>
```

---

## 🛠 Features

- **NestJS** modular architecture  
- **PostgreSQL** integration with seeding  
- **JWT authentication** with Passport strategies  
- **DTO-based validation** with `class-validator` & custom validators  
- **Custom exceptions & filters** for consistent error responses  
- **Interceptors** for request transformation & token handling  
- **Swagger** for API documentation  
- **Docker** support for containerized deployment  
- **Postman collection** for testing endpoints 

---

## 🛠 Tech Stack

- **Node.js** + **NestJS**
- **TypeScript**
- **PostgreSQL** (`pg`)
- **JWT** authentication
- **Swagger** API Docs
- **Docker / docker-compose**
- **ESLint + Prettier**

---

## 🤝 Contribution

1. Fork the repo  
2. Create a branch (`git checkout -b feature/your-feature`)  
3. Commit changes (`git commit -m "Add new feature"`)  
4. Push (`git push origin feature/your-feature`)  
5. Open a Pull Request  

---

## 📜 License
MIT © 2025 — Baxtiyor
