export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  unit: string;
  image: string;
  colors: string[];
  sizes: string[];
  desc: string;
  material: string;
  sizing: string;
}

export const PRODUCTS: Product[] = [
  { id: "shrit", name: "เสื้อ CS MAEJO", category: "เสื้อ", price: 550, stock: 20, unit: "ตัว", image: "/CSMJU_SHOP/shrit.webp", colors: ["ขาว", "ดำ", "น้ำเงิน"], sizes: ["S", "M", "L", "XL"], desc: "เสื้อโปโล CS MAEJO รุ่นครบรอบ 30 ปี สาขาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยแม่โจ้ ผ้าคุณภาพสูง สวมใส่สบาย ระบายอากาศได้ดี", material: "ผ้าโพลีเอสเตอร์ผสมคอตตอน ปักโลโก้ CS MAEJO", sizing: "ขนาด S, M, L, XL ทรงมาตรฐาน ซักเครื่องได้" },
  { id: "bag", name: "กระเป๋า CS MAEJO", category: "กระเป๋า", price: 450, stock: 35, unit: "ใบ", image: "/CSMJU_SHOP/bag.webp", colors: ["ขาว", "ดำ", "น้ำเงิน"], sizes: [], desc: "กระเป๋าผ้าแคนวาส CS MAEJO รุ่นครบรอบ 30 ปี ทนทาน จุของได้มาก เหมาะสำหรับใช้งานในชีวิตประจำวัน", material: "ผ้าแคนวาสหนาอย่างดี เย็บตะเข็บเสริมความแข็งแรง", sizing: "รองรับเอกสาร A4 และโน้ตบุ๊ก" },
  { id: "glass", name: "แก้วน้ำ CS MAEJO", category: "แก้ว", price: 100, stock: 50, unit: "ใบ", image: "/CSMJU_SHOP/glass.webp", colors: ["ขาว", "ดำ", "น้ำเงิน"], sizes: [], desc: "แก้วน้ำที่ระลึก CS MAEJO ครบรอบ 30 ปี ดีไซน์เรียบหรู สกรีนโลโก้คมชัด เหมาะสำหรับใช้งานหรือสะสม", material: "แก้วใสคุณภาพดี สกรีนลาย CS MAEJO est 1995s", sizing: "ขนาดกะทัดรัด จับถนัดมือ" },
  { id: "hat", name: "หมวก CS MAEJO", category: "หมวก", price: 450, stock: 40, unit: "ใบ", image: "/CSMJU_SHOP/hat.webp", colors: ["ขาว", "ดำ", "น้ำเงิน"], sizes: [], desc: "หมวกแก๊ป CS MAEJO ปักลาย CS MAEJO est 1995s ทรงสวย ใส่สบาย กันแดดได้ดี", material: "ผ้าคอตตอนทวิลคุณภาพสูง ปักด้ายสีน้ำเงินโคบอลต์", sizing: "ฟรีไซซ์ (Free Size) พร้อมสายปรับระดับด้านหลัง" },
  { id: "um", name: "ร่ม CS MAEJO", category: "ร่ม", price: 300, stock: 15, unit: "คัน", image: "/CSMJU_SHOP/um.webp", colors: ["ขาว", "ดำ", "น้ำเงิน"], sizes: [], desc: "ร่ม CS MAEJO โครงสร้างแข็งแรง ทนลมและฝน พิมพ์สัญลักษณ์สาขาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยแม่โจ้", material: "ผ้าร่มกันน้ำและกันรังสี UV โครงโลหะแข็งแรง", sizing: "ขนาดมาตรฐาน กางง่าย พกพาสะดวก" },
  { id: "pin", name: "เข็มกลัด CS MAEJO", category: "เข็มกลัด", price: 150, stock: 100, unit: "ชิ้น", image: "/CSMJU_SHOP/pin.webp", colors: ["ขาว", "ดำ", "น้ำเงิน"], sizes: [], desc: "เข็มกลัดที่ระลึก CS MAEJO ทรงโล่คลาสสิก ประดับเสื้อ กระเป๋า หรือเก็บสะสม", material: "โลหะเคลือบสีลงยาคุณภาพดี พร้อมตัวล็อกแน่นหนา", sizing: "ขนาดกะทัดรัด น้ำหนักเบา" },
  { id: "book", name: "สมุดโน้ต CS MAEJO", category: "สมุด", price: 90, stock: 60, unit: "เล่ม", image: "/CSMJU_SHOP/book.webp", colors: ["ขาว", "ดำ", "น้ำเงิน"], sizes: [], desc: "สมุดโน้ต CS MAEJO ปกมินิมอล ครบรอบ 30 ปี กระดาษถนอมสายตา เขียนลื่น", material: "ปกแข็งพิมพ์ลาย CS MAEJO กระดาษคุณภาพดี", sizing: "ขนาดพกพาสะดวก เปิดกางเขียนได้เรียบ" },
  { id: "pen", name: "ปากกา CS MAEJO", category: "ปากกา", price: 50, stock: 200, unit: "ด้าม", image: "/CSMJU_SHOP/pen.webp", colors: ["ดำ", "น้ำเงิน", "แดง"], sizes: [], desc: "ปากกา CS MAEJO พิมพ์ชื่อสาขาวิทยาการคอมพิวเตอร์ เขียนลื่น หมึกแห้งไว", material: "ตัวด้ามแข็งแรง จับถนัดมือ หัวปากกาเขียนลื่น", sizing: "มี 3 สีหมึก: ดำ, น้ำเงิน, แดง" },
];

export const CATEGORIES = [
  { label: "หน้าแรก", href: "/", key: "home" },
  { label: "สินค้าทั้งหมด", href: "/products", key: "all" },
  { label: "เสื้อ", href: "/product/shrit", key: "shrit", image: "/CSMJU_SHOP/shrit.webp" },
  { label: "กระเป๋า", href: "/product/bag", key: "bag", image: "/CSMJU_SHOP/bag.webp" },
  { label: "แก้ว", href: "/product/glass", key: "glass", image: "/CSMJU_SHOP/glass.webp" },
  { label: "หมวก", href: "/product/hat", key: "hat", image: "/CSMJU_SHOP/hat.webp" },
  { label: "ร่ม", href: "/product/um", key: "um", image: "/CSMJU_SHOP/um.webp" },
  { label: "เข็มกลัด", href: "/product/pin", key: "pin", image: "/CSMJU_SHOP/pin.webp" },
  { label: "สมุด", href: "/product/book", key: "book", image: "/CSMJU_SHOP/book.webp" },
  { label: "ปากกา", href: "/product/pen", key: "pen", image: "/CSMJU_SHOP/pen.webp" },
];
