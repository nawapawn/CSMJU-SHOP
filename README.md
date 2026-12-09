# CSMJU SHOP — Cobalt Editorial Commerce

> **Live Demo:** https://cs-mju-shop.vercel.app/  
> **Repository:** https://github.com/nawapawn/CSMJU-SHOP

เว็บไซต์ร้านค้าของที่ระลึกครบรอบ 30 ปี **สาขาวิชาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยแม่โจ้ (Computer Science, Maejo University)** พัฒนาด้วย **Astro 5 + React 19 + Tailwind CSS v4** ภายใต้ระบบดีไซน์ **Cobalt Editorial Commerce** (`#FFFFFF` × `#1F3FC3` × `#171717` × Sharp Geometry `border-radius: 0px`) พร้อม **iOS-Inspired Motion System**, **Hidden Global Scrollbar** และ **Mobile-First Responsive UI/UX**

---

## ภาพหน้าจอและคำอธิบายครบทุกหน้าและทุกฟีเจอร์

### 1. หน้าแรก (`/`)

#### ส่วนหัว (Header) และ Hero Banner
![Home Hero](docs/screenshots/01_home_hero.png)

- **Top Announcement Bar:** แสดงข้อความ `CSMJU SHOP — Computer Science, Maejo University` และ `CS MAEJO 30th Anniversary`
- **Header & Navigation:** โลโก้ร้าน, ช่องค้นหาสินค้า (`ค้นหาสินค้า...`), ปุ่มเข้าสู่ระบบแอดมิน (`/login`), ปุ่มตะกร้าสินค้าพร้อมตัวเลขแจ้งจำนวน และแถบเมนูหมวดหมู่สินค้าแนวนอน (`หน้าแรก`, `สินค้าทั้งหมด`, `เสื้อ`, `กระเป๋า`, `แก้ว`, `หมวก`, `ร่ม`, `เข็มกลัด`, `สมุด`, `ปากกา`)
- **Hero Section:** แนะนำคอลเลกชันครบรอบ 30 ปี พร้อมปุ่ม CTA `เลือกซื้อสินค้า →` ไปยัง `/products`, ภาพพรีเซนเตอร์เสื้อคอลเลกชัน และการ์ดสีน้ำเงิน `30th ANNIVERSARY COLLECTION`

#### หมวดหมู่สินค้า (Shop by Category) และสินค้าขายดี (Best Sellers)
![Home Categories & Best Sellers](docs/screenshots/02_home_categories_bestsellers.png)

- **SHOP BY CATEGORY:** การ์ดหมวดหมู่ 8 รายการ (`เสื้อ`, `กระเป๋า`, `แก้ว`, `หมวก`, `ร่ม`, `เข็มกลัด`, `สมุด`, `ปากกา`) คลิกเพื่อเข้าหน้ารายละเอียดสินค้านั้นโดยตรง
- **BEST SELLERS:** กริดแสดงสินค้าทั้งหมด 8 รายการ พร้อมรูปภาพ ชื่อสินค้า ราคา (`50`–`550 บาท`) จำนวนคงเหลือ ปุ่มเพิ่มลงตะกร้าด่วน และลิงก์ `ดูทั้งหมด →`

#### เกี่ยวกับร้านค้า (About) และส่วนท้าย (Footer)
![Home About & Footer](docs/screenshots/03_home_about_footer.png)

- **ABOUT CS MJU SHOP:** แบนเนอร์ประชาสัมพันธ์คอลเลกชัน 30 ปี พร้อมภาพกระเป๋าผ้าและปุ่ม `เลือกชมสินค้าทั้งหมด →`
- **Footer (4 คอลัมน์):** ข้อมูลที่ตั้งร้าน (อาคาร 60 ปี คณะวิทยาศาสตร์ ชั้น 6 มหาวิทยาลัยแม่โจ้), ลิงก์ลัดสินค้า, ลิงก์ช่วยเหลือ (`สินค้าทั้งหมด`, `แบบฟอร์มสั่งซื้อ`, `เข้าสู่ระบบเจ้าหน้าที่`, `GitHub Repository ↗`), และช่องทางติดต่อ

---

### 2. หน้าสินค้าทั้งหมด (`/products`)

![All Products Top](docs/screenshots/04_products_top.png)
![All Products Bottom](docs/screenshots/05_products_bottom.png)

- **Breadcrumb & Header:** แสดงตำแหน่ง `หน้าแรก / สินค้าทั้งหมด` และจำนวนรายการทั้งหมด (`แสดง 8 รายการ`)
- **ตัวกรองหมวดหมู่ (Category Filter Pills):** ปุ่มกรอง 9 ปุ่ม (`ทั้งหมด` และ 8 หมวดหมู่สินค้า)
- **ค้นหาและเรียงลำดับ:** ช่องค้นหาเฉพาะหน้า (`ค้นหาชื่อสินค้า...`) และ Dropdown เรียงลำดับ (`แนะนำ`, `ราคา: ต่ำ → สูง`, `ราคา: สูง → ต่ำ`, `สต็อก: มาก → น้อย`)
- **กริดสินค้า 4 คอลัมน์:** แสดงสินค้าครบทุกรายการ พร้อมจำนวนคงเหลือและปุ่มเพิ่มลงตะกร้าได้ทันที

---

### 3. หน้ารายละเอียดสินค้า (`/product/[id]`)

![Product Detail](docs/screenshots/06_product_detail.png)

- **รูปภาพสินค้า:** แสดงภาพขนาดใหญ่พร้อมปุ่ม `คลิกเพื่อขยาย` สำหรับซูมดูรายละเอียด
- **ข้อมูลและตัวเลือกสินค้า:** ชื่อสินค้า ราคา ป้ายสถานะสต็อกสีเขียว ตัวเลือกสี (`ขาว`, `ดำ`, `น้ำเงิน`), ตัวเลือกไซส์ (`S`, `M`, `L`, `XL`), ปุ่มปรับจำนวน (`−` / `+`), ปุ่ม `เพิ่มลงตะกร้า →` และ `ซื้อเลย`
- **แท็บข้อมูลเพิ่มเติม:** `รายละเอียดสินค้า`, `วัสดุ`, `ขนาดและการใช้งาน`
- **สินค้าที่เกี่ยวข้อง (Related Products):** แสดงสินค้าแนะนำเพิ่มเติม 4 รายการด้านล่าง

---

### 4. ฟีเจอร์ตะกร้าสินค้า (Slide-over Cart Drawer)

![Cart Drawer](docs/screenshots/07_cart_drawer.png)

- เมื่อกด `เพิ่มลงตะกร้า →` จะมี Toast แจ้งเตือนด้านล่าง, อัปเดตตัวเลขบนไอคอนตะกร้า และเปิดแถบตะกร้าด้านขวาอัตโนมัติ
- แสดงรายการสินค้า รูปย่อ สี/ไซส์ที่เลือก ราคาต่อชิ้น ปุ่มปรับจำนวน (`−` / `+`) ปุ่มลบรายการ สรุปยอดรวม ปุ่ม `ดำเนินการสั่งซื้อ →` (ไปยัง `/checkout`) และ `เลือกซื้อสินค้าต่อ`

---

### 5. หน้าสั่งซื้อสินค้า / ชำระเงิน (`/checkout`)

![Checkout Top](docs/screenshots/08_checkout_top.png)
![Checkout Bottom](docs/screenshots/09_checkout_bottom.png)

- **ฝั่งซ้าย — แบบฟอร์มสั่งซื้อสินค้า:**
  1. **ข้อมูลผู้สั่งซื้อ:** ชื่อ, นามสกุล, เบอร์โทรศัพท์ (10 หลัก), ที่อยู่สำหรับจัดส่ง
  2. **การรับสินค้าและการชำระเงิน:** วิธีรับสินค้า (`จัดส่ง` / `รับเอง`), วันที่สั่งซื้อ, ช่องทางชำระเงิน (`โอนเงินผ่านธนาคาร`, `โมบายแบงก์กิ้ง`, `QR Payment`), อัปโหลดสลิปการชำระเงิน และปุ่ม `ยืนยันการสั่งซื้อ →`
- **ฝั่งขวา — สรุปรายการสั่งซื้อ:** แสดงรายการสินค้าทั้งหมดในตะกร้าพร้อมสี ไซส์ จำนวน ราคา ปุ่ม `แก้ไขตะกร้า` และยอดรวมสุทธิ

---

### 6. หน้าเข้าสู่ระบบแอดมิน (`/login`)

![Admin Login](docs/screenshots/10_login.png)

- ดีไซน์แบบ Split Card 2 ฝั่ง: ฝั่งซ้ายเป็นแบนเนอร์ `ADMIN PORTAL` พร้อมโลโก้สาขาฯ และฝั่งขวาเป็นฟอร์มเข้าสู่ระบบ (`ชื่อผู้ใช้`, `รหัสผ่าน` พร้อมปุ่ม `แสดง` เพื่อสลับดูรหัสผ่าน, ปุ่ม `เข้าสู่ระบบ →` และลิงก์กลับหน้าร้านค้า)

---

### 7. หน้าจัดการระบบแอดมิน (`/admin`)

![Admin Dashboard Top](docs/screenshots/11_admin_top.png)
![Admin Inventory Table](docs/screenshots/12_admin_table.png)

- **Sidebar ด้านซ้าย:** เมนูนำทาง `ภาพรวมสต็อก`, `เพิ่ม / แก้ไขสินค้า`, `รายการสินค้า`, ลิงก์กลับหน้าร้านค้า และปุ่ม `ออกจากระบบ`
- **การ์ดสรุปภาพรวม (KPI Cards):** แสดง `สินค้าทั้งหมด`, `สต็อกรวม`, `ใกล้หมด (≤ 15)`, และ `หมดสต็อก`
- **ฟอร์มเพิ่มสินค้าใหม่:** ชื่อสินค้า, ราคา, หมวดหมู่สินค้า (8 หมวดหมู่), จำนวนสต็อก, อัปโหลดรูปภาพ พร้อมปุ่ม `ล้างฟอร์ม` และ `บันทึกสินค้า`
- **ตารางรายการสินค้าปัจจุบัน:** ค้นหา กรองตามหมวดหมู่และสถานะ (`พร้อมจำหน่าย`, `ใกล้หมด`, `หมดสต็อก`) แสดงป้ายสถานะสี และปุ่ม `แก้ไข` / `ลบ`

---

## Mobile UX/UI Design (`390×844`)

ออกแบบแบบ **Mobile-First Responsive UX/UI** เพื่อการใช้งานบนสมาร์ตโฟนอย่างลื่นไหล ครบทุกฟีเจอร์สำคัญโดยไม่ต้องซูมหรือเลื่อนแนวนอน:

| หน้าแรก (Mobile Homepage) | รายละเอียดสินค้า (Mobile Product) | แดชบอร์ดแอดมิน (Mobile Admin) |
| :---: | :---: | :---: |
| ![Mobile Homepage](docs/screenshots/mobile-homepage.png) | ![Mobile Product Detail](docs/screenshots/mobile-product.png) | ![Mobile Admin Cards](docs/screenshots/mobile-admin.png) |

### จุดเด่นด้าน Mobile UX/UI
- **Mobile Bottom Navigation Bar (5 เมนู):** แถบนำทางด้านล่างติดขอบจอ (`หน้าแรก` / `สินค้า` / `หมวดหมู่` / `ตะกร้า` / `บัญชี`) พร้อมรองรับ **iOS Safe Area** (`env(safe-area-inset-bottom)`) และขนาดปุ่มกดมาตรฐาน Touch Target (`>= 44×44px`)
- **Category Bottom Sheet:** กดเลือกหมวดหมู่จากแถบด้านล่างเพื่อเปิด Sheet เลือกสินค้าได้ด้วยมือเดียว
- **Sticky Bottom Purchase Bar:** บนหน้ารายละเอียดสินค้า มีแถบราคา + ปุ่ม `เพิ่มลงตะกร้า` + `ซื้อเลย` ตรึงไว้ด้านล่างตลอดการเลื่อน
- **Full-Screen Cart Sheet & Collapsible Summary:** ตะกร้าสินค้าเปิดเต็มจอบนมือถือ และหน้า Checkout ยุบ/ขยายสรุปรายการสั่งซื้อได้เพื่อประหยัดพื้นที่
- **Compact Accordion Footer:** ปรับ Footer 4 คอลัมน์ให้เป็น Accordion พับเก็บได้บนหน้าจอเล็ก
- **Admin Mobile Drawer & Card View:** เปลี่ยน Sidebar เป็นลิ้นชักเลื่อนข้าง และแปลงตารางสต็อกสินค้าให้เป็นการ์ดอ่านง่ายบนมือถือ

---

## Key Features

- **Cobalt Editorial Commerce Design System**: พื้นหลังสีขาวบริสุทธิ์, ตัวอักษรสีดำคมชัด, สีเน้น Cobalt Blue (`#1F3FC3`), กรอบสี่เหลี่ยมคม (`0px`) ทั้งระบบ (ดูรายละเอียดใน [DESIGN.md](DESIGN.md))
- **Clean Scrollbar-Free UI**: ซ่อนแถบ Scrollbar ทุกหน้าโดยยังคงเลื่อนหน้าจอได้ปกติทุกเบราว์เซอร์
- **iOS-Inspired Motion System**: แถบโหลดเปลี่ยนหน้าสีม่วงด้านบน, Astro `<ClientRouter />` View Transitions + Spring Physics, Tactile Press Feedback และ Badge Bounce Animation
- **Mobile-First Responsive UX/UI**: Mobile Bottom Navigation Bar 5 เมนู + Category Bottom Sheet + Sticky Bottom Purchase Bar + Full-Screen Cart Sheet + Admin Mobile Drawer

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
