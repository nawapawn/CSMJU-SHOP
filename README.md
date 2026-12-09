# CSMJU SHOP — Cobalt Editorial Commerce

เว็บไซต์ร้านค้าของที่ระลึกครบรอบ 30 ปี **สาขาวิชาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยแม่โจ้ (Computer Science, Maejo University)** พัฒนาด้วย **Astro 5 + React 19 + Tailwind CSS v4** ภายใต้ระบบดีไซน์ **Cobalt Editorial Commerce** (`#FFFFFF` × `#1F3FC3` × `#171717` × Sharp Geometry `border-radius: 0px`) พร้อม **iOS-Inspired Motion System**

---

## Screenshots

### 1. Homepage (Editorial Split Hero & Best Sellers)
![CSMJU SHOP Homepage](docs/screenshots/homepage.png)

### 2. Product Detail & Right-Side Cart Drawer
![Product Detail and Cart Drawer](docs/screenshots/product-cart.png)

### 3. Admin Inventory Dashboard
![Admin Dashboard](docs/screenshots/admin.png)

---

## Key Features

- **Cobalt Editorial Commerce Design System**: พื้นหลังสีขาวบริสุทธิ์, ตัวอักษรสีดำคมชัด, สีเน้น Cobalt Blue (`#1F3FC3`), กรอบสี่เหลี่ยมคม (`0px`) ทั้งระบบ
- **iOS-Inspired Motion System**:
  - แถบโหลดเปลี่ยนหน้าสีม่วงด้านบน (Purple Top Progress Bar)
  - Astro `<ClientRouter />` View Transitions + Spring Physics (`cubic-bezier(0.22, 1, 0.36, 1)`)
  - Tactile Press Feedback และ Badge Bounce Animation
- **Storefront**:
  - หน้าแรก (`/`) พร้อม Editorial Split Hero, Shop by Category 8 หมวดหมู่, Best Sellers และ 30th Anniversary Section
  - หน้าสินค้าทั้งหมด (`/products`) พร้อมระบบค้นหา, กรองตามหมวดหมู่ และเรียงลำดับราคา/สต็อก
  - หน้ารายละเอียดสินค้า (`/product/[id]`) พร้อมเลือกสี/ขนาด/จำนวน, Image Zoom Lightbox, ปุ่มซื้อเลย, และแท็บข้อมูลสินค้า
  - ตะกร้าสินค้าแบบ Right-Side Drawer บันทึกข้อมูลลง `localStorage` ข้ามหน้าได้ พร้อมตรวจสอบสต็อกคงเหลือ
  - หน้าสั่งซื้อสินค้า (`/checkout`) พร้อมอัปโหลดและพรีวิวสลิปการโอนเงิน + สรุปรายการเรียลไทม์
- **Admin System**:
  - หน้าเข้าสู่ระบบเจ้าหน้าที่ (`/login`) พร้อมปุ่มแสดง/ซ่อนรหัสผ่าน
  - หน้าจัดการสต็อกสินค้า (`/admin`) พร้อมสถิติ Bento 4 ช่อง, ฟอร์มเพิ่ม/แก้ไขสินค้า, ค้นหา/กรองสถานะสต็อก และโมดัลยืนยันการลบ

---

## Tech Stack

- **Framework**: [Astro 5](https://astro.build/) + [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- **Typography**: Noto Sans Thai & Plus Jakarta Sans

---

## Getting Started

```bash
# ติดตั้ง dependencies
npm install

# รันเซิร์ฟเวอร์พัฒนา (http://localhost:4321)
npm run dev

# สร้าง production build
npm run build

# พรีวิว production build
npm run preview
```

---

© 2025 CS MAEJO SHOP — Computer Science, Maejo University.
