import type { Product } from "../data/products";
import { addToCart, fmt } from "../lib/cart";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card group flex flex-col">
      <a href={`/product/${product.id}`} className="block aspect-[4/3] bg-[#F8FAFC] overflow-hidden border-b border-[#D9DDE5]">
        <img src={product.image} alt={product.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
      </a>
      <div className="p-3.5 flex items-end justify-between gap-2 flex-1">
        <div className="min-w-0">
          <a href={`/product/${product.id}`} className="block text-sm font-bold group-hover:text-[#1F3FC3] truncate">
            {product.name}
          </a>
          <p className="text-sm font-extrabold mt-0.5">{fmt(product.price)} บาท</p>
          <p className="text-[11px] font-medium text-[#DC2626]">คงเหลือ: {product.stock} {product.unit}</p>
        </div>
        <button
          type="button"
          onClick={() => addToCart(product)}
          className="btn-cobalt w-9 h-9 flex items-center justify-center shrink-0"
          aria-label={`เพิ่ม ${product.name} ลงตะกร้า`}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="square" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h13M10 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z" />
          </svg>
        </button>
      </div>
    </article>
  );
}
