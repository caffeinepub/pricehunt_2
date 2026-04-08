import type { backendInterface } from "../backend";
import { AvailabilityStatus, UserRole } from "../backend";

export const mockBackend: backendInterface = {
  _initializeAccessControl: async () => undefined,
  addToWishlist: async (_productId) => ({ __kind__: "ok", ok: null }),
  assignCallerUserRole: async (_user, _role) => undefined,
  getCallerUserRole: async () => UserRole.user,
  getCategories: async () => [
    "Electronics",
    "Fashion",
    "Home & Kitchen",
    "Sports",
    "Books",
    "Groceries",
  ],
  getProduct: async (id) => ({
    id,
    name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    description:
      "Industry-leading noise cancellation with Auto NC Optimizer. Up to 30-hour battery life with quick charge. Crystal clear hands-free calling.",
    imageUrl:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    category: "Electronics",
    rating: 4.7,
    retailerPrices: [
      {
        retailerName: "Amazon",
        price: BigInt(24990),
        currency: "INR",
        availability: AvailabilityStatus.inStock,
        productUrl: "https://amazon.in",
      },
      {
        retailerName: "Flipkart",
        price: BigInt(26999),
        currency: "INR",
        availability: AvailabilityStatus.inStock,
        productUrl: "https://flipkart.com",
      },
      {
        retailerName: "Croma",
        price: BigInt(28500),
        currency: "INR",
        availability: AvailabilityStatus.limitedStock,
        productUrl: "https://croma.com",
      },
      {
        retailerName: "Reliance Digital",
        price: BigInt(27999),
        currency: "INR",
        availability: AvailabilityStatus.inStock,
        productUrl: "https://reliancedigital.in",
      },
    ],
  }),
  getWishlist: async () => [
    { productId: BigInt(1), addedAt: BigInt(Date.now()) },
    { productId: BigInt(2), addedAt: BigInt(Date.now() - 86400000) },
  ],
  isCallerAdmin: async () => false,
  isInWishlist: async (_productId) => false,
  removeFromWishlist: async (_productId) => ({ __kind__: "ok", ok: null }),
  searchProducts: async (_request) => [
    {
      id: BigInt(1),
      name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
      imageUrl:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
      category: "Electronics",
      rating: 4.7,
      retailerPrices: [
        {
          retailerName: "Amazon",
          price: BigInt(24990),
          currency: "INR",
          availability: AvailabilityStatus.inStock,
          productUrl: "https://amazon.in",
        },
        {
          retailerName: "Flipkart",
          price: BigInt(26999),
          currency: "INR",
          availability: AvailabilityStatus.inStock,
          productUrl: "https://flipkart.com",
        },
        {
          retailerName: "Croma",
          price: BigInt(28500),
          currency: "INR",
          availability: AvailabilityStatus.limitedStock,
          productUrl: "https://croma.com",
        },
      ],
    },
    {
      id: BigInt(2),
      name: "Apple iPhone 15 (128GB) - Black",
      imageUrl:
        "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400&h=400&fit=crop",
      category: "Electronics",
      rating: 4.5,
      retailerPrices: [
        {
          retailerName: "Amazon",
          price: BigInt(74999),
          currency: "INR",
          availability: AvailabilityStatus.inStock,
          productUrl: "https://amazon.in",
        },
        {
          retailerName: "Flipkart",
          price: BigInt(73999),
          currency: "INR",
          availability: AvailabilityStatus.inStock,
          productUrl: "https://flipkart.com",
        },
        {
          retailerName: "Vijay Sales",
          price: BigInt(75500),
          currency: "INR",
          availability: AvailabilityStatus.inStock,
          productUrl: "https://vijaysales.com",
        },
      ],
    },
    {
      id: BigInt(3),
      name: "Samsung Galaxy S24 Ultra 5G (12GB/256GB)",
      imageUrl:
        "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=400&fit=crop",
      category: "Electronics",
      rating: 4.6,
      retailerPrices: [
        {
          retailerName: "Amazon",
          price: BigInt(129999),
          currency: "INR",
          availability: AvailabilityStatus.inStock,
          productUrl: "https://amazon.in",
        },
        {
          retailerName: "Flipkart",
          price: BigInt(127999),
          currency: "INR",
          availability: AvailabilityStatus.limitedStock,
          productUrl: "https://flipkart.com",
        },
        {
          retailerName: "Samsung Shop",
          price: BigInt(131000),
          currency: "INR",
          availability: AvailabilityStatus.inStock,
          productUrl: "https://samsung.com/in",
        },
      ],
    },
  ],
};
