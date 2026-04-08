import { c as createLucideIcon, b as useSearch, u as useNavigate, r as reactExports, d as useCategories, e as useSearchProducts, j as jsxRuntimeExports, S as Search$1, f as Badge, B as Button, X } from "./index-B5OdbEmV.js";
import { L as LoadingGrid } from "./LoadingGrid-COM16jn6.js";
import { P as ProductCard } from "./ProductCard-Z3Qp_Wgh.js";
import "./index-DeJ60shW.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
const SORT_OPTIONS = [
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Best Rated" }
];
function Search() {
  const { q, category: initialCategory } = useSearch({ from: "/search" });
  const navigate = useNavigate();
  const [sort, setSort] = reactExports.useState("price-asc");
  const [selectedCategory, setSelectedCategory] = reactExports.useState(
    initialCategory ?? ""
  );
  const [showFilters, setShowFilters] = reactExports.useState(false);
  const { data: categories } = useCategories();
  const {
    data: results,
    isLoading,
    isFetching
  } = useSearchProducts(q, selectedCategory || void 0);
  reactExports.useEffect(() => {
    setSelectedCategory(initialCategory ?? "");
  }, [initialCategory]);
  function sortedProducts() {
    const products = [...(results == null ? void 0 : results.products) ?? []];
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
  function handleProductClick(id) {
    navigate({ to: "/product/$id", params: { id } });
  }
  const sorted = sortedProducts();
  const loading = isLoading || isFetching;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search$1, { className: "w-4 h-4 text-muted-foreground flex-shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground truncate", children: q ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          "Results for ",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary", children: [
            '"',
            q,
            '"'
          ] })
        ] }) : "All Products" }),
        !loading && results && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "ml-2 flex-shrink-0", children: [
          results.total,
          " ",
          results.total === 1 ? "product" : "products"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              value: sort,
              onChange: (e) => setSort(e.target.value),
              className: "appearance-none pl-3 pr-8 py-2 text-sm font-medium bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer",
              "data-ocid": "sort-select",
              children: SORT_OPTIONS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o.value, children: o.label }, o.value))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: () => setShowFilters((v) => !v),
            className: "sm:hidden",
            "data-ocid": "mobile-filter-toggle",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "w-4 h-4 mr-1.5" }),
              "Filters"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "aside",
        {
          className: `w-56 flex-shrink-0 ${showFilters ? "block" : "hidden"} sm:block`,
          "data-ocid": "filter-sidebar",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-lg border border-border p-4 sticky top-20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "Filters" }),
              selectedCategory && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setSelectedCategory(""),
                  className: "text-xs text-muted-foreground hover:text-foreground flex items-center gap-1",
                  "data-ocid": "clear-filters-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" }),
                    "Clear"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setSelectedCategory(""),
                  className: `filter-pill w-full text-left flex items-center justify-between ${!selectedCategory ? "filter-pill-active" : ""}`,
                  "data-ocid": "filter-all",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "All Categories" })
                }
              ),
              (categories ?? []).map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setSelectedCategory(cat === selectedCategory ? "" : cat),
                  className: `filter-pill w-full text-left flex items-center justify-between ${selectedCategory === cat ? "filter-pill-active" : ""}`,
                  "data-ocid": `filter-${cat.toLowerCase().replace(/\s+/g, "-")}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: cat }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] opacity-60", children: (results == null ? void 0 : results.products.filter((p) => p.category === cat).length) ?? 0 })
                  ]
                },
                cat
              ))
            ] })
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingGrid, { count: 6 }) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center justify-center py-20 text-center",
          "data-ocid": "no-results-state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted/40 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search$1, { className: "w-7 h-7 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "section-title text-xl mb-2", children: "No products found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-5", children: "Try a different search term or clear the category filter." }),
            selectedCategory && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => setSelectedCategory(""),
                "data-ocid": "clear-category-btn",
                children: "Clear category filter"
              }
            )
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-grid", "data-ocid": "search-results-grid", children: sorted.map((product) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        ProductCard,
        {
          product,
          onClick: () => handleProductClick(product.id)
        },
        product.id
      )) }) })
    ] })
  ] });
}
export {
  Search as default
};
