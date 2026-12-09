import { useEffect, useMemo, useState } from "react";
import { PRODUCTS } from "../data/products";
import ProductCard from "./ProductCard";

export default function ProductGrid() {
  const categories = ["ทั้งหมด", ...Array.from(new Set(PRODUCTS.map((p) => p.category)))];
  const [activeCat, setActiveCat] = useState("ทั้งหมด");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    if (q) setQuery(q);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter(
      (p) => (activeCat === "ทั้งหมด" || p.category === activeCat) && (!q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
    );
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "stock-desc") list.sort((a, b) => b.stock - a.stock);
    return list;
  }, [activeCat, query, sort]);

  return (
    <>
      <div className="pb-4 mb-5 border-b border-[#171717] flex items-end justify-between gap-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">สินค้าทั้งหมด</h1>
        <span className="text-xs text-[#64748B]">แสดง <strong className="text-[#171717]">{filtered.length}</strong> รายการ</span>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-6 pb-5 border-b border-[#D9DDE5]">
        <div className="flex overflow-x-auto no-scrollbar gap-1.5 pb-1 lg:pb-0 lg:flex-wrap">
          {categories.map((c) => (
            <button key={c} type="button" onClick={() => setActiveCat(c)} className={`variant-btn shrink-0 min-h-[40px] px-3.5 text-xs ${activeCat === c ? "selected" : ""}`}>{c}</button>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <input value={query} onChange={(e) => setQuery(e.target.value)} type="search" placeholder="ค้นหาชื่อสินค้า..." className="editorial-input sm:w-52 min-h-[44px] text-sm" />
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="editorial-input sm:w-44 min-h-[44px] text-sm">
            <option value="default">เรียงตาม: แนะนำ</option>
            <option value="price-asc">ราคา: ต่ำ → สูง</option>
            <option value="price-desc">ราคา: สูง → ต่ำ</option>
            <option value="stock-desc">สต็อก: มาก → น้อย</option>
          </select>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <div className="py-14 text-center border border-[#D9DDE5] bg-[#F8FAFC]">
          <p className="text-sm font-bold mb-2">ไม่พบสินค้าที่ตรงกับการค้นหา</p>
          <button type="button" onClick={() => { setActiveCat("ทั้งหมด"); setQuery(""); setSort("default"); }} className="btn-outline px-4 py-1.5 text-xs">ล้างตัวกรอง</button>
        </div>
      )}
    </>
  );
}
