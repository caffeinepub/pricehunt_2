import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Crown,
  ExternalLink,
  Heart,
  ShoppingCart,
  Star,
} from "lucide-react";
import { motion } from "motion/react";
import { useAuth } from "../hooks/useAuth";
import {
  useAddToWishlist,
  useIsInWishlist,
  useProduct,
  useRemoveFromWishlist,
} from "../hooks/useBackend";
import { formatPrice, getLowestPrice } from "../types";

function RetailerRow({
  name,
  price,
  currency,
  url,
  availability,
  isLowest,
  rank,
}: {
  name: string;
  price: number;
  currency: string;
  url: string;
  availability: string;
  isLowest: boolean;
  rank: number;
}) {
  const inStock =
    availability.toLowerCase().includes("stock") || availability === "In Stock";

  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: rank * 0.05 }}
      className={cn(
        "flex items-center gap-3 md:gap-4 rounded-xl px-4 py-3.5 transition-smooth",
        isLowest
          ? "retailer-row-best"
          : "border border-transparent hover:bg-muted/25 hover:border-border",
      )}
      data-ocid={`retailer-row-${name.toLowerCase().replace(/\s+/g, "-")}`}
    >
      {/* Rank */}
      <div
        className={cn(
          "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0",
          isLowest ? "text-white" : "bg-muted/60 text-muted-foreground",
        )}
        style={
          isLowest
            ? {
                background:
                  "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.62 0.18 162) 100%)",
              }
            : {}
        }
      >
        {isLowest ? <Crown className="w-3 h-3" /> : rank + 1}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-sm text-foreground">{name}</span>
          {isLowest && <span className="best-deal-badge">Best Price</span>}
        </div>
        <div className="flex items-center gap-1.5 mt-0.5">
          {inStock ? (
            <span className="text-[11px] text-primary flex items-center gap-1">
              <Check className="w-3 h-3" /> In Stock
            </span>
          ) : (
            <span className="text-[11px] text-muted-foreground flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {availability}
            </span>
          )}
        </div>
      </div>

      <span
        className={cn(
          "font-display font-bold text-lg flex-shrink-0",
          isLowest ? "price-highlight-accent" : "text-foreground",
        )}
      >
        {formatPrice(price, currency)}
      </span>

      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-smooth flex-shrink-0",
          isLowest
            ? "text-white hover:opacity-90 hover:shadow-accent"
            : "bg-muted text-foreground hover:bg-muted/70 border border-border",
        )}
        style={
          isLowest
            ? {
                background:
                  "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.62 0.18 162) 100%)",
                boxShadow: "0 2px 10px oklch(0.52 0.18 152 / 0.3)",
              }
            : {}
        }
        data-ocid={`buy-btn-${name.toLowerCase().replace(/\s+/g, "-")}`}
      >
        <ShoppingCart className="w-3.5 h-3.5" />
        Buy
        <ExternalLink className="w-3 h-3" />
      </a>
    </motion.div>
  );
}

export default function ProductDetail() {
  const { id } = useParams({ from: "/product/$id" });
  const navigate = useNavigate();
  const { isAuthenticated, login } = useAuth();
  const { data: product, isLoading } = useProduct(id);
  const { data: isWishlisted } = useIsInWishlist(id, isAuthenticated);
  const addMutation = useAddToWishlist();
  const removeMutation = useRemoveFromWishlist();

  const lowest = product ? getLowestPrice(product) : null;

  function handleWishlistToggle() {
    if (!isAuthenticated) {
      login();
      return;
    }
    if (isWishlisted) {
      removeMutation.mutate(id);
    } else {
      addMutation.mutate(id);
    }
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-8 w-48 mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Skeleton className="h-80 rounded-2xl" />
          <div className="space-y-4">
            <Skeleton className="h-5 w-1/4" />
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-24 rounded-xl" />
            <Skeleton className="h-12 rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div
        className="container mx-auto px-4 py-20 text-center"
        data-ocid="product-not-found"
      >
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-5"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.94 0.008 260) 0%, oklch(0.92 0.012 260) 100%)",
            border: "1px solid oklch(var(--border))",
          }}
        >
          <AlertCircle className="w-9 h-9 text-muted-foreground" />
        </div>
        <h2 className="section-title mb-2">Product not found</h2>
        <p className="text-muted-foreground text-sm mb-6">
          This product may have been removed or the link is invalid.
        </p>
        <Button onClick={() => navigate({ to: "/" })} data-ocid="go-home-btn">
          Go to Homepage
        </Button>
      </div>
    );
  }

  const sorted = [...product.retailerPrices].sort((a, b) => a.price - b.price);
  const highestPrice = sorted[sorted.length - 1]?.price ?? 0;
  const savings = lowest ? highestPrice - lowest.price : 0;
  const savingsPct =
    highestPrice > 0 && savings > 0
      ? Math.round((savings / highestPrice) * 100)
      : 0;

  return (
    <div>
      {/* Hero gradient banner */}
      <div
        className="border-b border-border"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.97 0.008 260) 0%, oklch(0.975 0.012 152 / 0.2) 100%)",
        }}
      >
        <div className="container mx-auto px-4 py-4">
          <button
            type="button"
            onClick={() => navigate({ to: -1 as never })}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth"
            data-ocid="back-btn"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to results
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl overflow-hidden bg-muted/20 border border-border relative group"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-80 md:h-96 object-cover transition-smooth group-hover:scale-102"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "/assets/images/placeholder.svg";
              }}
            />
            {/* Gradient overlay */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, transparent 50%, oklch(0.52 0.18 152 / 0.08) 100%)",
              }}
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex flex-col gap-4"
          >
            <div>
              <Badge variant="secondary" className="mb-2.5 text-xs font-medium">
                {product.category}
              </Badge>
              <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground leading-tight">
                {product.name}
              </h1>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.68 0.16 55 / 0.12) 0%, oklch(0.68 0.16 55 / 0.06) 100%)",
                  border: "1px solid oklch(0.68 0.16 55 / 0.25)",
                }}
              >
                <Star className="w-3.5 h-3.5 fill-accent text-accent" />
                <span className="text-sm font-bold text-foreground">
                  {product.rating.toFixed(1)}
                </span>
              </div>
              <span className="text-sm text-muted-foreground">
                {product.reviewCount.toLocaleString("en-IN")} reviews
              </span>
              {savingsPct > 3 && (
                <span className="savings-badge">Save {savingsPct}%</span>
              )}
            </div>

            {/* Best price card */}
            {lowest && (
              <div
                className="p-5 rounded-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.52 0.18 152 / 0.08) 0%, oklch(0.52 0.18 152 / 0.03) 100%)",
                  border: "1px solid oklch(0.52 0.18 152 / 0.2)",
                }}
              >
                <p className="text-xs text-muted-foreground mb-1.5 font-medium uppercase tracking-wide">
                  Best available price
                </p>
                <p className="font-display text-4xl font-bold price-highlight-accent mb-1">
                  {formatPrice(lowest.price)}
                </p>
                <p className="text-sm text-muted-foreground">
                  at{" "}
                  <span className="font-semibold text-primary">
                    {lowest.name}
                  </span>
                </p>
                {savings > 0 && (
                  <p className="text-xs text-muted-foreground mt-1">
                    You save{" "}
                    <span className="font-semibold text-accent">
                      {formatPrice(savings)}
                    </span>{" "}
                    vs highest price
                  </p>
                )}
              </div>
            )}

            <p className="text-muted-foreground text-sm leading-relaxed">
              {product.description}
            </p>

            {/* Actions */}
            <div className="flex items-center gap-3 mt-1">
              {lowest && (
                <a
                  href={lowest.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm text-white transition-smooth hover:opacity-90"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.62 0.18 162) 100%)",
                    boxShadow: "0 4px 16px oklch(0.52 0.18 152 / 0.35)",
                  }}
                  data-ocid="buy-best-price-btn"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Buy at {lowest.name}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              <Button
                variant="outline"
                size="icon"
                onClick={handleWishlistToggle}
                aria-label={
                  isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                }
                className={cn(
                  "h-12 w-12 flex-shrink-0 rounded-xl border-2 transition-smooth",
                  isWishlisted && "border-primary/50 bg-primary/5",
                )}
                data-ocid="product-wishlist-btn"
              >
                <Heart
                  className={cn(
                    "w-5 h-5",
                    isWishlisted ? "wishlist-icon-filled" : "",
                  )}
                />
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Price comparison table */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-2xl border border-border overflow-hidden"
        >
          <div
            className="px-5 py-4 border-b border-border"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.97 0.008 260) 0%, oklch(0.975 0.01 152 / 0.15) 100%)",
            }}
          >
            <h2 className="font-display text-lg font-bold text-foreground">
              Price comparison across {sorted.length} platforms
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Prices update periodically. Click "Buy" to check live price at the
              retailer.
            </p>
          </div>
          <div className="p-4 space-y-2" data-ocid="price-comparison-table">
            {sorted.map((r, i) => (
              <RetailerRow
                key={r.name}
                {...r}
                isLowest={r.name === lowest?.name}
                rank={i}
              />
            ))}
          </div>
        </motion.div>

        {/* Mobile sticky CTA */}
        {lowest && (
          <div
            className="fixed bottom-0 left-0 right-0 p-4 md:hidden z-50"
            style={{
              background: "oklch(var(--card) / 0.95)",
              backdropFilter: "blur(12px)",
              borderTop: "1px solid oklch(var(--border))",
              boxShadow: "0 -4px 20px oklch(0 0 0 / 0.1)",
            }}
            data-ocid="mobile-sticky-cta"
          >
            <a
              href={lowest.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-semibold text-sm text-white"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.62 0.18 162) 100%)",
                boxShadow: "0 4px 16px oklch(0.52 0.18 152 / 0.4)",
              }}
            >
              <ShoppingCart className="w-4 h-4" />
              Buy at Lowest Price — {formatPrice(lowest.price)}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
