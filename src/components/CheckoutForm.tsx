import { useEffect, useState } from "react";
import { clearCart, fmt, getCart, notifyToast, openCartDrawer, type CartItem } from "../lib/cart";

export default function CheckoutForm() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [delivery, setDelivery] = useState<"delivery" | "pickup">("delivery");
  const [slipSrc, setSlipSrc] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const sync = () => setCart(getCart());
    sync();
    window.addEventListener("csmju:cart", sync);
    return () => window.removeEventListener("csmju:cart", sync);
  }, []);

  const totalCount = cart.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  const onSlipChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return setSlipSrc("");
    const r = new FileReader();
    r.onload = (ev) => setSlipSrc(String(ev.target?.result || ""));
    r.readAsDataURL(f);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cart.length) return notifyToast("กรุณาเพิ่มสินค้าลงตะกร้าก่อนสั่งซื้อ", "error");
    setConfirmOpen(true);
  };

  return (
    <>
      {/* Mobile Collapsible Order Summary */}
      <div className="lg:hidden mb-5 border border-[#D9DDE5] bg-[#F8FAFC]">
        <button type="button" onClick={() => setSummaryOpen(!summaryOpen)} className="w-full px-4 min-h-[48px] flex items-center justify-between text-xs font-extrabold">
          <span>สรุปรายการสั่งซื้อ ({totalCount} ชิ้น) {summaryOpen ? "▲" : "▼"}</span>
          <span className="text-base text-[#1F3FC3]">{fmt(totalPrice)} บาท</span>
        </button>
        {summaryOpen && (
          <div className="px-4 pb-4 border-t border-[#D9DDE5] divide-y divide-[#D9DDE5]">
            {cart.map((i) => (
              <div key={i.key} className="py-2 flex justify-between text-xs">
                <span className="truncate pr-2">{i.name} × {i.quantity}</span>
                <span className="font-bold shrink-0">{fmt(i.price * i.quantity)} ฿</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <form onSubmit={onSubmit} className="lg:col-span-7 border border-[#D9DDE5] p-6 space-y-5">
          <h2 className="text-xs font-extrabold uppercase tracking-wider pb-2 border-b border-[#D9DDE5]">1. ข้อมูลผู้สั่งซื้อ</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label className="block text-xs font-bold mb-1">ชื่อ *</label><input type="text" className="editorial-input" required /></div>
            <div><label className="block text-xs font-bold mb-1">นามสกุล *</label><input type="text" className="editorial-input" required /></div>
          </div>
          <div><label className="block text-xs font-bold mb-1">เบอร์โทรศัพท์ (10 หลัก) *</label><input type="tel" pattern="[0-9]{10}" placeholder="0812345678" className="editorial-input" required /></div>
          <div>
            <label className="block text-xs font-bold mb-1">
              {delivery === "pickup" ? "หมายเหตุเพิ่มเติม (รับสินค้าที่ชั้น 6 อาคาร 60 ปี คณะวิทยาศาสตร์)" : "ที่อยู่สำหรับจัดส่ง *"}
            </label>
            <textarea
              rows={delivery === "pickup" ? 2 : 3}
              className="editorial-input"
              placeholder={delivery === "pickup" ? "ระบุวัน/เวลาที่สะดวกเข้ามารับสินค้า (ไม่บังคับ)" : "บ้านเลขที่ ถนน ตำบล อำเภอ จังหวัด รหัสไปรษณีย์"}
              required={delivery === "delivery"}
            />
          </div>

          <h2 className="text-xs font-extrabold uppercase tracking-wider pt-2 pb-2 border-b border-[#D9DDE5]">2. การรับสินค้าและการชำระเงิน</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1.5">วิธีการรับสินค้า *</label>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <label className={`border px-3 py-2 flex items-center gap-2 cursor-pointer ${delivery === "delivery" ? "border-[#1F3FC3] bg-[#EEF2FF] font-semibold" : "border-[#D9DDE5]"}`}>
                  <input type="radio" name="delivery" value="delivery" checked={delivery === "delivery"} onChange={() => setDelivery("delivery")} className="accent-[#1F3FC3]" /> จัดส่ง
                </label>
                <label className={`border px-3 py-2 flex items-center gap-2 cursor-pointer ${delivery === "pickup" ? "border-[#1F3FC3] bg-[#EEF2FF] font-semibold" : "border-[#D9DDE5]"}`}>
                  <input type="radio" name="delivery" value="pickup" checked={delivery === "pickup"} onChange={() => setDelivery("pickup")} className="accent-[#1F3FC3]" /> รับเอง
                </label>
              </div>
            </div>
            <div><label className="block text-xs font-bold mb-1">วันที่สั่งซื้อ *</label><input type="date" defaultValue={new Date().toISOString().split("T")[0]} className="editorial-input" required /></div>
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">ช่องทางการชำระเงิน *</label>
            <select defaultValue="" className="editorial-input" required>
              <option value="" disabled>เลือกช่องทางการชำระเงิน</option>
              <option value="bank_transfer">โอนเงินผ่านธนาคาร</option>
              <option value="mobile_banking">โมบายแบงก์กิ้ง</option>
              <option value="qr_payment">QR Payment</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">อัปโหลดสลิปการชำระเงิน *</label>
            <input type="file" accept="image/*" onChange={onSlipChange} className="editorial-input text-sm" required />
            {slipSrc && <img src={slipSrc} alt="สลิป" className="mt-3 w-48 border border-[#D9DDE5]" />}
          </div>
          <button type="submit" className="btn-cobalt w-full py-3 text-sm">ยืนยันการสั่งซื้อ →</button>
        </form>

        <aside className="lg:col-span-5 border border-[#D9DDE5] bg-[#F8FAFC] p-6">
          <div className="flex justify-between items-center pb-2.5 mb-3 border-b border-[#171717]">
            <h2 className="text-xs font-extrabold uppercase tracking-wider">สรุปรายการสั่งซื้อ</h2>
            <button type="button" onClick={openCartDrawer} className="text-xs font-bold text-[#1F3FC3] hover:underline">แก้ไขตะกร้า</button>
          </div>
          <div className="divide-y divide-[#D9DDE5]">
            {cart.length === 0 ? (
              <p className="py-6 text-center text-xs text-[#64748B]">ยังไม่มีสินค้าในตะกร้า — <a href="/products" className="text-[#1F3FC3] font-bold">เลือกซื้อสินค้า</a></p>
            ) : (
              cart.map((i) => (
                <div key={i.key} className="py-2.5 flex gap-3 items-center">
                  <img src={i.image} alt={i.name} className="w-12 h-12 object-cover border border-[#D9DDE5] bg-white shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold truncate">{i.name}</p>
                    <p className="text-xs text-[#64748B]">{[i.selectedColor, i.selectedSize, `x${i.quantity}`].filter(Boolean).join(" · ")}</p>
                  </div>
                  <span className="text-sm font-bold">{fmt(i.price * i.quantity)} ฿</span>
                </div>
              ))
            )}
          </div>
          <div className="mt-4 pt-3 border-t border-[#171717] flex justify-between items-baseline">
            <span className="text-sm font-bold">ยอดรวม ({totalCount} ชิ้น)</span>
            <span className="text-xl font-extrabold text-[#1F3FC3]">{fmt(totalPrice)} บาท</span>
          </div>
        </aside>
      </div>

      {confirmOpen && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#171717] w-full max-w-sm p-6">
            <h2 className="text-lg font-extrabold mb-2">ยืนยันการสั่งซื้อ</h2>
            <p className="text-sm text-[#64748B] mb-5">คุณต้องการยืนยันและส่งคำสั่งซื้อนี้ใช่หรือไม่?</p>
            <div className="grid grid-cols-2 gap-3">
              <button type="button" onClick={() => setConfirmOpen(false)} className="btn-outline py-2 text-sm">ยกเลิก</button>
              <button type="button" disabled={submitting} onClick={() => { setSubmitting(true); setConfirmOpen(false); clearCart(); setSuccessOpen(true); }} className="btn-cobalt py-2.5 text-sm">
                {submitting ? "กำลังส่ง..." : "ยืนยัน"}
              </button>
            </div>
          </div>
        </div>
      )}

      {successOpen && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#171717] w-full max-w-sm p-6">
            <h2 className="text-lg font-extrabold text-[#16A34A] mb-2">ส่งคำสั่งซื้อสำเร็จ</h2>
            <p className="text-sm text-[#64748B] mb-5">ขอบคุณที่สนับสนุน CSMJU SHOP สาขาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยแม่โจ้</p>
            <a href="/" className="btn-cobalt block text-center w-full py-2 text-sm">กลับหน้าแรก</a>
          </div>
        </div>
      )}
    </>
  );
}
