import { useEffect, useState } from "react";
import { PRODUCTS } from "../data/products";

interface AdminProduct {
  id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  image: string;
}

const DEFAULT_ITEMS: AdminProduct[] = PRODUCTS.map((p) => ({
  id: `prod-${p.id}`, name: p.name, price: p.price, category: p.category, stock: p.stock, image: p.image,
}));

const CATS = ["เสื้อ", "กระเป๋า", "แก้ว", "หมวก", "ร่ม", "เข็มกลัด", "สมุด", "ปากกา"];

export default function AdminDashboard() {
  const [items, setItems] = useState<AdminProduct[]>(DEFAULT_ITEMS);
  const [editId, setEditId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("เสื้อ");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState("");
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [stockFilter, setStockFilter] = useState("all");
  const [delId, setDelId] = useState<string | null>(null);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 2200); };

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("csmju_admin_products") || "null");
      if (Array.isArray(saved) && saved.length) setItems(saved);
    } catch {}
  }, []);

  const persist = (next: AdminProduct[]) => {
    setItems(next);
    try { localStorage.setItem("csmju_admin_products", JSON.stringify(next)); } catch {}
  };

  const resetForm = () => { setEditId(null); setName(""); setPrice(""); setCategory("เสื้อ"); setStock(""); setImage(""); };

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = (ev) => setImage(String(ev.target?.result || ""));
    r.readAsDataURL(f);
  };

  const onSave = (e: React.FormEvent) => {
    e.preventDefault();
    const p = Number(price), s = Number(stock);
    if (!name.trim() || p < 0 || s < 0) return;
    if (editId) {
      persist(items.map((x) => (x.id === editId ? { ...x, name: name.trim(), price: p, category, stock: s, ...(image && { image }) } : x)));
      showToast("อัปเดตสินค้าเรียบร้อยแล้ว");
    } else {
      persist([{ id: `prod-${Date.now()}`, name: name.trim(), price: p, category, stock: s, image }, ...items]);
      showToast("เพิ่มสินค้าใหม่เรียบร้อยแล้ว");
    }
    resetForm();
  };

  const statusOf = (n: number) =>
    n <= 0 ? { key: "out", label: "หมดสต็อก", cls: "border-[#DC2626] text-[#DC2626] bg-red-50" }
    : n <= 15 ? { key: "low", label: "ใกล้หมด", cls: "border-[#F59E0B] text-[#B45309] bg-amber-50" }
    : { key: "in", label: "พร้อมจำหน่าย", cls: "border-[#16A34A] text-[#15803D] bg-green-50" };

  const filtered = items.filter((p) =>
    (!search || p.name.toLowerCase().includes(search.toLowerCase())) &&
    (catFilter === "all" || p.category === catFilter) &&
    (stockFilter === "all" || statusOf(p.stock).key === stockFilter)
  );

  const totalStock = items.reduce((s, p) => s + p.stock, 0);
  const lowCount = items.filter((p) => p.stock > 0 && p.stock <= 15).length;
  const outCount = items.filter((p) => p.stock <= 0).length;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      <aside className="hidden lg:flex lg:flex-col w-60 bg-[#0F172A] text-white shrink-0 sticky top-0 h-screen">
        <div className="px-5 h-16 border-b border-white/10 flex items-center font-extrabold text-base">
          CSMJU <span className="text-[#60A5FA] ml-1">ADMIN</span>
        </div>
        <nav className="flex-1 p-3 space-y-1 text-sm">
          <a href="#overview" className="block px-3 py-2 bg-[#1F3FC3] font-semibold">ภาพรวมสต็อก</a>
          <a href="#form" className="block px-3 py-2 text-slate-300 hover:bg-white/10">เพิ่ม / แก้ไขสินค้า</a>
          <a href="#table" className="block px-3 py-2 text-slate-300 hover:bg-white/10">รายการสินค้า</a>
          <a href="/" className="block px-3 py-2 text-slate-300 hover:bg-white/10 mt-4 pt-3 border-t border-white/10">← กลับหน้าร้านค้า</a>
        </nav>
        <div className="p-3 border-t border-white/10">
          <button type="button" onClick={() => setLogoutOpen(true)} className="w-full py-2 border border-white/25 text-xs font-semibold hover:bg-[#DC2626] hover:border-[#DC2626]">ออกจากระบบ</button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-[#D9DDE5] px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setMobileMenuOpen(true)} className="lg:hidden touch-target flex items-center justify-center -ml-2 text-lg" aria-label="เปิดเมนูผู้ดูแล">☰</button>
            <h1 className="text-base font-extrabold">จัดการสต็อกสินค้า</h1>
          </div>
          <div className="flex items-center gap-2">
            <a href="/" className="btn-subtle px-3 py-1.5 text-xs">ดูหน้าร้านค้า</a>
            <button type="button" onClick={() => setLogoutOpen(true)} className="lg:hidden btn-outline px-3 py-1.5 text-xs">ออก</button>
          </div>
        </header>

        {/* Mobile Admin Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-slate-900/45 flex" onClick={() => setMobileMenuOpen(false)}>
            <aside className="w-64 bg-[#0F172A] text-white h-full flex flex-col" onClick={(e) => e.stopPropagation()}>
              <div className="px-5 h-16 border-b border-white/10 flex items-center justify-between font-extrabold">
                <span>CSMJU <span className="text-[#60A5FA]">ADMIN</span></span>
                <button type="button" onClick={() => setMobileMenuOpen(false)} className="text-xl p-1">&times;</button>
              </div>
              <nav className="flex-1 p-3 space-y-1 text-sm">
                <a href="#overview" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2.5 bg-[#1F3FC3] font-semibold">ภาพรวมสต็อก</a>
                <a href="#form" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2.5 text-slate-300">เพิ่ม / แก้ไขสินค้า</a>
                <a href="#table" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2.5 text-slate-300">รายการสินค้า</a>
                <a href="/" className="block px-3 py-2.5 text-slate-300 mt-4 pt-3 border-t border-white/10">← กลับหน้าร้านค้า</a>
              </nav>
            </aside>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6 max-w-5xl w-full mx-auto space-y-6">
          <section id="overview" className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="border border-[#D9DDE5] p-4"><p className="text-[11px] font-bold text-[#64748B]">สินค้าทั้งหมด</p><p className="text-2xl font-extrabold mt-1">{items.length}</p></div>
            <div className="border border-[#D9DDE5] p-4"><p className="text-[11px] font-bold text-[#64748B]">สต็อกรวม</p><p className="text-2xl font-extrabold text-[#1F3FC3] mt-1">{totalStock.toLocaleString("th-TH")}</p></div>
            <div className="border border-[#D9DDE5] p-4"><p className="text-[11px] font-bold text-[#64748B]">ใกล้หมด (≤ 15)</p><p className="text-2xl font-extrabold text-[#F59E0B] mt-1">{lowCount}</p></div>
            <div className="border border-[#D9DDE5] p-4"><p className="text-[11px] font-bold text-[#64748B]">หมดสต็อก</p><p className="text-2xl font-extrabold text-[#DC2626] mt-1">{outCount}</p></div>
          </section>

          <section id="form" className="border border-[#D9DDE5] p-5 sm:p-6">
            <div className="flex justify-between items-center pb-2.5 mb-4 border-b border-[#171717]">
              <h2 className="text-sm font-extrabold uppercase">{editId ? "แก้ไขสินค้า" : "เพิ่มสินค้าใหม่"}</h2>
              {editId && <span className="text-xs font-bold px-2 py-0.5 bg-[#EEF2FF] text-[#1F3FC3] border border-[#1F3FC3]">โหมดแก้ไข</span>}
            </div>
            <form onSubmit={onSave} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="block text-xs font-bold mb-1">ชื่อสินค้า *</label><input value={name} onChange={(e) => setName(e.target.value)} className="editorial-input" required /></div>
              <div><label className="block text-xs font-bold mb-1">ราคา (บาท) *</label><input value={price} onChange={(e) => setPrice(e.target.value)} type="number" min="0" className="editorial-input" required /></div>
              <div>
                <label className="block text-xs font-bold mb-1">ประเภทสินค้า</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className="editorial-input">{CATS.map((c) => <option key={c}>{c}</option>)}</select>
              </div>
              <div><label className="block text-xs font-bold mb-1">จำนวนสต็อก *</label><input value={stock} onChange={(e) => setStock(e.target.value)} type="number" min="0" className="editorial-input" required /></div>
              <div className="md:col-span-2 flex items-center gap-3">
                <input type="file" accept="image/*" onChange={onFile} className="editorial-input text-sm flex-1" />
                {image && <img src={image} alt="preview" className="w-14 h-14 object-cover border border-[#D9DDE5]" />}
              </div>
              <div className="md:col-span-2 flex justify-end gap-2.5 pt-2 border-t border-[#D9DDE5]">
                <button type="button" onClick={resetForm} className="btn-outline px-5 py-2 text-xs">ล้างฟอร์ม</button>
                <button type="submit" className="btn-cobalt px-6 py-2 text-xs">{editId ? "อัปเดตสินค้า" : "บันทึกสินค้า"}</button>
              </div>
            </form>
          </section>

          <section id="table" className="border border-[#D9DDE5] p-5 sm:p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 mb-4 border-b border-[#171717]">
              <h2 className="text-sm font-extrabold uppercase">รายการสินค้าปัจจุบัน</h2>
              <div className="flex flex-wrap gap-2">
                <input value={search} onChange={(e) => setSearch(e.target.value)} type="search" placeholder="ค้นหา..." className="editorial-input py-1 text-xs w-40" />
                <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="editorial-input py-1 text-xs w-32">
                  <option value="all">ทุกหมวดหมู่</option>{CATS.map((c) => <option key={c}>{c}</option>)}
                </select>
                <select value={stockFilter} onChange={(e) => setStockFilter(e.target.value)} className="editorial-input py-1 text-xs w-32">
                  <option value="all">ทุกสถานะ</option><option value="in">พร้อมจำหน่าย</option><option value="low">ใกล้หมด</option><option value="out">หมดสต็อก</option>
                </select>
              </div>
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="min-w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#171717] bg-[#F8FAFC] text-left text-[11px] font-bold uppercase text-[#64748B]">
                    <th className="py-2.5 px-3">รูป</th><th className="py-2.5 px-3">ชื่อสินค้า</th><th className="py-2.5 px-3">หมวดหมู่</th>
                    <th className="py-2.5 px-3">ราคา</th><th className="py-2.5 px-3">สต็อก</th><th className="py-2.5 px-3">สถานะ</th><th className="py-2.5 px-3 text-right">จัดการ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D9DDE5]">
                  {filtered.map((p) => {
                    const b = statusOf(p.stock);
                    return (
                      <tr key={p.id} className="hover:bg-[#F8FAFC]">
                        <td className="py-2.5 px-3">{p.image ? <img src={p.image} alt={p.name} className="w-11 h-11 object-cover border border-[#D9DDE5]" /> : <div className="w-11 h-11 border border-[#D9DDE5] bg-[#F8FAFC]" />}</td>
                        <td className="py-2.5 px-3 font-bold">{p.name}</td>
                        <td className="py-2.5 px-3 text-[#64748B]">{p.category}</td>
                        <td className="py-2.5 px-3 font-bold text-[#1F3FC3]">{p.price.toLocaleString("th-TH")} ฿</td>
                        <td className="py-2.5 px-3 font-semibold">{p.stock}</td>
                        <td className="py-2.5 px-3"><span className={`px-2 py-0.5 text-[11px] font-bold border ${b.cls}`}>{b.label}</span></td>
                        <td className="py-2.5 px-3 text-right space-x-1.5 whitespace-nowrap">
                          <button type="button" onClick={() => { setEditId(p.id); setName(p.name); setPrice(String(p.price)); setCategory(p.category); setStock(String(p.stock)); setImage(p.image); document.getElementById("form")?.scrollIntoView({ behavior: "smooth" }); }} className="btn-subtle px-2.5 py-1 text-xs">แก้ไข</button>
                          <button type="button" onClick={() => setDelId(p.id)} className="border border-[#DC2626] text-[#DC2626] px-2.5 py-1 text-xs hover:bg-[#DC2626] hover:text-white">ลบ</button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Product Cards */}
            <div className="md:hidden space-y-3">
              {filtered.map((p) => {
                const b = statusOf(p.stock);
                return (
                  <div key={p.id} className="border border-[#D9DDE5] p-3.5 flex gap-3">
                    {p.image ? <img src={p.image} alt={p.name} className="w-16 h-16 object-cover border border-[#D9DDE5] shrink-0" /> : <div className="w-16 h-16 border border-[#D9DDE5] bg-[#F8FAFC] shrink-0" />}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-bold truncate">{p.name}</h3>
                        <span className={`px-1.5 py-0.5 text-[10px] font-bold border shrink-0 ${b.cls}`}>{b.label}</span>
                      </div>
                      <p className="text-xs text-[#64748B] mt-0.5">{p.category} · คงเหลือ {p.stock}</p>
                      <p className="text-sm font-extrabold text-[#1F3FC3] mt-1">{p.price.toLocaleString("th-TH")} บาท</p>
                      <div className="flex gap-2 mt-2.5">
                        <button type="button" onClick={() => { setEditId(p.id); setName(p.name); setPrice(String(p.price)); setCategory(p.category); setStock(String(p.stock)); setImage(p.image); document.getElementById("form")?.scrollIntoView({ behavior: "smooth" }); }} className="btn-subtle min-h-[40px] text-xs flex-1">แก้ไข</button>
                        <button type="button" onClick={() => setDelId(p.id)} className="border border-[#DC2626] text-[#DC2626] min-h-[40px] text-xs flex-1">ลบ</button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      </div>

      {delId && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#171717] w-full max-w-sm p-6">
            <h2 className="text-base font-extrabold mb-2">ยืนยันการลบสินค้า</h2>
            <p className="text-sm text-[#64748B] mb-5">คุณแน่ใจหรือไม่ที่ต้องการลบสินค้านี้?</p>
            <div className="grid grid-cols-2 gap-3">
              <button type="button" onClick={() => setDelId(null)} className="btn-outline py-2 text-xs">ยกเลิก</button>
              <button type="button" onClick={() => { persist(items.filter((x) => x.id !== delId)); setDelId(null); }} className="bg-[#DC2626] text-white font-semibold py-2 text-xs">ลบสินค้า</button>
            </div>
          </div>
        </div>
      )}

      {logoutOpen && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#171717] w-full max-w-sm p-6">
            <h2 className="text-base font-extrabold mb-2">ยืนยันการออกจากระบบ</h2>
            <p className="text-sm text-[#64748B] mb-5">ต้องการออกจากระบบผู้ดูแลหรือไม่?</p>
            <div className="grid grid-cols-2 gap-3">
              <button type="button" onClick={() => setLogoutOpen(false)} className="btn-outline py-2 text-xs">ยกเลิก</button>
              <a href="/login" className="btn-cobalt text-center py-2 text-xs">ออกจากระบบ</a>
            </div>
          </div>
        </div>
      )}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-[#171717] text-white px-5 py-3 text-sm font-medium border-l-4 border-[#16A34A]">
          {toast}
        </div>
      )}
    </div>
  );
}
