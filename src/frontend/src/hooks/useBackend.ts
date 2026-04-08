import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Product, SearchResult, WishlistItem } from "../types";

// Mock data for demo purposes — backend bindgen is empty, so we simulate the API
const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Sony WH-1000XM5 Noise Cancelling Headphones",
    category: "Electronics",
    description:
      "Industry-leading noise cancellation with exceptional sound quality.",
    image: "/assets/generated/headphones.jpg",
    rating: 4.7,
    reviewCount: 12847,
    retailerPrices: [
      {
        name: "Amazon",
        price: 26990,
        currency: "INR",
        url: "#",
        availability: "In Stock",
      },
      {
        name: "Flipkart",
        price: 27999,
        currency: "INR",
        url: "#",
        availability: "In Stock",
      },
      {
        name: "Croma",
        price: 29990,
        currency: "INR",
        url: "#",
        availability: "In Stock",
      },
      {
        name: "Reliance Digital",
        price: 28490,
        currency: "INR",
        url: "#",
        availability: "In Stock",
      },
    ],
  },
  {
    id: "2",
    name: "Samsung Galaxy S24 Ultra",
    category: "Electronics",
    description: "The most powerful Galaxy smartphone with built-in S Pen.",
    image: "/assets/generated/smartphone.jpg",
    rating: 4.6,
    reviewCount: 8923,
    retailerPrices: [
      {
        name: "Amazon",
        price: 112999,
        currency: "INR",
        url: "#",
        availability: "In Stock",
      },
      {
        name: "Flipkart",
        price: 114999,
        currency: "INR",
        url: "#",
        availability: "In Stock",
      },
      {
        name: "Samsung Store",
        price: 119999,
        currency: "INR",
        url: "#",
        availability: "In Stock",
      },
      {
        name: "Croma",
        price: 115999,
        currency: "INR",
        url: "#",
        availability: "In Stock",
      },
      {
        name: "Reliance Digital",
        price: 116490,
        currency: "INR",
        url: "#",
        availability: "Limited Stock",
      },
    ],
  },
  {
    id: "3",
    name: "Instant Pot Duo 7-in-1 Electric Pressure Cooker",
    category: "Appliances",
    description: "Versatile 7-in-1 multi-use programmable cooker.",
    image: "/assets/generated/pressure-cooker.jpg",
    rating: 4.8,
    reviewCount: 34201,
    retailerPrices: [
      {
        name: "Amazon",
        price: 8999,
        currency: "INR",
        url: "#",
        availability: "In Stock",
      },
      {
        name: "Flipkart",
        price: 9499,
        currency: "INR",
        url: "#",
        availability: "In Stock",
      },
      {
        name: "Meesho",
        price: 8799,
        currency: "INR",
        url: "#",
        availability: "In Stock",
      },
    ],
  },
  {
    id: "4",
    name: "Adidas Ultraboost 22 Running Shoes",
    category: "Clothing",
    description: "Experience incredible energy return with Boost cushioning.",
    image: "/assets/generated/running-shoes.jpg",
    rating: 4.5,
    reviewCount: 5621,
    retailerPrices: [
      {
        name: "Adidas",
        price: 17999,
        currency: "INR",
        url: "#",
        availability: "In Stock",
      },
      {
        name: "Amazon",
        price: 16999,
        currency: "INR",
        url: "#",
        availability: "In Stock",
      },
      {
        name: "Myntra",
        price: 15999,
        currency: "INR",
        url: "#",
        availability: "In Stock",
      },
      {
        name: "Flipkart",
        price: 16499,
        currency: "INR",
        url: "#",
        availability: "In Stock",
      },
    ],
  },
  {
    id: "5",
    name: "Apple MacBook Air M2",
    category: "Electronics",
    description: "Supercharged by M2 chip with a strikingly thin design.",
    image: "/assets/generated/laptop.jpg",
    rating: 4.8,
    reviewCount: 7234,
    retailerPrices: [
      {
        name: "Apple Store",
        price: 114900,
        currency: "INR",
        url: "#",
        availability: "In Stock",
      },
      {
        name: "Amazon",
        price: 112999,
        currency: "INR",
        url: "#",
        availability: "In Stock",
      },
      {
        name: "Flipkart",
        price: 113499,
        currency: "INR",
        url: "#",
        availability: "In Stock",
      },
      {
        name: "Croma",
        price: 115490,
        currency: "INR",
        url: "#",
        availability: "In Stock",
      },
    ],
  },
  {
    id: "6",
    name: "Atomic Habits by James Clear",
    category: "Books",
    description:
      "An easy and proven way to build good habits and break bad ones.",
    image: "/assets/generated/book.jpg",
    rating: 4.9,
    reviewCount: 98412,
    retailerPrices: [
      {
        name: "Amazon",
        price: 499,
        currency: "INR",
        url: "#",
        availability: "In Stock",
      },
      {
        name: "Flipkart",
        price: 449,
        currency: "INR",
        url: "#",
        availability: "In Stock",
      },
      {
        name: "Crossword",
        price: 599,
        currency: "INR",
        url: "#",
        availability: "In Stock",
      },
    ],
  },
];

const MOCK_CATEGORIES = [
  "Electronics",
  "Appliances",
  "Clothing",
  "Home & Kitchen",
  "Books",
];

function filterProducts(
  products: Product[],
  query: string,
  category?: string,
): Product[] {
  return products.filter((p) => {
    const matchesQuery =
      !query ||
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = !category || p.category === category;
    return matchesQuery && matchesCategory;
  });
}

export function useSearchProducts(query: string, category?: string) {
  return useQuery<SearchResult>({
    queryKey: ["products", "search", query, category],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 400));
      const products = filterProducts(MOCK_PRODUCTS, query, category);
      return {
        products,
        total: products.length,
        query,
        category: category ?? null,
      };
    },
    enabled: true,
    staleTime: 30_000,
  });
}

export function useProduct(id: string) {
  return useQuery<Product | null>({
    queryKey: ["product", id],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 300));
      return MOCK_PRODUCTS.find((p) => p.id === id) ?? null;
    },
    enabled: !!id,
  });
}

export function useCategories() {
  return useQuery<string[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 200));
      return MOCK_CATEGORIES;
    },
    staleTime: 60_000,
  });
}

// Wishlist — stored in memory for this session (in a real app, backed by canister)
const wishlistStore = new Set<string>();

export function useWishlist(isAuthenticated: boolean) {
  return useQuery<WishlistItem[]>({
    queryKey: ["wishlist"],
    queryFn: async () => {
      return Array.from(wishlistStore).map((id) => ({
        productId: id,
        addedAt: Date.now(),
      }));
    },
    enabled: isAuthenticated,
    staleTime: 5_000,
  });
}

export function useIsInWishlist(productId: string, isAuthenticated: boolean) {
  return useQuery<boolean>({
    queryKey: ["wishlist", "check", productId],
    queryFn: async () => wishlistStore.has(productId),
    enabled: isAuthenticated && !!productId,
  });
}

export function useAddToWishlist() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (productId: string) => {
      wishlistStore.add(productId);
      return { success: true, message: "Added to wishlist" };
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["wishlist"] });
    },
  });
}

export function useRemoveFromWishlist() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (productId: string) => {
      wishlistStore.delete(productId);
      return { success: true, message: "Removed from wishlist" };
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["wishlist"] });
    },
  });
}

export function useFeaturedProducts() {
  return useQuery<Product[]>({
    queryKey: ["products", "featured"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 300));
      return MOCK_PRODUCTS.slice(0, 6);
    },
    staleTime: 60_000,
  });
}
