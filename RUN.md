# 🚀 FNR-BE — How to Run

A NestJS backend with **Prisma ORM** and **PostgreSQL** database, featuring JWT authentication and Swagger API docs.

---

## 📋 Prerequisites

Make sure the following are installed:

- [Node.js](https://nodejs.org/) (v18 or higher)
- [pnpm](https://pnpm.io/) — `npm install -g pnpm`
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) — để chạy PostgreSQL

---

## ⚙️ 1. Environment Setup

Tạo file `.env` ở thư mục gốc dự án:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/furino"
PORT=3000
```

> ⚠️ `PORT=3000` là port của **NestJS server**, không phải PostgreSQL.  
> PostgreSQL luôn chạy trên port **5432**.

---

## 🐘 2. Khởi động PostgreSQL (Docker)

**Lần đầu** — tạo container:

```bash
docker run --name furino-db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=YOUR_PASSWORD \
  -e POSTGRES_DB=furino \
  -p 5432:5432 \
  -d postgres
```

**Những lần sau** (sau khi restart máy):

```bash
docker start furino-db
```

---

## 📦 3. Cài đặt dependencies

```bash
pnpm install
```

---

## 🗄️ 4. Đẩy schema lên database (Prisma)

```bash
# Sync schema và generate Prisma Client
npx prisma db push
```

Hoặc nếu dùng migration:

```bash
npx prisma migrate deploy
```

Mở Prisma Studio (giao diện xem database trực quan):

```bash
npx prisma studio
```

---

## ▶️ 5. Chạy server

### Development (hot reload)

```bash
pnpm start:dev
```

### Standard

```bash
pnpm start
```

### Production

```bash
pnpm build
pnpm start:prod
```

---

## 🌐 Truy cập

| Service          | URL                         |
|------------------|-----------------------------|
| API Base URL     | `http://localhost:3000/api` |
| Swagger API Docs | `http://localhost:3000/api` |

> Port mặc định là `3000`, có thể thay đổi qua biến `PORT` trong `.env`.

---

## 🔑 Authentication

API sử dụng **JWT Bearer Token**.

- Đăng ký / đăng nhập qua Auth endpoints để nhận token.
- Đính kèm token vào header cho các route được bảo vệ:

```
Authorization: Bearer <your_jwt_token>
```

Có thể authorize trực tiếp trong Swagger UI qua nút **Authorize**.

---

## 🧪 Chạy Tests

```bash
# Unit tests
pnpm test

# Watch mode
pnpm test:watch

# End-to-end tests
pnpm test:e2e

# Test coverage
pnpm test:cov
```

---

## 🖥️ Chạy với PM2

```bash
# Cài PM2 (nếu chưa có)
npm install -g pm2

# Khởi động
pm2 start ecosystem.config.js

# Xem logs
pm2 logs FNR-BE

# Dừng / Restart
pm2 stop FNR-BE
pm2 restart FNR-BE
```

---

## 🛠️ Các lệnh khác

```bash
# Lint và auto-fix
pnpm lint

# Format code
pnpm format
```
