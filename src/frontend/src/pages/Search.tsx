import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { ChevronDown, SearchIcon, SlidersHorizontal, X } from "lucide-react";
import { motion } from "motion/react";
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
    <div>
      {/* Search hero banner */}
      <div
        className="border-b border-border"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.97 0.008 260) 0%, oklch(0.975 0.012 152 / 0.3) 100%)",
        }}
      >
        <div className="container mx-auto px-4 py-5">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-wrap items-center gap-3"
          >
            <div className="flex items-center gap-2.5 flex-1 min-w-0">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.52 0.18 152 / 0.12) 0%, oklch(0.52 0.18 152 / 0.06) 100%)",
                  border: "1px solid oklch(0.52 0.18 152 / 0.2)",
                }}
              >
                <SearchIcon className="w-4 h-4 text-primary" />
              </div>
              <div className="min-w-0">
                <h1 className="font-display text-xl font-bold text-foreground truncate">
                  {q ? (
                    <>
                      Results for{" "}
                      <span className="gradient-text-primary">"{q}"</span>
                    </>
                  ) : (
                    "All Products"
                  )}
                </h1>
                {!loading && results && (
                  <p className="text-muted-foreground text-xs mt-0.5">
                    {results.total}{" "}
                    {results.total === 1 ? "product" : "products"} found
                  </p>
                )}
              </div>
            </div>

            {/* Sort + filter controls */}
            <div className="flex items-center gap-2">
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
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Category pills — mobile horizontal scroll */}
        <div className="flex gap-2 overflow-x-auto pb-3 sm:hidden mb-4 scrollbar-none">
          <button
            type="button"
            onClick={() => setSelectedCategory("")}
            className={`filter-pill whitespace-nowrap flex-shrink-0 ${!selectedCategory ? "filter-pill-active" : ""}`}
            data-ocid="filter-all-mobile"
          >
            All
          </button>
          {(categories ?? []).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() =>
                setSelectedCategory(cat === selectedCategory ? "" : cat)
              }
              className={`filter-pill whitespace-nowrap flex-shrink-0 ${selectedCategory === cat ? "filter-pill-active" : ""}`}
              data-ocid={`filter-mobile-${cat.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex gap-6">
          {/* Sidebar filters — desktop */}
          <aside
            className={`w-52 flex-shrink-0 ${showFilters ? "block" : "hidden"} sm:block`}
            data-ocid="filter-sidebar"
          >
            <div className="bg-card rounded-xl border border-border overflow-hidden sticky top-20">
              <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                <h3 className="font-display font-semibold text-sm text-foreground">
                  Category
                </h3>
                {selectedCategory && (
                  <button
                    type="button"
                    onClick={() => setSelectedCategory("")}
                    className="text-xs text-muted-foreground hover:text-primary flex items-center gap-1 transition-fast"
                    data-ocid="clear-filters-btn"
                  >
                    <X className="w-3 h-3" />
                    Clear
                  </button>
                )}
              </div>

              <div className="p-3 space-y-1">
                <button
                  type="button"
                  onClick={() => setSelectedCategory("")}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-smooth flex items-center justify-between ${
                    !selectedCategory
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-foreground hover:bg-muted/40"
                  }`}
                  data-ocid="filter-all"
                >
                  <span>All Categories</span>
                  {!selectedCategory && (
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  )}
                </button>
                {(categories ?? []).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() =>
                      setSelectedCategory(cat === selectedCategory ? "" : cat)
                    }
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-smooth flex items-center justify-between ${
                      selectedCategory === cat
                        ? "bg-primary/10 text-primary font-semibold"
                        : "text-foreground hover:bg-muted/40"
                    }`}
                    data-ocid={`filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <span>{cat}</span>
                    <span className="text-[10px] text-muted-foreground">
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
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-20 text-center"
                data-ocid="no-results-state"
              >
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center mb-5"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.94 0.008 260) 0%, oklch(0.92 0.012 260) 100%)",
                    border: "1px solid oklch(var(--border))",
                  }}
                >
                  <SearchIcon className="w-9 h-9 text-muted-foreground" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-2">
                  No products found
                </h3>
                <p className="text-muted-foreground text-sm mb-6 max-w-xs">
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
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="card-grid"
                data-ocid="search-results-grid"
              >
                {sorted.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.3 }}
                  >
                    <ProductCard
                      product={product}
                      onClick={() => handleProductClick(product.id)}
                      isLowestPrice={i === 0 && sort === "price-asc"}
                    />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
