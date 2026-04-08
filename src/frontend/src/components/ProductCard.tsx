import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ExternalLink, Heart, ShoppingBag, Star } from "lucide-react";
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
      <span className="font-semibold text-foreground">{rating.toFixed(1)}</span>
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
        "product-card cursor-pointer group relative",
        isLowestPrice && "lowest-price-card",
        className,
      )}
      onClick={onClick}
      onKeyDown={(e) => e.key === "Enter" && onClick?.()}
      data-ocid={`product-card-${product.id}`}
    >
      {/* Wishlist toggle */}
      <button
        type="button"
        onClick={handleWishlistToggle}
        onKeyDown={(e) =>
          e.key === "Enter" &&
          handleWishlistToggle(e as unknown as React.MouseEvent)
        }
        aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        className={cn(
          "absolute top-3 right-3 z-10 p-1.5 rounded-full bg-background/80 backdrop-blur-sm border border-border",
          "transition-smooth hover:scale-110",
          "wishlist-icon",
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
      <div className="relative mb-3 overflow-hidden rounded-md bg-muted/20 h-40">
        <img
          src={product.image}
          alt={product.name}
          className="product-card-image object-cover transition-smooth group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "/assets/images/placeholder.svg";
          }}
        />
        {savings && savings > 500 && (
          <span className="absolute bottom-2 left-2 savings-badge">
            Save {formatPrice(savings)}
          </span>
        )}
      </div>

      {/* Category + rating row */}
      <div className="flex items-center justify-between mb-1">
        <span className="filter-pill text-[10px] px-2 py-0.5 border-0 bg-muted/40 text-muted-foreground">
          {product.category}
        </span>
        <StarRating rating={product.rating} />
      </div>

      {/* Name */}
      <h3 className="product-name mb-2">{product.name}</h3>

      {/* Price range */}
      {lowest && highest && (
        <p className="product-price-range">
          <span className="price-highlight">{formatPrice(lowest.price)}</span>
          {highest.price !== lowest.price && (
            <span className="text-muted-foreground">
              {" "}
              – {formatPrice(highest.price)}
            </span>
          )}
        </p>
      )}

      {/* Footer row: retailer count + CTA */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
        <span className="retailer-count-badge">
          <ShoppingBag className="w-3 h-3 inline mr-1" />
          {product.retailerPrices.length} platforms
        </span>
        {lowest && (
          <div className="text-right">
            <p className="text-[10px] text-muted-foreground">Best at</p>
            <p className="text-xs font-semibold text-primary truncate max-w-[90px]">
              {lowest.name}
            </p>
          </div>
        )}
      </div>

      {/* Best price footer */}
      {lowest && (
        <div className="mt-3 flex items-center gap-1.5 text-xs">
          <span className="text-muted-foreground">Best Price:</span>
          <span className="price-highlight text-sm">
            {formatPrice(lowest.price)}
          </span>
          <span className="text-muted-foreground">at {lowest.name}</span>
          <ExternalLink className="w-3 h-3 text-muted-foreground ml-auto" />
        </div>
      )}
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
      className="flex items-center gap-3 p-3 bg-card rounded-lg border border-border hover:shadow-sm transition-smooth cursor-pointer w-full text-left"
      onClick={onClick}
      onKeyDown={(e) => e.key === "Enter" && onClick?.()}
      data-ocid={`product-card-compact-${product.id}`}
    >
      <img
        src={product.image}
        alt={product.name}
        className="w-14 h-14 rounded-md object-cover bg-muted/20 flex-shrink-0"
        onError={(e) => {
          (e.target as HTMLImageElement).src = "/assets/images/placeholder.svg";
        }}
      />
      <div className="min-w-0 flex-1">
        <p className="product-name text-xs line-clamp-1">{product.name}</p>
        <div className="flex items-center gap-2 mt-1">
          <StarRating rating={product.rating} />
          {lowest && (
            <span className="price-highlight text-sm">
              {formatPrice(lowest.price)}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
