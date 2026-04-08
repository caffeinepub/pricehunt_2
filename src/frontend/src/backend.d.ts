import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SearchResult {
    id: ProductId;
    name: string;
    imageUrl: string;
    retailerPrices: Array<RetailerPrice>;
    category: string;
    rating: number;
}
export interface WishlistItem {
    productId: ProductId;
    addedAt: bigint;
}
export type ProductId = bigint;
export interface SearchRequest {
    searchTerm: string;
    category?: string;
}
export type WishlistResult = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: string;
};
export interface RetailerPrice {
    productUrl: string;
    retailerName: string;
    availability: AvailabilityStatus;
    currency: string;
    price: bigint;
}
export interface Product {
    id: ProductId;
    name: string;
    description: string;
    imageUrl: string;
    retailerPrices: Array<RetailerPrice>;
    category: string;
    rating: number;
}
export enum AvailabilityStatus {
    inStock = "inStock",
    limitedStock = "limitedStock",
    outOfStock = "outOfStock",
    unknown_ = "unknown"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addToWishlist(productId: ProductId): Promise<WishlistResult>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getCallerUserRole(): Promise<UserRole>;
    getCategories(): Promise<Array<string>>;
    getProduct(id: ProductId): Promise<Product | null>;
    getWishlist(): Promise<Array<WishlistItem>>;
    isCallerAdmin(): Promise<boolean>;
    isInWishlist(productId: ProductId): Promise<boolean>;
    removeFromWishlist(productId: ProductId): Promise<WishlistResult>;
    searchProducts(request: SearchRequest): Promise<Array<SearchResult>>;
}
