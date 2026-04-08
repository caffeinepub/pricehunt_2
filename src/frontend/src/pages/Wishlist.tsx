import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Heart, ShoppingBag, Trash2 } from "lucide-react";
import { ProductCardCompact } from "../components/ProductCard";
import { ProtectedRoute } from "../components/ProtectedRoute";
import {
  useFeaturedProducts,
  useRemoveFromWishlist,
  useWishlist,
} from "../hooks/useBackend";
import { formatPrice, getLowestPrice } from "../types";

function WishlistContent() {
  const navigate = useNavigate();
  const { data: wishlist, isLoading } = useWishlist(true);
  const { data: featured } = useFeaturedProducts();
  const removeMutation = useRemoveFromWishlist();

  const wishlistProducts = (featured ?? []).filter((p) =>
    (wishlist ?? []).some((w) => w.productId === p.id),
  );

  if (isLoading) {
    return (
      <div className="space-y-3" data-ocid="wishlist-loading">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-20 rounded-lg" />
        ))}
      </div>
    );
  }

  if (wishlistProducts.length === 0) {
    return (
      <div
        className="text-center py-20 bg-card rounded-xl border border-border"
        data-ocid="wishlist-empty-state"
      >
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <Heart className="w-8 h-8 text-primary" />
        </div>
        <h3 className="section-title text-xl mb-2">Your wishlist is empty</h3>
        <p className="text-muted-foreground text-sm mb-6 max-w-xs mx-auto">
          Save products you love and compare their prices anytime.
        </p>
        <Button
          onClick={() => navigate({ to: "/" })}
          data-ocid="wishlist-start-shopping-btn"
        >
          <ShoppingBag className="w-4 h-4 mr-2" />
          Start exploring
          <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-3" data-ocid="wishlist-items">
      {wishlistProducts.map((product) => {
        const lowest = getLowestPrice(product);
        return (
          <div
            key={product.id}
            className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border hover:shadow-sm transition-smooth"
            data-ocid={`wishlist-item-${product.id}`}
          >
            <div className="flex-1 min-w-0">
              <ProductCardCompact
                product={product}
                onClick={() =>
                  navigate({ to: "/product/$id", params: { id: product.id } })
                }
              />
            </div>
            {lowest && (
              <div className="text-right flex-shrink-0 ml-2">
                <p className="text-xs text-muted-foreground">Best price</p>
                <p className="price-highlight text-sm">
                  {formatPrice(lowest.price)}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  at {lowest.name}
                </p>
              </div>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="flex-shrink-0 text-muted-foreground hover:text-destructive"
              onClick={() => removeMutation.mutate(product.id)}
              aria-label="Remove from wishlist"
              data-ocid={`wishlist-remove-${product.id}`}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        );
      })}
    </div>
  );
}

export default function Wishlist() {
  const { data: wishlist } = useWishlist(true);

  return (
    <ProtectedRoute>
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground flex items-center gap-2">
              <Heart className="w-6 h-6 text-primary" />
              My Wishlist
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              {wishlist?.length ?? 0} saved{" "}
              {(wishlist?.length ?? 0) === 1 ? "product" : "products"}
            </p>
          </div>
        </div>
        <WishlistContent />
      </div>
    </ProtectedRoute>
  );
}
