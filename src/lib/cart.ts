import { PRODUCTS, type Product } from "../data/products";

export interface CartItem {
  key: string;
  id: string;
  name: string;
  price: number;
  image: string;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
  maxStock: number;
}

const CART_KEY = "csmju_cart";

export const fmt = (n: number) => Number(n).toLocaleString("th-TH");

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveCart(cart: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  window.dispatchEvent(new CustomEvent("csmju:cart"));
}

export function notifyToast(message: string, type: "info" | "success" | "error" = "info") {
  window.dispatchEvent(new CustomEvent("csmju:toast", { detail: { message, type } }));
}

export function openCartDrawer() {
  window.dispatchEvent(new CustomEvent("csmju:open-cart"));
}

export function addToCart(product: Product, opts?: { color?: string; size?: string; quantity?: number }) {
  const color = opts?.color || product.colors[0] || "";
  const size = opts?.size || product.sizes[0] || "";
  const qty = Math.max(1, opts?.quantity || 1);
  const cart = getCart();
  const curTotal = cart.filter((i) => i.id === product.id).reduce((s, i) => s + i.quantity, 0);
  if (curTotal + qty > product.stock) {
    notifyToast(`คงเหลือสูงสุด ${product.stock} ${product.unit}`, "error");
    return false;
  }
  const key = `${product.id}__${color}__${size}`;
  const found = cart.find((i) => i.key === key);
  if (found) found.quantity += qty;
  else cart.push({ key, id: product.id, name: product.name, price: product.price, image: product.image, selectedColor: color, selectedSize: size, quantity: qty, maxStock: product.stock });
  saveCart(cart);
  notifyToast(`เพิ่ม "${product.name}" ลงตะกร้าแล้ว`, "success");
  openCartDrawer();
  return true;
}

export function updateCartQty(key: string, delta: number) {
  const cart = getCart();
  const idx = cart.findIndex((i) => i.key === key);
  if (idx < 0) return;
  const item = cart[idx];
  const max = PRODUCTS.find((p) => p.id === item.id)?.stock || item.maxStock;
  if (delta > 0 && cart.filter((i) => i.id === item.id).reduce((s, i) => s + i.quantity, 0) + delta > max) {
    notifyToast(`คงเหลือสูงสุด ${max} ชิ้น`, "error");
    return;
  }
  item.quantity += delta;
  if (item.quantity <= 0) cart.splice(idx, 1);
  saveCart(cart);
}

export function removeCartItem(key: string) {
  saveCart(getCart().filter((i) => i.key !== key));
}

export function clearCart() {
  saveCart([]);
}
