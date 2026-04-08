import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  ExternalLink,
  Heart,
  ShoppingCart,
  Star,
} from "lucide-react";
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
}: {
  name: string;
  price: number;
  currency: string;
  url: string;
  availability: string;
  isLowest: boolean;
}) {
  const inStock =
    availability.toLowerCase().includes("stock") || availability === "In Stock";
  return (
    <div
      className={cn(
        "retailer-row flex items-center gap-4 rounded-lg px-4 py-3",
        isLowest
          ? "bg-primary/5 border border-primary/20"
          : "border border-transparent hover:bg-muted/30",
      )}
      data-ocid={`retailer-row-${name.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-sm text-foreground">{name}</span>
          {isLowest && (
            <Badge className="text-[10px] bg-primary text-primary-foreground px-1.5 py-0">
              Best Price
            </Badge>
          )}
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
          "font-mono font-bold text-lg",
          isLowest ? "price-highlight" : "text-foreground",
        )}
      >
        {formatPrice(price, currency)}
      </span>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition-smooth flex-shrink-0"
        data-ocid={`buy-btn-${name.toLowerCase().replace(/\s+/g, "-")}`}
      >
        <ShoppingCart className="w-3.5 h-3.5" />
        Buy
        <ExternalLink className="w-3 h-3" />
      </a>
    </div>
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
          <Skeleton className="h-72 rounded-xl" />
          <div className="space-y-4">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-10 w-1/3" />
            <Skeleton className="h-32 rounded-lg" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div
        className="container mx-auto px-4 py-16 text-center"
        data-ocid="product-not-found"
      >
        <div className="w-16 h-16 rounded-full bg-muted/40 flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-7 h-7 text-muted-foreground" />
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

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back */}
      <button
        type="button"
        onClick={() => navigate({ to: -1 as never })}
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth mb-6"
        data-ocid="back-btn"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to results
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        {/* Image */}
        <div className="rounded-xl overflow-hidden bg-muted/20 border border-border">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-72 md:h-96 object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "/assets/images/placeholder.svg";
            }}
          />
        </div>

        {/* Info */}
        <div className="flex flex-col gap-4">
          <div>
            <Badge variant="secondary" className="mb-2 text-xs">
              {product.category}
            </Badge>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground leading-tight">
              {product.name}
            </h1>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 px-2 py-1 bg-accent/10 rounded-md">
              <Star className="w-3.5 h-3.5 fill-accent text-accent" />
              <span className="text-sm font-bold text-foreground">
                {product.rating.toFixed(1)}
              </span>
            </div>
            <span className="text-sm text-muted-foreground">
              {product.reviewCount.toLocaleString("en-IN")} reviews
            </span>
          </div>

          {/* Price range */}
          {lowest && (
            <div className="p-4 bg-primary/5 rounded-xl border border-primary/20">
              <p className="text-xs text-muted-foreground mb-1">
                Best available price
              </p>
              <p className="font-display text-3xl font-bold price-highlight">
                {formatPrice(lowest.price)}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                at {lowest.name}
              </p>
            </div>
          )}

          <p className="text-muted-foreground text-sm leading-relaxed">
            {product.description}
          </p>

          {/* Actions */}
          <div className="flex items-center gap-3 mt-2">
            {lowest && (
              <a
                href={lowest.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-smooth"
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
              className="h-11 w-11 flex-shrink-0"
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
        </div>
      </div>

      {/* Price comparison table */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h2 className="font-display text-lg font-bold text-foreground">
            Price comparison across {sorted.length} platforms
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Prices update periodically. Click "Buy" to check live price.
          </p>
        </div>
        <div
          className="divide-y divide-border p-3 space-y-1"
          data-ocid="price-comparison-table"
        >
          {sorted.map((r) => (
            <RetailerRow
              key={r.name}
              {...r}
              isLowest={r.name === lowest?.name}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
