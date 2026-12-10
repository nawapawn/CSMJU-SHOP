import { useState } from "react";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      return setError("กรุณากรอกชื่อผู้ใช้และรหัสผ่านให้ครบถ้วน");
    }
    setError("");
    setLoading(true);
    setTimeout(() => { window.location.href = "/admin"; }, 300);
  };

  return (
    <div className="max-w-3xl mx-auto border border-[#171717] grid grid-cols-1 md:grid-cols-12">
      <div className="md:col-span-5 bg-[#F8FAFC] border-b md:border-b-0 md:border-r border-[#D9DDE5] p-8 flex flex-col justify-between items-center text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1F3FC3] self-start">ADMIN PORTAL</p>
        <img src="/CSMJU_SHOP/login.webp" alt="CSMJU Shop" className="w-40 object-contain my-6" />
        <p className="text-xs text-[#64748B]">ระบบจัดการคลังสินค้า CSMJU SHOP</p>
      </div>

      <div className="md:col-span-7 p-8 sm:p-10">
        <h1 className="text-2xl font-extrabold pb-3 mb-5 border-b border-[#D9DDE5]">เข้าสู่ระบบ Admin</h1>
        {error && <div className="mb-4 p-2.5 border border-[#DC2626] bg-red-50 text-xs text-[#DC2626]">{error}</div>}
        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          <div>
            <label className="block text-xs font-bold mb-1">ชื่อผู้ใช้</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)} type="text" className="editorial-input" placeholder="กรอกชื่อผู้ใช้" required />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">รหัสผ่าน</label>
            <div className="relative">
              <input value={password} onChange={(e) => setPassword(e.target.value)} type={showPw ? "text" : "password"} className="editorial-input pr-14" placeholder="กรอกรหัสผ่าน" required />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-0 top-0 bottom-0 px-3 text-xs font-semibold text-[#64748B] border-l border-[#D9DDE5]">
                {showPw ? "ซ่อน" : "แสดง"}
              </button>
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn-cobalt w-full py-2.5 text-sm">
            {loading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ →"}
          </button>
        </form>
        <p className="mt-6 pt-4 border-t border-[#D9DDE5] text-center text-xs text-[#64748B]">
          <a href="/" className="font-bold text-[#1F3FC3] hover:underline">← กลับไปหน้าร้านค้า CSMJU SHOP</a>
        </p>
      </div>
    </div>
  );
}
