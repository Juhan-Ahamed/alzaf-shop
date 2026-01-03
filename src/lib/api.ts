import {
  ApiResponse,
  Banner,
  Category,
  Product,
  ProductListResponse,
} from "@/types";

const BASE_URL = "https://alzaf-frontend-2025.vercel.app/api";

export async function getBanners(): Promise<
  ApiResponse<{ banners: Banner[] }>
> {
  const res = await fetch(`${BASE_URL}/banners`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("Failed to fetch banners");
  return res.json();
}

export async function getCategories(): Promise<
  ApiResponse<{ categories: Category[] }>
> {
  const res = await fetch(`${BASE_URL}/categories`);
  if (!res.ok) throw new Error("Failed to fetch categories");
  return res.json();
}

export async function getProducts(
  queryString: string
): Promise<ApiResponse<ProductListResponse>> {
  
  const url = `${BASE_URL}/products${queryString ? `?${queryString}` : ""}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export async function getProductDetails(id: string): Promise<
  ApiResponse<{
    product: Product;
    category: Category;
    similarProducts: Product[];
  }>
> {
  const res = await fetch(`${BASE_URL}/products/${id}`, { cache: "no-store" });
  if (res.status === 404) throw new Error("404"); // Handled by notFound()
  if (!res.ok) throw new Error("500"); // Handled by error.tsx (Product ID 1 case)
  return res.json();
}
