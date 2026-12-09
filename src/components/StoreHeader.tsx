import { useEffect, useState } from "react";
import { CATEGORIES } from "../data/products";
import { fmt, getCart, removeCartItem, updateCartQty, type CartItem } from "../lib/cart";

export default function StoreHeader({ activeNav = "" }: { activeNav?: string }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [catSheetOpen, setCatSheetOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [badgeKey, setBadgeKey] = useState(0);
  const [toast, setToast] = useState<{ msg: string; type: string } | null>(null);

  useEffect(() => {
    const sync = () => {
      setCart(getCart());
      setBadgeKey((k) => k + 1);
    };
    const onOpen = () => setDrawerOpen(true);
    const onToast = (e: Event) => {
      const { message, type } = (e as CustomEvent).detail;
      setToast({ msg: message, type });
      setTimeout(() => setToast(null), 2400);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setDrawerOpen(false); setCatSheetOpen(false); }
    };

    sync();
    window.addEventListener("csmju:cart", sync);
    window.addEventListener("csmju:open-cart", onOpen);
    window.addEventListener("csmju:toast", onToast);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("csmju:cart", sync);
      window.removeEventListener("csmju:open-cart", onOpen);
      window.removeEventListener("csmju:toast", onToast);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen || catSheetOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen, catSheetOpen]);

  const totalCount = cart.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const productCats = CATEGORIES.filter((c) => c.image);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = search.trim() ? `/products?q=${encodeURIComponent(search.trim())}` : "/products";
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-[#171717] text-white text-[11px]">
        <div className="max-w-6xl mx-auto px-4 h-8 flex items-center justify-between">
          <span className="truncate">CSMJU SHOP — Computer Science, Maejo University</span>
          <span className="hidden sm:inline text-[#93C5FD]">CS MAEJO 30th Anniversary</span>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white border-b border-[#D9DDE5] sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 h-14 lg:h-16 flex items-center justify-between gap-3">
          <a href="/" className="flex items-center gap-3 min-w-0">
            <span className="text-lg sm:text-xl font-extrabold tracking-tight whitespace-nowrap">
              CSMJU <span className="text-[#1F3FC3]">SHOP</span>
            </span>
            <span className="hidden sm:block h-6 w-px bg-[#D1D5DB]" />
            <span className="hidden sm:block text-[10px] leading-tight font-semibold uppercase text-[#64748B]">
              COMPUTER SCIENCE<br />MAEJO UNIVERSITY
            </span>
          </a>

          <div className="flex items-center gap-1 sm:gap-3">
            {/* Desktop Search */}
            <form onSubmit={handleSearch} className="hidden lg:flex items-center border border-[#D9DDE5] bg-[#F8FAFC] focus-within:border-[#1F3FC3] focus-within:bg-white w-56">
              <input value={search} onChange={(e) => setSearch(e.target.value)} type="search" placeholder="ค้นหาสินค้า..." className="w-full bg-transparent px-3 py-1.5 text-sm focus:outline-none" />
            </form>

            {/* Mobile Search Toggle */}
            <button type="button" onClick={() => setSearchOpen(!searchOpen)} className="lg:hidden touch-target flex items-center justify-center p-2 hover:text-[#1F3FC3]" aria-label="ค้นหาสินค้า">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7" /><path strokeLinecap="square" d="M20 20l-3.5-3.5" /></svg>
            </button>

            <a href="/login" className="hidden lg:flex p-2 hover:text-[#1F3FC3]" title="เข้าสู่ระบบเจ้าหน้าที่" aria-label="เข้าสู่ระบบเจ้าหน้าที่">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="4" /><path strokeLinecap="square" d="M4 20c0-3.5 3.5-6 8-6s8 2.5 8 6" /></svg>
            </a>

            <button type="button" onClick={() => setDrawerOpen(true)} className="relative touch-target flex items-center justify-center p-2 hover:text-[#1F3FC3]" aria-label="ตะกร้าสินค้า">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="square" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h13M10 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z" /></svg>
              {totalCount > 0 && (
                <span key={badgeKey} className="badge-pop absolute top-1 right-1 min-w-[18px] h-[18px] px-1 bg-[#1F3FC3] text-white text-[10px] font-bold flex items-center justify-center">
                  {totalCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar Row */}
        {searchOpen && (
          <form onSubmit={handleSearch} className="lg:hidden px-4 py-2.5 border-t border-[#D9DDE5] bg-[#F8FAFC] flex gap-2">
            <input value={search} onChange={(e) => setSearch(e.target.value)} type="search" placeholder="ค้นหาสินค้า CS MAEJO..." className="editorial-input py-2 text-sm bg-white" autoFocus />
            <button type="submit" className="btn-cobalt px-4 text-xs whitespace-nowrap min-h-[44px]">ค้นหา</button>
          </form>
        )}

        {/* Desktop Category Nav */}
        <nav className="hidden lg:block border-t border-[#D9DDE5]">
          <div className="max-w-6xl mx-auto px-4 flex items-center justify-between gap-5">
            {CATEGORIES.map((c) => (
              <a key={c.key} href={c.href} className={`cat-nav-link ${activeNav === c.key ? "active" : ""}`}>{c.label}</a>
            ))}
          </div>
        </nav>
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <nav aria-label="เมนูหลักมือถือ" className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#D9DDE5] pb-safe">
        <div className="grid grid-cols-5 h-[58px]">
          <a href="/" className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold ${activeNav === "home" ? "text-[#1F3FC3]" : "text-[#64748B]"}`}>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="square" d="M3 10.5L12 3l9 7.5V21h-6v-6H9v6H3V10.5z" /></svg>
            <span>หน้าแรก</span>
          </a>
          <a href="/products" className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold ${activeNav === "all" ? "text-[#1F3FC3]" : "text-[#64748B]"}`}>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="square" d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z" /></svg>
            <span>สินค้า</span>
          </a>
          <button type="button" onClick={() => setCatSheetOpen(true)} className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold ${catSheetOpen ? "text-[#1F3FC3]" : "text-[#64748B]"}`}>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="square" d="M4 6h16M4 12h16M4 18h10" /></svg>
            <span>หมวดหมู่</span>
          </button>
          <button type="button" onClick={() => setDrawerOpen(true)} className="relative flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-[#64748B]">
            <div className="relative">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="square" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h13" /></svg>
              {totalCount > 0 && <span className="absolute -top-1.5 -right-2 min-w-[16px] h-[16px] px-1 bg-[#1F3FC3] text-white text-[9px] font-bold flex items-center justify-center">{totalCount}</span>}
            </div>
            <span>ตะกร้า</span>
          </button>
          <a href="/login" className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-[#64748B]">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="4" /><path strokeLinecap="square" d="M4 20c0-3.5 3.5-6 8-6s8 2.5 8 6" /></svg>
            <span>บัญชี</span>
          </a>
        </div>
      </nav>

      {/* Mobile Category Bottom Sheet */}
      {catSheetOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-slate-900/40 flex items-end" onClick={() => setCatSheetOpen(false)}>
          <div className="bg-white w-full border-t border-[#171717] p-5 pb-safe max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#D9DDE5]">
              <h2 className="text-sm font-extrabold uppercase tracking-wider">หมวดหมู่สินค้า</h2>
              <button type="button" onClick={() => setCatSheetOpen(false)} className="touch-target flex items-center justify-center text-xl">&times;</button>
            </div>
            <div className="grid grid-cols-2 gap-2.5 pb-4">
              {productCats.map((c) => (
                <a key={c.key} href={c.href} onClick={() => setCatSheetOpen(false)} className="border border-[#D9DDE5] p-2.5 flex items-center gap-3 active:scale-95 transition-transform">
                  <img src={c.image} alt={c.label} className="w-11 h-11 object-cover border border-[#D9DDE5] bg-[#F8FAFC] shrink-0" />
                  <span className="text-sm font-bold">{c.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer (Side Drawer on Desktop, Full-Screen Sheet on Mobile) */}
      <div
        onClick={() => setDrawerOpen(false)}
        className={`fixed inset-0 bg-slate-900/35 z-50 transition-opacity duration-300 ${drawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      />
      <aside
        aria-label="ตะกร้าสินค้า"
        style={{ transition: "transform 360ms cubic-bezier(0.22, 1, 0.36, 1)" }}
        className={`fixed top-0 right-0 bottom-0 w-full sm:max-w-[420px] bg-white sm:border-l border-[#D1D5DB] z-50 flex flex-col ${drawerOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="px-5 h-16 border-b border-[#D9DDE5] flex items-center justify-between shrink-0">
          <h2 className="text-base font-bold">ตะกร้าสินค้า ({totalCount})</h2>
          <button type="button" onClick={() => setDrawerOpen(false)} className="touch-target flex items-center justify-center text-2xl leading-none hover:text-[#1F3FC3]" aria-label="ปิด">&times;</button>
        </div>

        <div className="flex-1 overflow-y-auto px-5">
          {cart.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-sm font-bold text-[#171717] mb-1">ยังไม่มีสินค้าในตะกร้า</p>
              <p className="text-xs text-[#64748B] mb-5">เลือกชมของที่ระลึก CS MAEJO 30th Anniversary ได้เลย</p>
              <a href="/products" onClick={() => setDrawerOpen(false)} className="btn-outline inline-block px-5 py-2.5 text-xs">เลือกชมสินค้าทั้งหมด →</a>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.key} className="flex gap-3 py-4 border-b border-[#D9DDE5]">
                <img src={item.image} alt={item.name} className="w-[72px] h-[72px] object-cover border border-[#D9DDE5] bg-[#F8FAFC] shrink-0" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold truncate">{item.name}</h4>
                  <p className="text-xs text-[#64748B]">
                    {[item.selectedColor && `สี: ${item.selectedColor}`, item.selectedSize && `ขนาด: ${item.selectedSize}`].filter(Boolean).join(" · ")}
                  </p>
                  <p className="text-sm font-bold text-[#1F3FC3] mt-1">{fmt(item.price)} บาท</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="inline-flex items-center border border-[#D9DDE5]">
                      <button type="button" onClick={() => updateCartQty(item.key, -1)} className="w-9 h-9 text-sm hover:bg-[#F8FAFC]" aria-label="ลดจำนวน">−</button>
                      <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                      <button type="button" onClick={() => updateCartQty(item.key, 1)} className="w-9 h-9 text-sm hover:bg-[#F8FAFC]" aria-label="เพิ่มจำนวน">+</button>
                    </div>
                    <button type="button" onClick={() => removeCartItem(item.key)} className="p-2 text-[#64748B] hover:text-[#DC2626]" aria-label="ลบสินค้า">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="square" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-5 pb-safe border-t border-[#D9DDE5] shrink-0 space-y-2.5 bg-white">
          <div className="flex justify-between items-baseline mb-2">
            <span className="text-sm font-bold">ยอดรวม ({totalCount} ชิ้น)</span>
            <span className="text-xl font-extrabold text-[#1F3FC3]">{fmt(totalPrice)} บาท</span>
          </div>
          {cart.length > 0 && (
            <a href="/checkout" onClick={() => setDrawerOpen(false)} className="btn-cobalt w-full min-h-[44px] py-3 text-sm flex items-center justify-center gap-2">ดำเนินการสั่งซื้อ →</a>
          )}
          <button type="button" onClick={() => setDrawerOpen(false)} className="btn-outline w-full min-h-[44px] py-2.5 text-sm">เลือกซื้อสินค้าต่อ</button>
        </div>
      </aside>

      {/* Toast */}
      {toast && (
        <div role="status" aria-live="polite" className={`fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-[#171717] text-white px-5 py-3 text-xs sm:text-sm font-medium border-l-4 whitespace-nowrap ${toast.type === "error" ? "border-[#DC2626]" : "border-[#16A34A]"}`}>
          {toast.msg}
        </div>
      )}
    </>
  );
}
