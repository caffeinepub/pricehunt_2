import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { LoginButton } from "./components/LoginButton";
import { UserProfilePanel } from "./components/UserProfilePanel";
import { useAuth } from "./hooks/useAuth";
import { useWishlist } from "./hooks/useBackend";

interface LayoutProps {
  children: React.ReactNode;
  showSearch?: boolean;
}

// Helpers inlined (same logic as UserProfilePanel)
function getInitials(principalId: string): string {
  const chars = principalId.replace(/[^a-zA-Z0-9]/g, "");
  return (chars.slice(0, 2) ?? "U").toUpperCase();
}

function truncatePrincipal(id: string): string {
  if (id.length <= 20) return id;
  return `${id.slice(0, 10)}...${id.slice(-6)}`;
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
          placeholder="Search products across Amazon, Flipkart, Croma..."
          className="pl-9 h-9 text-sm bg-muted/30 border-border focus:bg-background focus:border-primary/50 transition-smooth rounded-lg"
          data-ocid="header-search-input"
        />
      </div>
    </form>
  );
}

function ProfileDropdown() {
  const { principalId, logout } = useAuth();
  const { data: wishlist } = useWishlist(true);
  const wishlistCount = wishlist?.length ?? 0;
  const initials = principalId ? getInitials(principalId) : "U";
  const navigate = useNavigate();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Open profile menu"
          data-ocid="header-profile-trigger"
          className="flex items-center justify-center w-8 h-8 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 transition-smooth hover:scale-105"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.48 0.17 165) 50%, oklch(0.56 0.19 142) 100%)",
            boxShadow:
              "0 0 0 2px oklch(0.52 0.18 152 / 0.3), 0 2px 10px oklch(0.52 0.18 152 / 0.4)",
          }}
        >
          <span className="text-white font-display font-bold text-xs select-none leading-none">
            {initials}
          </span>
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-60 p-1.5 rounded-xl border-border/60"
        style={{
          background:
            "linear-gradient(160deg, oklch(0.99 0.003 260 / 0.97) 0%, oklch(0.97 0.007 152 / 0.96) 100%)",
          boxShadow:
            "0 0 28px oklch(0.52 0.18 152 / 0.16), 0 8px 24px oklch(0 0 0 / 0.12)",
          backdropFilter: "blur(16px)",
        }}
        data-ocid="profile-dropdown-content"
      >
        {/* Header: avatar + principal */}
        <div
          className="flex items-center gap-3 px-3 py-3 mb-1 rounded-lg"
          style={{
            background:
              "radial-gradient(ellipse 100% 80% at 50% 0%, oklch(0.52 0.18 152 / 0.1) 0%, transparent 75%)",
          }}
        >
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-white font-display font-bold text-sm flex-shrink-0 select-none"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.48 0.17 165) 50%, oklch(0.56 0.19 142) 100%)",
              boxShadow: "0 2px 8px oklch(0.52 0.18 152 / 0.4)",
            }}
          >
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground leading-none mb-1">
              Principal ID
            </p>
            <p
              className="font-mono text-xs text-foreground truncate"
              title={principalId ?? undefined}
            >
              {principalId ? truncatePrincipal(principalId) : "—"}
            </p>
          </div>
        </div>

        <DropdownMenuSeparator className="my-1" />

        {/* Wishlist */}
        <DropdownMenuItem
          className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg cursor-pointer text-sm font-medium transition-smooth focus:bg-primary/8"
          onSelect={() => navigate({ to: "/wishlist" })}
          data-ocid="profile-dropdown-wishlist"
        >
          <Heart
            className="w-4 h-4 flex-shrink-0"
            style={{ color: "oklch(0.52 0.18 152)" }}
          />
          <span className="flex-1">My Wishlist</span>
          {wishlistCount > 0 && (
            <Badge
              className="text-[10px] h-4 px-1.5 text-white"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.65 0.19 145) 100%)",
              }}
            >
              {wishlistCount}
            </Badge>
          )}
        </DropdownMenuItem>

        <DropdownMenuSeparator className="my-1" />

        {/* Sign Out */}
        <DropdownMenuItem
          variant="destructive"
          className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg cursor-pointer text-sm font-semibold transition-smooth"
          onSelect={logout}
          data-ocid="profile-dropdown-signout"
        >
          <svg
            className="w-4 h-4 flex-shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          <span>Sign Out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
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
      <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-md border-b border-border header-glow">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 h-15 py-2.5">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 flex-shrink-0 group"
              data-ocid="header-logo"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-smooth group-hover:scale-105 group-hover:shadow-accent"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.58 0.19 142) 100%)",
                  boxShadow: "0 2px 10px oklch(0.52 0.18 152 / 0.35)",
                }}
              >
                <ShoppingBag className="w-4 h-4 text-white" />
              </div>
              <span className="font-display text-lg font-bold tracking-tight gradient-text-primary">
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
            <div className="flex items-center gap-1.5">
              {/* Wishlist icon — auth gated */}
              {isAuthenticated && (
                <Link to="/wishlist" data-ocid="header-wishlist-btn">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="relative rounded-lg hover:bg-primary/10 transition-smooth"
                    aria-label="Wishlist"
                  >
                    <Heart className="w-5 h-5" />
                    {wishlistCount > 0 && (
                      <Badge
                        className="absolute -top-0.5 -right-0.5 h-4 w-4 p-0 text-[9px] flex items-center justify-center text-white"
                        style={{
                          background:
                            "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.68 0.16 55) 100%)",
                        }}
                        data-ocid="wishlist-badge"
                      >
                        {wishlistCount}
                      </Badge>
                    )}
                  </Button>
                </Link>
              )}

              {/* Profile avatar dropdown — shown when authenticated (all screen sizes) */}
              {isAuthenticated ? (
                <ProfileDropdown />
              ) : (
                <>
                  {/* Principal ID label — hidden on desktop when profile panel is visible */}
                  {principalId && (
                    <span
                      className="hidden sm:inline-flex lg:hidden items-center gap-1 text-[10px] font-mono text-muted-foreground bg-muted/50 border border-border rounded-md px-2 py-1 max-w-[100px] truncate"
                      title={principalId}
                      data-ocid="user-principal-label"
                    >
                      {principalId.slice(0, 8)}…
                    </span>
                  )}
                  <LoginButton
                    variant="prominent"
                    size="sm"
                    showLabel
                    className="hidden sm:flex items-center gap-1.5 font-semibold transition-smooth hover:scale-[1.03]"
                  />
                </>
              )}

              {/* Mobile menu toggle */}
              <Button
                variant="ghost"
                size="icon"
                className="sm:hidden rounded-lg"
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

          {/* Mobile search */}
          {showSearch && !isHome && (
            <div className="pb-3 sm:hidden">
              <CompactSearchBar />
            </div>
          )}

          {/* Mobile dropdown — only show login when not authenticated */}
          {menuOpen && !isAuthenticated && (
            <div className="sm:hidden pb-4 border-t border-border mt-2 pt-3 flex flex-col gap-2">
              <LoginButton variant="default" showLabel />
            </div>
          )}
        </div>
      </header>

      {/* Body: content + optional right panel */}
      <div className="flex flex-1 min-h-0">
        {/* Main content */}
        <main className="flex-1 min-w-0">{children}</main>

        {/* Profile panel — desktop only, when authenticated */}
        {isAuthenticated && (
          <div className="hidden lg:block w-72 flex-shrink-0 px-4 py-6">
            <UserProfilePanel />
          </div>
        )}
      </div>

      {/* Footer */}
      <footer
        className="border-t border-border mt-auto"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.97 0.006 260) 0%, oklch(0.95 0.008 260) 100%)",
        }}
      >
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.58 0.19 142) 100%)",
                }}
              >
                <ShoppingBag className="w-3.5 h-3.5 text-white" />
              </div>
              <div>
                <p className="font-display font-bold text-foreground text-sm gradient-text-primary">
                  PriceHunt
                </p>
                <p className="text-muted-foreground text-xs">
                  Compare prices across all major Indian retailers
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Sparkles className="w-3 h-3 text-primary" />
              <span>
                © {new Date().getFullYear()}. Built with love using{" "}
                <a
                  href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline font-medium"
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
