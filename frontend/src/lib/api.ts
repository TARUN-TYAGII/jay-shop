const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export interface Category {
  id: number;
  name: string;
  slug: string;
  image: string | null;
  created_at: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  discount_price: number | null;
  image: string | null;
  category_id: number;
  category_name?: string;
  category_slug?: string;
  in_stock: number;
  created_at: string;
}

async function fetchJSON<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, { ...options, cache: "no-store" });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed: ${res.status}`);
  }
  return res.json();
}

export async function getCategories(): Promise<Category[]> {
  return fetchJSON<Category[]>(`${API_BASE}/categories`);
}

export async function getProducts(params?: {
  search?: string;
  sort?: string;
  category?: string;
}): Promise<Product[]> {
  const sp = new URLSearchParams();
  if (params?.search) sp.set("search", params.search);
  if (params?.sort) sp.set("sort", params.sort);
  if (params?.category) sp.set("category", params.category);
  const qs = sp.toString();
  return fetchJSON<Product[]>(`${API_BASE}/products${qs ? `?${qs}` : ""}`);
}

export async function getProduct(slug: string): Promise<Product> {
  return fetchJSON<Product>(`${API_BASE}/products/${slug}`);
}

export async function adminLogin(username: string, password: string) {
  return fetchJSON<{ token: string; username: string }>(`${API_BASE}/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
}

export async function adminGetProducts(token: string): Promise<Product[]> {
  return fetchJSON<Product[]>(`${API_BASE}/admin/products`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function adminCreateProduct(token: string, data: Record<string, unknown>) {
  return fetchJSON<Product>(`${API_BASE}/admin/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(data),
  });
}

export async function adminUpdateProduct(token: string, id: number, data: Record<string, unknown>) {
  return fetchJSON<Product>(`${API_BASE}/admin/products/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(data),
  });
}

export async function adminDeleteProduct(token: string, id: number) {
  return fetchJSON<{ message: string }>(`${API_BASE}/admin/products/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function adminGetCategories(token: string): Promise<Category[]> {
  return fetchJSON<Category[]>(`${API_BASE}/admin/categories`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function adminCreateCategory(token: string, data: { name: string; image?: string }) {
  return fetchJSON<Category>(`${API_BASE}/admin/categories`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(data),
  });
}

export async function adminDeleteCategory(token: string, id: number) {
  return fetchJSON<{ message: string }>(`${API_BASE}/admin/categories/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function adminUploadImage(token: string, file: File) {
  const formData = new FormData();
  formData.append("image", file);
  return fetchJSON<{ filename: string; url: string }>(`${API_BASE}/admin/upload`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
}

export function getImageUrl(path: string | null): string {
  if (!path) return "/placeholder-book.svg";
  if (path.startsWith("http")) return path;
  const base = process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") || "http://localhost:5000";
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
