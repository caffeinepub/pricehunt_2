import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ExternalLink, Flame, Heart, ShoppingBag, Star } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import {
  useAddToWishlist,
  useIsInWishlist,
  useRemoveFromWishlist,
} from "../hooks/useBackend";
import type { Product } from "../types";
import { formatPrice, getHighestPrice, getLowestPrice } from "../types";

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
  className?: string;
  isLowestPrice?: boolean;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="product-rating">
      <Star className="w-3 h-3 fill-accent text-accent" />
      <span className="font-semibold text-foreground text-xs">
        {rating.toFixed(1)}
      </span>
    </span>
  );
}

export function ProductCard({
  product,
  onClick,
  className,
  isLowestPrice = false,
}: ProductCardProps) {
  const { isAuthenticated, login } = useAuth();
  const { data: isWishlisted } = useIsInWishlist(product.id, isAuthenticated);
  const addMutation = useAddToWishlist();
  const removeMutation = useRemoveFromWishlist();

  const lowest = getLowestPrice(product);
  const highest = getHighestPrice(product);
  const savings =
    lowest && highest && highest.price > lowest.price
      ? highest.price - lowest.price
      : null;
  const savingsPct =
    lowest && highest && highest.price > 0
      ? Math.round(((highest.price - lowest.price) / highest.price) * 100)
      : 0;

  function handleWishlistToggle(e: React.MouseEvent) {
    e.stopPropagation();
    if (!isAuthenticated) {
      login();
      return;
    }
    if (isWishlisted) {
      removeMutation.mutate(product.id);
    } else {
      addMutation.mutate(product.id);
    }
  }

  return (
    <article
      className={cn(
        "product-card cursor-pointer group relative flex flex-col",
        isLowestPrice && "lowest-price-card",
        className,
      )}
      onClick={onClick}
      onKeyDown={(e) => e.key === "Enter" && onClick?.()}
      data-ocid={`product-card-${product.id}`}
    >
      {/* Best deal badge — gradient top banner for lowest price */}
      {isLowestPrice && (
        <div
          className="absolute top-0 left-0 right-0 flex items-center justify-center gap-1.5 py-1 text-white text-[10px] font-bold tracking-wider uppercase rounded-t-xl"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.58 0.2 162) 100%)",
          }}
        >
          <Flame className="w-3 h-3" />
          Best Deal Today
        </div>
      )}

      {/* Wishlist toggle */}
      <button
        type="button"
        onClick={handleWishlistToggle}
        aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        className={cn(
          "absolute z-10 p-1.5 rounded-full backdrop-blur-sm border transition-smooth hover:scale-110",
          isLowestPrice ? "top-8 right-3" : "top-3 right-3",
          isWishlisted
            ? "bg-primary/15 border-primary/30"
            : "bg-background/80 border-border",
        )}
        data-ocid={`wishlist-toggle-${product.id}`}
      >
        <Heart
          className={cn(
            "w-4 h-4 transition-smooth",
            isWishlisted ? "wishlist-icon-filled" : "text-muted-foreground",
          )}
        />
      </button>

      {/* Product image */}
      <div
        className={cn(
          "relative mb-3 overflow-hidden rounded-lg bg-muted/20",
          isLowestPrice ? "mt-6 h-44" : "h-44",
        )}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-smooth group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "/assets/images/placeholder.svg";
          }}
        />
        {/* Hover overlay */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-smooth"
          style={{
            background:
              "linear-gradient(180deg, transparent 40%, oklch(0.52 0.18 152 / 0.12) 100%)",
          }}
        />
        {/* Savings badge */}
        {savings && savings > 500 && savingsPct > 3 && (
          <span className="savings-badge absolute bottom-2 left-2">
            Save {formatPrice(savings)} ({savingsPct}% off)
          </span>
        )}
      </div>

      {/* Category + rating */}
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[10px] px-2 py-0.5 rounded-md bg-muted/60 text-muted-foreground font-medium">
          {product.category}
        </span>
        <StarRating rating={product.rating} />
      </div>

      {/* Name */}
      <h3 className="product-name mb-2 flex-1">{product.name}</h3>

      {/* Price */}
      {lowest && (
        <div className="mb-2">
          <span className="font-display font-bold text-xl price-highlight-accent">
            {formatPrice(lowest.price)}
          </span>
          {highest && highest.price !== lowest.price && (
            <span className="text-muted-foreground text-xs ml-2 line-through">
              {formatPrice(highest.price)}
            </span>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto pt-3 border-t border-border">
        <span className="retailer-count-badge">
          <ShoppingBag className="w-3 h-3" />
          {product.retailerPrices.length} platforms
        </span>
        {lowest && (
          <div className="flex items-center gap-1 text-xs">
            <span className="text-muted-foreground text-[10px]">Best at</span>
            <span className="font-semibold text-primary text-[11px] truncate max-w-[80px]">
              {lowest.name}
            </span>
            <ExternalLink className="w-2.5 h-2.5 text-muted-foreground" />
          </div>
        )}
      </div>
    </article>
  );
}

interface ProductCardCompactProps {
  product: Product;
  onClick?: () => void;
}

export function ProductCardCompact({
  product,
  onClick,
}: ProductCardCompactProps) {
  const lowest = getLowestPrice(product);

  return (
    <button
      type="button"
      className="flex items-center gap-3 p-3 bg-card rounded-xl border border-border hover:shadow-elevated hover:border-primary/25 transition-smooth cursor-pointer w-full text-left"
      onClick={onClick}
      data-ocid={`product-card-compact-${product.id}`}
    >
      <img
        src={product.image}
        alt={product.name}
        className="w-14 h-14 rounded-lg object-cover bg-muted/20 flex-shrink-0"
        onError={(e) => {
          (e.target as HTMLImageElement).src = "/assets/images/placeholder.svg";
        }}
      />
      <div className="min-w-0 flex-1">
        <p className="product-name text-xs line-clamp-1">{product.name}</p>
        <div className="flex items-center gap-2 mt-1">
          <StarRating rating={product.rating} />
          {lowest && (
            <span className="price-highlight-accent text-sm">
              {formatPrice(lowest.price)}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

interface RetailerBadgeProps {
  name: string;
  isLowest?: boolean;
}

export function RetailerBadge({ name, isLowest }: RetailerBadgeProps) {
  if (isLowest) {
    return <span className="best-deal-badge">{name}</span>;
  }
  return (
    <Badge variant="secondary" className="text-[10px]">
      {name}
    </Badge>
  );
}
