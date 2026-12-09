import { useState } from "react";
import type { Product } from "../data/products";
import { addToCart, fmt, notifyToast } from "../lib/cart";

export default function ProductDetail({ product }: { product: Product }) {
  const [color, setColor] = useState(product.colors[0] || "");
  const [size, setSize] = useState(product.sizes[0] || "");
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"desc" | "material" | "sizing">("desc");
  const [zoomed, setZoomed] = useState(false);

  return (
    <>
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-[#D9DDE5]">
      <button type="button" onClick={() => setZoomed(true)} className="lg:col-span-6 border border-[#D9DDE5] bg-[#F8FAFC] aspect-square overflow-hidden relative group text-left cursor-zoom-in">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        <span className="absolute bottom-3 right-3 bg-white/95 border border-[#D9DDE5] px-2.5 py-1 text-[11px] font-semibold text-[#171717]">คลิกเพื่อขยาย</span>
      </button>

      <div className="lg:col-span-6 flex flex-col">
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#1F3FC3] mb-1">CS MAEJO 30TH ANNIVERSARY</p>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{product.name}</h1>

        <div className="mt-3 pb-4 border-b border-[#D9DDE5] flex items-baseline justify-between">
          <span className="text-2xl font-extrabold text-[#1F3FC3]">{fmt(product.price)} บาท</span>
          <span className="text-xs font-bold px-2.5 py-0.5 border border-[#16A34A] text-[#16A34A]">คงเหลือ {product.stock} {product.unit}</span>
        </div>

        <p className="text-sm text-[#64748B] leading-relaxed mt-4">{product.desc}</p>

        {product.colors.length > 0 && (
          <div className="mt-5">
            <p className="text-xs font-bold mb-2">สี: <span className="text-[#1F3FC3]">{color}</span></p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button key={c} type="button" onClick={() => setColor(c)} className={`variant-btn ${color === c ? "selected" : ""}`}>{c}</button>
              ))}
            </div>
          </div>
        )}

        {product.sizes.length > 0 && (
          <div className="mt-4">
            <p className="text-xs font-bold mb-2">ขนาด: <span className="text-[#1F3FC3]">{size}</span></p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button key={s} type="button" onClick={() => setSize(s)} className={`variant-btn min-w-[44px] ${size === s ? "selected" : ""}`}>{s}</button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 flex gap-3">
          <div className="inline-flex items-center border border-[#D9DDE5]">
            <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-10 h-11 hover:bg-[#F8FAFC]">−</button>
            <span className="w-10 text-center text-sm font-bold">{qty}</span>
            <button type="button" onClick={() => qty < product.stock ? setQty(qty + 1) : notifyToast(`คงเหลือสูงสุด ${product.stock} ${product.unit}`, "error")} className="w-10 h-11 hover:bg-[#F8FAFC]">+</button>
          </div>
          <button type="button" onClick={() => addToCart(product, { color, size, quantity: qty })} className="btn-cobalt flex-1 h-11 text-sm">
            เพิ่มลงตะกร้า →
          </button>
          <button type="button" onClick={() => { if (addToCart(product, { color, size, quantity: qty })) window.location.href = "/checkout"; }} className="btn-outline px-4 h-11 text-sm whitespace-nowrap">
            ซื้อเลย
          </button>
        </div>

        <div className="mt-7 pt-5 border-t border-[#D9DDE5]">
          <div className="flex gap-5 border-b border-[#D9DDE5] text-xs font-bold">
            {([["desc", "รายละเอียดสินค้า"], ["material", "วัสดุ"], ["sizing", "ขนาดและการใช้งาน"]] as const).map(([k, lbl]) => (
              <button key={k} type="button" onClick={() => setTab(k)} className={`pb-2 border-b-2 ${tab === k ? "border-[#1F3FC3] text-[#1F3FC3]" : "border-transparent text-[#64748B]"}`}>
                {lbl}
              </button>
            ))}
          </div>
          <p className="pt-3 text-sm text-[#64748B] leading-relaxed">{product[tab]}</p>
        </div>
      </div>
    </div>

    {zoomed && (
      <div onClick={() => setZoomed(false)} className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 cursor-zoom-out">
        <img src={product.image} alt={product.name} className="max-w-2xl max-h-[85vh] object-contain bg-white border border-white/20" />
      </div>
    )}

    {/* Mobile Sticky Purchase Bar (positioned cleanly above Bottom Navigation) */}
    <div className="lg:hidden fixed bottom-[58px] inset-x-0 z-30 bg-white border-t border-[#171717] px-4 py-2.5 flex items-center gap-2.5">
      <div className="shrink-0">
        <p className="text-[10px] text-[#64748B] leading-none">ราคา</p>
        <p className="text-base font-extrabold text-[#1F3FC3] leading-tight">{fmt(product.price * qty)} ฿</p>
      </div>
      <button type="button" onClick={() => addToCart(product, { color, size, quantity: qty })} className="btn-cobalt flex-1 min-h-[44px] text-xs px-3">
        เพิ่มลงตะกร้า
      </button>
      <button type="button" onClick={() => { if (addToCart(product, { color, size, quantity: qty })) window.location.href = "/checkout"; }} className="btn-outline min-h-[44px] text-xs px-3.5 whitespace-nowrap">
        ซื้อเลย
      </button>
    </div>
    </>
  );
}
