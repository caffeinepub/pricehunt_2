import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { ChevronDown, SearchIcon, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useState } from "react";
import { LoadingGrid } from "../components/LoadingGrid";
import { ProductCard } from "../components/ProductCard";
import { useCategories, useSearchProducts } from "../hooks/useBackend";

const SORT_OPTIONS = [
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Best Rated" },
];

export default function Search() {
  const { q, category: initialCategory } = useSearch({ from: "/search" });
  const navigate = useNavigate();
  const [sort, setSort] = useState("price-asc");
  const [selectedCategory, setSelectedCategory] = useState(
    initialCategory ?? "",
  );
  const [showFilters, setShowFilters] = useState(false);

  const { data: categories } = useCategories();
  const {
    data: results,
    isLoading,
    isFetching,
  } = useSearchProducts(q, selectedCategory || undefined);

  useEffect(() => {
    setSelectedCategory(initialCategory ?? "");
  }, [initialCategory]);

  function sortedProducts() {
    const products = [...(results?.products ?? [])];
    switch (sort) {
      case "price-asc":
        return products.sort((a, b) => {
          const aMin = Math.min(...a.retailerPrices.map((r) => r.price));
          const bMin = Math.min(...b.retailerPrices.map((r) => r.price));
          return aMin - bMin;
        });
      case "price-desc":
        return products.sort((a, b) => {
          const aMin = Math.min(...a.retailerPrices.map((r) => r.price));
          const bMin = Math.min(...b.retailerPrices.map((r) => r.price));
          return bMin - aMin;
        });
      case "rating":
        return products.sort((a, b) => b.rating - a.rating);
      default:
        return products;
    }
  }

  function handleProductClick(id: string) {
    navigate({ to: "/product/$id", params: { id } });
  }

  const sorted = sortedProducts();
  const loading = isLoading || isFetching;

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header row */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <SearchIcon className="w-4 h-4 text-muted-foreground flex-shrink-0" />
          <h1 className="font-display text-xl font-bold text-foreground truncate">
            {q ? (
              <>
                Results for <span className="text-primary">"{q}"</span>
              </>
            ) : (
              "All Products"
            )}
          </h1>
          {!loading && results && (
            <Badge variant="secondary" className="ml-2 flex-shrink-0">
              {results.total} {results.total === 1 ? "product" : "products"}
            </Badge>
          )}
        </div>

        {/* Sort + filter controls */}
        <div className="flex items-center gap-2">
          {/* Sort dropdown */}
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="appearance-none pl-3 pr-8 py-2 text-sm font-medium bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
              data-ocid="sort-select"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters((v) => !v)}
            className="sm:hidden"
            data-ocid="mobile-filter-toggle"
          >
            <SlidersHorizontal className="w-4 h-4 mr-1.5" />
            Filters
          </Button>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Sidebar filters — desktop always visible, mobile toggleable */}
        <aside
          className={`w-56 flex-shrink-0 ${showFilters ? "block" : "hidden"} sm:block`}
          data-ocid="filter-sidebar"
        >
          <div className="bg-card rounded-lg border border-border p-4 sticky top-20">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold text-sm text-foreground">
                Filters
              </h3>
              {selectedCategory && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory("")}
                  className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
                  data-ocid="clear-filters-btn"
                >
                  <X className="w-3 h-3" />
                  Clear
                </button>
              )}
            </div>

            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => setSelectedCategory("")}
                className={`filter-pill w-full text-left flex items-center justify-between ${
                  !selectedCategory ? "filter-pill-active" : ""
                }`}
                data-ocid="filter-all"
              >
                <span>All Categories</span>
              </button>
              {(categories ?? []).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() =>
                    setSelectedCategory(cat === selectedCategory ? "" : cat)
                  }
                  className={`filter-pill w-full text-left flex items-center justify-between ${
                    selectedCategory === cat ? "filter-pill-active" : ""
                  }`}
                  data-ocid={`filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <span>{cat}</span>
                  <span className="text-[10px] opacity-60">
                    {results?.products.filter((p) => p.category === cat)
                      .length ?? 0}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Results grid */}
        <div className="flex-1 min-w-0">
          {loading ? (
            <LoadingGrid count={6} />
          ) : sorted.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-20 text-center"
              data-ocid="no-results-state"
            >
              <div className="w-16 h-16 rounded-full bg-muted/40 flex items-center justify-center mb-4">
                <SearchIcon className="w-7 h-7 text-muted-foreground" />
              </div>
              <h3 className="section-title text-xl mb-2">No products found</h3>
              <p className="text-muted-foreground text-sm mb-5">
                Try a different search term or clear the category filter.
              </p>
              {selectedCategory && (
                <Button
                  variant="outline"
                  onClick={() => setSelectedCategory("")}
                  data-ocid="clear-category-btn"
                >
                  Clear category filter
                </Button>
              )}
            </div>
          ) : (
            <div className="card-grid" data-ocid="search-results-grid">
              {sorted.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={() => handleProductClick(product.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
