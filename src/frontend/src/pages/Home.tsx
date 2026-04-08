import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Search, ShieldCheck, TrendingUp, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { LoadingGrid } from "../components/LoadingGrid";
import { ProductCard } from "../components/ProductCard";
import { useFeaturedProducts } from "../hooks/useBackend";
import { formatPrice, getLowestPrice } from "../types";

const TRENDING_SEARCHES = [
  "Sony WH-1000XM5",
  "iPhone 15 Pro",
  "Samsung Galaxy S24",
  "Instant Pot",
  "Nike Air Max",
];

const RETAILER_LOGOS = [
  { name: "Amazon", icon: "🛒" },
  { name: "Flipkart", icon: "⭐" },
  { name: "Myntra", icon: "👗" },
  { name: "Croma", icon: "🔧" },
  { name: "Meesho", icon: "🎁" },
  { name: "Reliance Digital", icon: "📱" },
];

export default function Home() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const { data: featured, isLoading } = useFeaturedProducts();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      navigate({ to: "/search", search: { q: query.trim(), category: "" } });
    }
  }

  function handleTrendingClick(term: string) {
    navigate({ to: "/search", search: { q: term, category: "" } });
  }

  function handleProductClick(id: string) {
    navigate({ to: "/product/$id", params: { id } });
  }

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-6 border border-primary/20">
              <Zap className="w-3.5 h-3.5" />
              Compare prices across 20+ Indian retailers
            </div>
            <h1 className="hero-title mb-4">
              Find the <span className="text-primary">best price</span>
              <br />
              on anything, instantly
            </h1>
            <p className="font-body text-muted-foreground text-lg mb-8 max-w-xl mx-auto leading-relaxed">
              Search any product and instantly compare prices across Amazon,
              Flipkart, Myntra, Croma, and more.
            </p>

            {/* Search bar */}
            <form
              onSubmit={handleSearch}
              className="relative max-w-2xl mx-auto"
              data-ocid="hero-search-form"
            >
              <div className="flex items-center bg-background border-2 border-border rounded-xl shadow-md focus-within:border-primary transition-smooth overflow-hidden">
                <Search className="w-5 h-5 text-muted-foreground ml-4 flex-shrink-0" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search for headphones, mobiles, shoes..."
                  className="search-input-hero flex-1 bg-transparent border-none outline-none px-4 py-4 text-foreground"
                  data-ocid="hero-search-input"
                />
                <Button
                  type="submit"
                  className="m-2 px-6 py-2.5 rounded-lg"
                  disabled={!query.trim()}
                  data-ocid="hero-search-submit"
                >
                  Search
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </div>
            </form>

            {/* Trending searches */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-5">
              <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5" />
                Trending:
              </span>
              {TRENDING_SEARCHES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => handleTrendingClick(term)}
                  className="filter-pill text-xs hover:bg-primary/10 hover:border-primary/40 hover:text-primary"
                  data-ocid={`trending-${term.replace(/\s+/g, "-").toLowerCase()}`}
                >
                  {term}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Retailers strip */}
      <section className="bg-muted/30 border-b border-border py-5">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-6">
            <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">
              Comparing prices on
            </span>
            {RETAILER_LOGOS.map((r) => (
              <div
                key={r.name}
                className="flex items-center gap-1.5 text-sm font-semibold text-foreground"
              >
                <span className="text-base">{r.icon}</span>
                {r.name}
              </div>
            ))}
            <span className="text-xs text-muted-foreground">+ many more</span>
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-background py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="section-title">Popular right now</h2>
              <p className="text-muted-foreground text-sm mt-1">
                Top products with the best deals today
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                navigate({ to: "/search", search: { q: "", category: "" } })
              }
              data-ocid="view-all-products-btn"
            >
              View all
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </div>

          {isLoading ? (
            <LoadingGrid count={6} />
          ) : (
            <div className="card-grid">
              {(featured ?? []).map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.35 }}
                >
                  <ProductCard
                    product={product}
                    onClick={() => handleProductClick(product.id)}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Value props */}
      <section className="bg-muted/30 border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: <Zap className="w-6 h-6 text-primary" />,
                title: "Real-time prices",
                desc: "Live prices from all major Indian e-commerce platforms in one search.",
              },
              {
                icon: <TrendingUp className="w-6 h-6 text-primary" />,
                title: "Maximum savings",
                desc: "We highlight the best deal so you always buy at the lowest price.",
              },
              {
                icon: <ShieldCheck className="w-6 h-6 text-primary" />,
                title: "Trusted & secure",
                desc: "Login with Internet Identity — no passwords, no personal data stored.",
              },
            ].map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-start gap-3 p-5 bg-card rounded-lg border border-border"
              >
                <div className="p-2.5 rounded-lg bg-primary/10">
                  {feat.icon}
                </div>
                <h3 className="subsection-title">{feat.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feat.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
