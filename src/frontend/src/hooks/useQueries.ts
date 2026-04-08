// Re-export all query hooks from useBackend for consistent import paths
export {
  useSearchProducts,
  useProduct,
  useCategories,
  useWishlist,
  useIsInWishlist,
  useAddToWishlist,
  useRemoveFromWishlist,
  useFeaturedProducts,
} from "./useBackend";
