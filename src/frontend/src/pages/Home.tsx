import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Flame,
  Heart,
  IndianRupee,
  Search,
  Shield,
  Store,
  TrendingUp,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { LoadingGrid } from "../components/LoadingGrid";
import { LoginButton } from "../components/LoginButton";
import { ProductCard } from "../components/ProductCard";
import { useAuth } from "../hooks/useAuth";
import { useFeaturedProducts } from "../hooks/useBackend";
import { formatPrice, getLowestPrice } from "../types";

const TRENDING_SEARCHES = [
  "Sony WH-1000XM5",
  "iPhone 15 Pro",
  "Samsung Galaxy S24",
  "Nike Air Max",
  "Instant Pot",
];

const STATS = [
  { icon: <Store className="w-5 h-5" />, value: "50+", label: "Retailers" },
  {
    icon: <IndianRupee className="w-5 h-5" />,
    value: "10M+",
    label: "Products",
  },
  {
    icon: <TrendingUp className="w-5 h-5" />,
    value: "40%",
    label: "Avg. Savings",
  },
];

// First 6 featured retailers always visible
const RETAILERS_FEATURED = [
  { name: "Amazon", color: "oklch(0.72 0.14 55)", emoji: "📦" },
  { name: "Flipkart", color: "oklch(0.55 0.18 260)", emoji: "🛒" },
  { name: "Myntra", color: "oklch(0.55 0.2 330)", emoji: "👗" },
  { name: "Croma", color: "oklch(0.52 0.18 152)", emoji: "📱" },
  { name: "Meesho", color: "oklch(0.55 0.2 300)", emoji: "🛍️" },
  { name: "Reliance Digital", color: "oklch(0.55 0.22 25)", emoji: "⚡" },
];

// All additional platforms (shown when expanded)
const RETAILERS_MORE = [
  { name: "Tata Cliq", color: "oklch(0.52 0.2 25)", emoji: "🏷️" },
  { name: "Nykaa", color: "oklch(0.58 0.22 350)", emoji: "💄" },
  { name: "Ajio", color: "oklch(0.48 0.2 300)", emoji: "👔" },
  { name: "Snapdeal", color: "oklch(0.62 0.2 30)", emoji: "🔥" },
  { name: "ShopClues", color: "oklch(0.55 0.18 50)", emoji: "🏪" },
  { name: "Paytm Mall", color: "oklch(0.48 0.18 210)", emoji: "💰" },
  { name: "Pepperfry", color: "oklch(0.58 0.18 40)", emoji: "🛋️" },
  { name: "Urban Ladder", color: "oklch(0.52 0.16 152)", emoji: "🪑" },
  { name: "BigBasket", color: "oklch(0.52 0.2 130)", emoji: "🥦" },
  { name: "Blinkit", color: "oklch(0.72 0.2 90)", emoji: "⚡" },
  { name: "Swiggy Instamart", color: "oklch(0.65 0.2 45)", emoji: "🛵" },
  { name: "JioMart", color: "oklch(0.52 0.22 25)", emoji: "🛒" },
  { name: "1mg", color: "oklch(0.52 0.2 152)", emoji: "💊" },
  { name: "Pharmeasy", color: "oklch(0.48 0.2 210)", emoji: "🏥" },
  { name: "Netmeds", color: "oklch(0.55 0.18 200)", emoji: "💉" },
  { name: "Healthkart", color: "oklch(0.55 0.2 152)", emoji: "💪" },
  { name: "Decathlon", color: "oklch(0.48 0.22 240)", emoji: "⚽" },
  { name: "FirstCry", color: "oklch(0.62 0.22 350)", emoji: "🍼" },
  { name: "Babyoye", color: "oklch(0.65 0.18 50)", emoji: "🧸" },
  { name: "Bewakoof", color: "oklch(0.48 0.2 260)", emoji: "😎" },
  { name: "Lenskart", color: "oklch(0.52 0.18 210)", emoji: "👓" },
  { name: "Titan", color: "oklch(0.48 0.18 45)", emoji: "⌚" },
  { name: "Tanishq", color: "oklch(0.62 0.16 60)", emoji: "💍" },
  { name: "Malabar Gold", color: "oklch(0.68 0.18 70)", emoji: "🥇" },
  { name: "Fabindia", color: "oklch(0.55 0.16 50)", emoji: "🪡" },
  { name: "FabAlley", color: "oklch(0.55 0.22 330)", emoji: "👠" },
  { name: "W for Woman", color: "oklch(0.52 0.2 310)", emoji: "👒" },
  { name: "Bata", color: "oklch(0.48 0.18 25)", emoji: "👟" },
  { name: "Metro Shoes", color: "oklch(0.45 0.16 30)", emoji: "👞" },
  { name: "Lifestyle", color: "oklch(0.52 0.2 260)", emoji: "🛍️" },
  { name: "Westside", color: "oklch(0.48 0.18 310)", emoji: "👗" },
  { name: "Pantaloons", color: "oklch(0.52 0.2 240)", emoji: "👖" },
  { name: "Max Fashion", color: "oklch(0.52 0.2 200)", emoji: "🧥" },
  { name: "Puma", color: "oklch(0.45 0.18 30)", emoji: "🐾" },
  { name: "Nike", color: "oklch(0.3 0.02 260)", emoji: "✔️" },
  { name: "Adidas", color: "oklch(0.35 0.02 260)", emoji: "🔲" },
  { name: "Reebok", color: "oklch(0.48 0.2 25)", emoji: "🏃" },
  { name: "Campus", color: "oklch(0.55 0.2 152)", emoji: "🏅" },
  { name: "Liberty Shoes", color: "oklch(0.52 0.18 40)", emoji: "🥾" },
  { name: "Sparx", color: "oklch(0.55 0.22 210)", emoji: "⚡" },
  { name: "Woodland", color: "oklch(0.45 0.16 80)", emoji: "🌲" },
  { name: "Boat", color: "oklch(0.48 0.2 260)", emoji: "🎧" },
  { name: "Noise", color: "oklch(0.52 0.2 300)", emoji: "🔊" },
  { name: "Vijay Sales", color: "oklch(0.55 0.2 25)", emoji: "📺" },
];

const FEATURES = [
  {
    icon: <Zap className="w-6 h-6" />,
    iconBg:
      "linear-gradient(135deg, oklch(0.75 0.16 95) 0%, oklch(0.72 0.14 55) 100%)",
    title: "Real-time prices",
    desc: "Live prices from all major Indian e-commerce platforms updated every hour.",
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    iconBg:
      "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.58 0.2 162) 100%)",
    title: "Maximum savings",
    desc: "We highlight the best deal automatically so you always buy at the lowest price.",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    iconBg:
      "linear-gradient(135deg, oklch(0.55 0.18 260) 0%, oklch(0.52 0.16 240) 100%)",
    title: "Trusted & secure",
    desc: "Login with Internet Identity — no passwords, no personal data stored on servers.",
  },
];

export default function Home() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const { data: featured, isLoading } = useFeaturedProducts();
  const { isAuthenticated } = useAuth();
  const [retailersExpanded, setRetailersExpanded] = useState(false);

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
      <section
        className="relative overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 90% 70% at 50% -5%, oklch(0.52 0.18 152 / 0.22) 0%, transparent 65%), radial-gradient(ellipse 50% 50% at 85% 60%, oklch(0.68 0.16 55 / 0.12) 0%, transparent 60%), oklch(0.11 0.016 260)",
        }}
      >
        <div
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none"
          style={{
            background: "oklch(0.52 0.18 152 / 0.12)",
            transform: "translate(-50%, -50%)",
          }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full blur-3xl pointer-events-none"
          style={{ background: "oklch(0.68 0.16 55 / 0.1)" }}
        />

        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="text-center max-w-3xl mx-auto"
          >
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-7 border"
              style={{
                background: "oklch(0.52 0.18 152 / 0.15)",
                borderColor: "oklch(0.52 0.18 152 / 0.3)",
                color: "oklch(0.72 0.16 152)",
              }}
            >
              <Flame className="w-3.5 h-3.5" />
              Compare prices across 50+ Indian retailers
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight mb-5">
              Find the <span className="gradient-text">best price</span>
              <br />
              on anything, instantly
            </h1>

            <p className="text-white/60 text-lg mb-10 max-w-xl mx-auto leading-relaxed font-body">
              Search any product and compare prices across Amazon, Flipkart,
              Myntra, Croma, and dozens more — all in one place.
            </p>

            {/* Search bar */}
            <form
              onSubmit={handleSearch}
              className="relative max-w-2xl mx-auto"
              data-ocid="hero-search-form"
            >
              <div
                className="flex items-center rounded-2xl overflow-hidden transition-smooth"
                style={{
                  background: "oklch(1 0 0 / 0.08)",
                  border: "1px solid oklch(1 0 0 / 0.15)",
                  backdropFilter: "blur(12px)",
                  boxShadow:
                    "0 8px 40px oklch(0 0 0 / 0.3), 0 0 0 1px oklch(1 0 0 / 0.05)",
                }}
              >
                <Search
                  className="w-5 h-5 ml-5 flex-shrink-0"
                  style={{ color: "oklch(1 0 0 / 0.5)" }}
                />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search for headphones, mobiles, shoes..."
                  className="search-input-hero flex-1 bg-transparent border-none outline-none px-4 py-4 text-white placeholder-white/40"
                  data-ocid="hero-search-input"
                />
                <div className="p-2">
                  <Button
                    type="submit"
                    disabled={!query.trim()}
                    className="px-6 py-2.5 rounded-xl font-semibold text-sm"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.62 0.18 162) 100%)",
                      color: "white",
                      boxShadow: "0 2px 12px oklch(0.52 0.18 152 / 0.5)",
                      border: "none",
                    }}
                    data-ocid="hero-search-submit"
                  >
                    Search
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Button>
                </div>
              </div>
            </form>

            {/* Trending searches */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-5">
              <span className="text-xs text-white/40 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5" />
                Trending:
              </span>
              {TRENDING_SEARCHES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => handleTrendingClick(term)}
                  className="text-xs px-3 py-1 rounded-full border transition-smooth hover:scale-105"
                  style={{
                    background: "oklch(1 0 0 / 0.06)",
                    borderColor: "oklch(1 0 0 / 0.15)",
                    color: "oklch(1 0 0 / 0.65)",
                  }}
                  data-ocid={`trending-${term.replace(/\s+/g, "-").toLowerCase()}`}
                >
                  {term}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Stats strip */}
          <div className="flex items-center justify-center gap-8 md:gap-14 mt-14">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.06, duration: 0.3 }}
                className="flex flex-col items-center gap-1 text-center"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-1"
                  style={{
                    background: "oklch(1 0 0 / 0.08)",
                    border: "1px solid oklch(1 0 0 / 0.12)",
                    color: "oklch(0.72 0.16 152)",
                  }}
                >
                  {stat.icon}
                </div>
                <span className="font-display font-bold text-xl text-white">
                  {stat.value}
                </span>
                <span className="text-xs text-white/45 font-medium">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Retailers strip */}
      <section className="bg-muted/50 border-b border-border py-4">
        <div className="container mx-auto px-4">
          {/* Featured row */}
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
            <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">
              Prices from
            </span>
            {RETAILERS_FEATURED.map((r) => (
              <div
                key={r.name}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card transition-smooth hover-lift"
              >
                <span className="text-sm leading-none">{r.emoji}</span>
                <span className="text-xs font-semibold text-foreground">
                  {r.name}
                </span>
              </div>
            ))}

            {/* Expand button */}
            <button
              type="button"
              onClick={() => setRetailersExpanded((v) => !v)}
              className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border border-dashed transition-all duration-200 hover:scale-105 active:scale-95"
              style={{
                background: retailersExpanded
                  ? "oklch(0.52 0.18 152 / 0.15)"
                  : "transparent",
                borderColor: retailersExpanded
                  ? "oklch(0.52 0.18 152 / 0.5)"
                  : "oklch(0.5 0.02 260 / 0.4)",
                color: retailersExpanded
                  ? "oklch(0.72 0.16 152)"
                  : "oklch(0.6 0.02 260)",
              }}
              data-ocid="retailers-expand-btn"
            >
              {retailersExpanded ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5" />
                  Show less
                </>
              ) : (
                <>
                  + {RETAILERS_MORE.length} more
                  <ChevronDown className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>

          {/* Expanded grid */}
          <AnimatePresence>
            {retailersExpanded && (
              <motion.div
                key="retailers-expanded"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="overflow-hidden"
              >
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground font-medium mb-3 text-center">
                    All {RETAILERS_MORE.length + RETAILERS_FEATURED.length}{" "}
                    platforms tracked
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {RETAILERS_MORE.map((r, i) => (
                      <motion.div
                        key={r.name}
                        initial={{ opacity: 0, scale: 0.88 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.012, duration: 0.18 }}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card transition-smooth hover-lift cursor-default"
                        style={{
                          borderLeftColor: r.color,
                          borderLeftWidth: "2px",
                        }}
                      >
                        <span className="text-sm leading-none">{r.emoji}</span>
                        <span className="text-xs font-semibold text-foreground">
                          {r.name}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                  <div className="flex justify-center mt-4">
                    <button
                      type="button"
                      onClick={() => setRetailersExpanded(false)}
                      className="flex items-center gap-1.5 text-xs font-semibold px-4 py-1.5 rounded-full border transition-all duration-150 hover:scale-105 active:scale-95"
                      style={{
                        background: "oklch(0.52 0.18 152 / 0.1)",
                        borderColor: "oklch(0.52 0.18 152 / 0.35)",
                        color: "oklch(0.65 0.16 152)",
                      }}
                      data-ocid="retailers-collapse-btn"
                    >
                      <ChevronUp className="w-3.5 h-3.5" />
                      Show less
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Sign-in prompt banner — only for unauthenticated users */}
      {!isAuthenticated && (
        <motion.section
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="relative overflow-hidden border-b border-border"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.52 0.18 152 / 0.1) 0%, oklch(0.68 0.16 55 / 0.06) 100%)",
          }}
          data-ocid="signin-prompt-banner"
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 50% 120% at 0% 50%, oklch(0.52 0.18 152 / 0.08) 0%, transparent 70%)",
            }}
          />
          <div className="container mx-auto px-4 py-4 relative">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.60 0.18 162) 100%)",
                    boxShadow: "0 2px 10px oklch(0.52 0.18 152 / 0.35)",
                  }}
                >
                  <Heart className="w-4 h-4 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-foreground text-sm leading-tight">
                    Sign in to save products &amp; track prices
                  </p>
                  <p className="text-muted-foreground text-xs mt-0.5">
                    Add items to your wishlist and get notified on price drops —
                    free, no password needed.
                  </p>
                </div>
              </div>
              <LoginButton
                variant="prominent"
                size="sm"
                showLabel
                className="flex-shrink-0 font-semibold px-5"
              />
            </div>
          </div>
        </motion.section>
      )}

      {/* Featured products */}
      <section className="bg-background py-14">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25 }}
            className="flex items-end justify-between mb-8"
          >
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-1 h-6 rounded-full"
                  style={{
                    background:
                      "linear-gradient(180deg, oklch(0.52 0.18 152) 0%, oklch(0.68 0.16 55) 100%)",
                  }}
                />
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  Hot deals
                </span>
              </div>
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
              className="hidden sm:flex items-center gap-1.5 hover:border-primary/50 hover:text-primary transition-smooth"
              data-ocid="view-all-products-btn"
            >
              View all
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </motion.div>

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
                  transition={{ delay: i * 0.02, duration: 0.25 }}
                >
                  <ProductCard
                    product={product}
                    onClick={() => handleProductClick(product.id)}
                    isLowestPrice={i === 0}
                  />
                </motion.div>
              ))}
            </div>
          )}

          <div className="flex justify-center mt-8 sm:hidden">
            <Button
              variant="outline"
              onClick={() =>
                navigate({ to: "/search", search: { q: "", category: "" } })
              }
              className="w-full max-w-xs"
              data-ocid="view-all-mobile-btn"
            >
              View all products
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        className="py-14 border-t border-border"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.96 0.008 260) 0%, oklch(0.98 0.005 260) 100%)",
        }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25 }}
            className="text-center mb-10"
          >
            <h2 className="section-title mb-2">Why PriceHunt?</h2>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">
              The smartest way to shop online in India.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {FEATURES.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.25 }}
                className="flex flex-col items-start gap-4 p-6 bg-card rounded-2xl border border-border hover-lift"
              >
                <div
                  className="p-3 rounded-xl text-white"
                  style={{ background: feat.iconBg }}
                >
                  {feat.icon}
                </div>
                <div>
                  <h3 className="subsection-title mb-1.5">{feat.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
            className="relative overflow-hidden rounded-2xl px-8 py-10 text-center"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.11 0.016 260) 0%, oklch(0.16 0.02 260) 100%)",
              border: "1px solid oklch(1 0 0 / 0.08)",
            }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 60% 80% at 50% 50%, oklch(0.52 0.18 152 / 0.12) 0%, transparent 70%)",
              }}
            />
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-3 relative">
              Start saving money today
            </h2>
            <p className="text-white/55 text-sm mb-6 relative max-w-md mx-auto">
              Search any product and instantly find the best price across all
              major Indian platforms.
            </p>
            <Button
              onClick={() => {
                inputRef.current?.focus();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="relative text-white font-semibold px-8 py-3 rounded-xl"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.68 0.16 55) 100%)",
                boxShadow: "0 4px 20px oklch(0.52 0.18 152 / 0.4)",
                border: "none",
              }}
              data-ocid="cta-start-search-btn"
            >
              Search now
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
