import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { LoginButton } from "./components/LoginButton";
import { useAuth } from "./hooks/useAuth";
import { useWishlist } from "./hooks/useBackend";

interface LayoutProps {
  children: React.ReactNode;
  showSearch?: boolean;
}

function CompactSearchBar() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      navigate({ to: "/search", search: { q: query.trim(), category: "" } });
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex-1 max-w-xl"
      data-ocid="header-search-form"
    >
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products across Amazon, Flipkart..."
          className="pl-9 h-9 text-sm bg-muted/30 border-border focus:bg-background"
          data-ocid="header-search-input"
        />
      </div>
    </form>
  );
}

export function Layout({ children, showSearch = true }: LayoutProps) {
  const { isAuthenticated, principalId } = useAuth();
  const { data: wishlist } = useWishlist(isAuthenticated);
  const wishlistCount = wishlist?.length ?? 0;
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card border-b border-border shadow-xs">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 h-14">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 flex-shrink-0 group"
              data-ocid="header-logo"
            >
              <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center transition-smooth group-hover:scale-105">
                <ShoppingBag className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-display text-lg font-bold text-foreground tracking-tight">
                PriceHunt
              </span>
            </Link>

            {/* Compact search — hidden on home */}
            {showSearch && !isHome && (
              <div className="flex-1 hidden sm:flex">
                <CompactSearchBar />
              </div>
            )}

            <div className="flex-1 sm:hidden" />

            {/* Right actions */}
            <div className="flex items-center gap-2">
              {/* Wishlist icon — auth gated */}
              {isAuthenticated && (
                <Link to="/wishlist" data-ocid="header-wishlist-btn">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="relative"
                    aria-label="Wishlist"
                  >
                    <Heart className="w-5 h-5" />
                    {wishlistCount > 0 && (
                      <Badge
                        className="absolute -top-1 -right-1 h-4 w-4 p-0 text-[9px] flex items-center justify-center bg-primary text-primary-foreground"
                        data-ocid="wishlist-badge"
                      >
                        {wishlistCount}
                      </Badge>
                    )}
                  </Button>
                </Link>
              )}

              {/* Principal ID label — shown when authenticated */}
              {isAuthenticated && principalId && (
                <span
                  className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono text-muted-foreground bg-muted/50 border border-border rounded px-2 py-1 max-w-[100px] truncate"
                  title={principalId}
                  data-ocid="user-principal-label"
                >
                  {principalId.slice(0, 8)}…
                </span>
              )}

              <LoginButton
                variant="default"
                size="sm"
                showLabel={false}
                className="hidden sm:flex"
              />

              {/* Mobile menu toggle */}
              <Button
                variant="ghost"
                size="icon"
                className="sm:hidden"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label="Toggle menu"
                data-ocid="mobile-menu-toggle"
              >
                {menuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </Button>
            </div>
          </div>

          {/* Mobile search — on non-home pages */}
          {showSearch && !isHome && (
            <div className="pb-3 sm:hidden">
              <CompactSearchBar />
            </div>
          )}

          {/* Mobile dropdown */}
          {menuOpen && (
            <div className="sm:hidden pb-4 border-t border-border mt-2 pt-3 flex flex-col gap-2">
              <LoginButton variant="default" showLabel />
            </div>
          )}
        </div>
      </header>

      {/* Main */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-auto">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-primary flex items-center justify-center">
                <ShoppingBag className="w-3 h-3 text-primary-foreground" />
              </div>
              <span className="font-display font-semibold text-foreground">
                PriceHunt
              </span>
              <span>·</span>
              <span>Compare prices across all major Indian retailers</span>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span>
                © {new Date().getFullYear()}. Built with love using{" "}
                <a
                  href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  caffeine.ai
                </a>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
