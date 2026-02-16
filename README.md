# 🏪 POS-System

> **Point of Sale** ระบบจุดขาย — Monorepo สำหรับระบบ POS ที่ครบวงจร ทั้ง Web Admin Dashboard และ Mobile App

---

## 📖 Overview

POS-System เป็นระบบจุดขาย (Point of Sale) แบบ Monorepo ที่รวม Web Application สำหรับผู้ดูแลร้าน และ Mobile Application สำหรับพนักงานขายหน้าร้านไว้ในโปรเจคเดียว โดยใช้ **Bun Workspaces** ในการจัดการ packages และแชร์ types/utilities ร่วมกัน

---

## 🏗️ Project Structure

```
POS-System/
├── web-app/          # 🌐 Web Admin Dashboard (Next.js)
├── mobile-app/       # 📱 Mobile POS App (Expo / React Native)
├── shared/           # 📦 Shared types & utilities (@pos/shared)
├── docker-compose.yml
├── package.json      # Bun Workspaces root
└── README.md
```

---

## 🧩 Packages

### 🌐 `web-app` — Admin Dashboard

แดชบอร์ดสำหรับผู้ดูแลร้าน จัดการสินค้า พนักงาน และดูรายงาน

| Tech         | Version |
| ------------ | ------- |
| Next.js      | 16.1.6  |
| React        | 19.2.3  |
| Tailwind CSS | 4       |
| Recharts     | 2.15    |
| TypeScript   | 5       |

**หน้าหลัก:**

- **Dashboard** — ภาพรวมยอดขาย กราฟ และสถิติ
- **Inventory** — จัดการสินค้า เพิ่ม/แก้ไข/ลบ สต็อก
- **Staff** — จัดการพนักงาน บทบาท และสถานะ
- **Settings** — ตั้งค่าร้านค้า ข้อมูลทั่วไป และธีม

---

### 📱 `mobile-app` — Mobile POS

แอปพลิเคชันมือถือสำหรับพนักงานขายหน้าร้าน

| Tech             | Version |
| ---------------- | ------- |
| Expo             | 52      |
| React Native     | 0.76.6  |
| Expo Router      | 4       |
| React Navigation | 7       |
| TypeScript       | 5       |

**หน้าหลัก:**

- **POS (Home)** — หน้าขายสินค้า ตะกร้า และรายการธุรกรรม
- **Dashboard** — ภาพรวมยอดขายและสถิติ
- **Inventory** — ดูและจัดการสต็อกสินค้า
- **Explore** — สำรวจสินค้าตามหมวดหมู่
- **Settings** — ตั้งค่าแอปพลิเคชัน

---

### 📦 `shared` — Shared Package (`@pos/shared`)

Types และ Utilities ที่ใช้ร่วมกันระหว่าง Web App และ Mobile App

**Shared Types:**

- `Product`, `CartItem`, `ProductCategory`
- `Staff`, `StaffRole`, `StaffStatus`
- `Transaction`, `TransactionStatus`
- `SalesDataPoint`, `StatCard`
- `StoreProfile`

**Shared Utilities:**

- `generateId` — สร้าง ID อัตโนมัติ
- `ApiClient` / `apiClient` — HTTP client สำหรับเรียก API

---

## ⚡ Tech Stack

| Layer            | Technology                             |
| ---------------- | -------------------------------------- |
| Package Manager  | [Bun](https://bun.sh/)                 |
| Monorepo         | Bun Workspaces                         |
| Web Frontend     | Next.js 16 · React 19 · Tailwind CSS 4 |
| Mobile           | Expo 52 · React Native 0.76            |
| Language         | TypeScript 5                           |
| Charts           | Recharts                               |
| Containerization | Docker · Docker Compose                |

---

## 🚀 Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (latest)
- [Node.js](https://nodejs.org/) 20+
- [Docker](https://www.docker.com/) (optional, สำหรับ deploy)

### Installation

```bash
# Clone repository
git clone https://github.com/your-username/POS-System.git
cd POS-System

# ติดตั้ง dependencies ทั้งหมด (root + workspaces)
bun install
```

### Development

```bash
# 🌐 รัน Web App (http://localhost:3000)
bun run web

# 📱 รัน Mobile App
bun run mobile

# 📱 รัน Mobile App บน Android
bun run mobile:android

# 📱 รัน Mobile App บน iOS
bun run mobile:ios

# 🔍 Lint ทุก packages
bun run lint
```

---

## 🐳 Docker

> ⚠️ Docker ใช้สำหรับ **Web App เท่านั้น** — Mobile App ต้องรันผ่าน Expo บนเครื่องจริง/emulator

### คำสั่งหลัก

```bash
# Build + รัน (background)
docker compose up -d --build

# ดู logs แบบ real-time
docker compose logs -f web-app

# หยุด + ลบ containers
docker compose down

# Rebuild ไม่ใช้ cache
docker compose build --no-cache
```

**Service:**

| Service   | Port   | Description             |
| --------- | ------ | ----------------------- |
| `web-app` | `3000` | Next.js Admin Dashboard |

---

## 📂 Environment Variables

สร้างไฟล์ `.env` ในแต่ละ sub-project ตามต้องการ:

```bash
# web-app/.env
DATABASE_URL=postgresql://admin:password@localhost:5432/pos_system
NEXT_PUBLIC_API_URL=http://localhost:3000
```

---

## 📄 License

This project is private and not licensed for public distribution.
