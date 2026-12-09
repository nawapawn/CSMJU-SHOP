# CSMJU SHOP — Cobalt Editorial Commerce

> **Live Demo:** https://cs-mju-shop.vercel.app/

เว็บไซต์ร้านค้าของที่ระลึกครบรอบ 30 ปี **สาขาวิชาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยแม่โจ้ (Computer Science, Maejo University)** พัฒนาด้วย **Astro 5 + React 19 + Tailwind CSS v4** ภายใต้ระบบดีไซน์ **Cobalt Editorial Commerce** (`#FFFFFF` × `#1F3FC3` × `#171717` × Sharp Geometry `border-radius: 0px`) พร้อม **iOS-Inspired Motion System** และ **Mobile-First Responsive UI/UX**

---

## Screenshots (Desktop & Mobile)

### 1. Homepage (Editorial Split Hero & Best Sellers)
| Desktop (`1280×800`) | Mobile (`390×844`) |
| :---: | :---: |
| ![Desktop Homepage](docs/screenshots/homepage.png) | ![Mobile Homepage](docs/screenshots/mobile-homepage.png) |

### 2. Product Detail, Cart Drawer & Sticky Purchase Bar
| Desktop (`1280×800`) | Mobile (`390×844`) |
| :---: | :---: |
| ![Desktop Product & Cart](docs/screenshots/product-cart.png) | ![Mobile Product Detail](docs/screenshots/mobile-product.png) |

### 3. Admin Inventory Dashboard
| Desktop (`1280×800`) | Mobile (`390×844`) |
| :---: | :---: |
| ![Desktop Admin Dashboard](docs/screenshots/admin.png) | ![Mobile Admin Cards](docs/screenshots/mobile-admin.png) |

---

## Key Features

- **Cobalt Editorial Commerce Design System**: พื้นหลังสีขาวบริสุทธิ์, ตัวอักษรสีดำคมชัด, สีเน้น Cobalt Blue (`#1F3FC3`), กรอบสี่เหลี่ยมคม (`0px`) ทั้งระบบ (ดูรายละเอียดใน [DESIGN.md](DESIGN.md))
- **iOS-Inspired Motion System**:
  - แถบโหลดเปลี่ยนหน้าสีม่วงด้านบน (Purple Top Progress Bar)
  - Astro `<ClientRouter />` View Transitions + Spring Physics (`cubic-bezier(0.22, 1, 0.36, 1)`)
  - Tactile Press Feedback และ Badge Bounce Animation
- **Mobile-First Responsive UX/UI**:
  - Mobile Bottom Navigation Bar 5 เมนู (หน้าแรก / สินค้า / หมวดหมู่ / ตะกร้า / บัญชี) + Category Bottom Sheet + iOS Safe Area
  - Sticky Bottom Purchase Bar บนหน้ารายละเอียดสินค้า (ราคา + เพิ่มลงตะกร้า + ซื้อเลย)
  - Full-Screen Cart Sheet บนมือถือ + Collapsible Order Summary บนหน้า Checkout
  - Admin Mobile Sidebar Drawer + Responsive Product Cards แทนตารางบนมือถือ
- **Storefront & Admin**:
  - หน้าแรก (`/`), สินค้าทั้งหมด (`/products`), รายละเอียดสินค้า (`/product/[id]`), สั่งซื้อสินค้า (`/checkout`), เข้าสู่ระบบเจ้าหน้าที่ (`/login`), และจัดการสต็อกสินค้า (`/admin`)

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
