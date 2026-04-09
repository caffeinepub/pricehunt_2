import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Heart, ShoppingBag, Trash2 } from "lucide-react";
import { motion } from "motion/react";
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
          <Skeleton key={i} className="h-24 rounded-xl" />
        ))}
      </div>
    );
  }

  if (wishlistProducts.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-20 bg-card rounded-2xl border border-border"
        data-ocid="wishlist-empty-state"
      >
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-5"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.52 0.18 152 / 0.12) 0%, oklch(0.52 0.18 152 / 0.06) 100%)",
            border: "1px solid oklch(0.52 0.18 152 / 0.2)",
          }}
        >
          <Heart className="w-9 h-9 text-primary" />
        </div>
        <h3 className="font-display text-xl font-bold text-foreground mb-2">
          Your wishlist is empty
        </h3>
        <p className="text-muted-foreground text-sm mb-7 max-w-xs mx-auto">
          Save products you love and track their best prices anytime.
        </p>
        <Button
          onClick={() => navigate({ to: "/" })}
          className="font-semibold"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.62 0.18 162) 100%)",
            color: "white",
            border: "none",
            boxShadow: "0 2px 12px oklch(0.52 0.18 152 / 0.35)",
          }}
          data-ocid="wishlist-start-shopping-btn"
        >
          <ShoppingBag className="w-4 h-4 mr-2" />
          Start exploring
          <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="space-y-3" data-ocid="wishlist-items">
      {wishlistProducts.map((product, i) => {
        const lowest = getLowestPrice(product);
        return (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="flex items-center gap-3 p-3 bg-card rounded-xl border border-border hover:shadow-elevated hover:border-primary/20 transition-smooth"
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
              <div
                className="text-right flex-shrink-0 ml-1 px-3 py-2 rounded-lg"
                style={{ background: "oklch(0.52 0.18 152 / 0.06)" }}
              >
                <p className="text-[10px] text-muted-foreground mb-0.5">
                  Best price
                </p>
                <p className="font-display font-bold text-sm price-highlight-accent">
                  {formatPrice(lowest.price)}
                </p>
                <p className="text-[10px] text-muted-foreground mt-0.5">
                  at {lowest.name}
                </p>
              </div>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="flex-shrink-0 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-xl"
              onClick={() => removeMutation.mutate(product.id)}
              aria-label="Remove from wishlist"
              data-ocid={`wishlist-remove-${product.id}`}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </motion.div>
        );
      })}
    </div>
  );
}

export default function Wishlist() {
  const { data: wishlist } = useWishlist(true);
  const count = wishlist?.length ?? 0;

  return (
    <ProtectedRoute>
      {/* Page header */}
      <div
        className="border-b border-border"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.97 0.008 260) 0%, oklch(0.975 0.012 152 / 0.2) 100%)",
        }}
      >
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.52 0.18 152 / 0.12) 0%, oklch(0.52 0.18 152 / 0.06) 100%)",
                  border: "1px solid oklch(0.52 0.18 152 / 0.2)",
                }}
              >
                <Heart className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="font-display text-2xl font-bold text-foreground">
                  My Wishlist
                </h1>
                <p className="text-muted-foreground text-sm">
                  {count} saved {count === 1 ? "product" : "products"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <WishlistContent />
      </div>
    </ProtectedRoute>
  );
}
