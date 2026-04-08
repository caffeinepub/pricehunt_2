export interface RetailerPrice {
  name: string;
  price: number;
  currency: string;
  url: string;
  availability: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  rating: number;
  reviewCount: number;
  retailerPrices: RetailerPrice[];
}

export interface SearchResult {
  products: Product[];
  total: number;
  query: string;
  category: string | null;
}

export interface WishlistItem {
  productId: string;
  addedAt: number;
}

export interface WishlistResult {
  success: boolean;
  message: string;
}

export function getLowestPrice(product: Product): RetailerPrice | null {
  if (!product.retailerPrices || product.retailerPrices.length === 0)
    return null;
  return product.retailerPrices.reduce((min, r) =>
    r.price < min.price ? r : min,
  );
}

export function getHighestPrice(product: Product): RetailerPrice | null {
  if (!product.retailerPrices || product.retailerPrices.length === 0)
    return null;
  return product.retailerPrices.reduce((max, r) =>
    r.price > max.price ? r : max,
  );
}

export function formatPrice(price: number, currency = "INR"): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}
