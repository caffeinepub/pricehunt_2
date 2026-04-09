import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import {
  CheckCircle2,
  ClipboardCopy,
  Heart,
  LogOut,
  Search,
  ShieldCheck,
  User,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useWishlist } from "../hooks/useBackend";

function getInitials(principalId: string): string {
  // Use first 2 alphanumeric chars of principal
  const chars = principalId.replace(/[^a-zA-Z0-9]/g, "");
  return (chars.slice(0, 2) ?? "U").toUpperCase();
}

function truncatePrincipal(id: string): string {
  if (id.length <= 20) return id;
  return `${id.slice(0, 16)}...`;
}

export function UserProfilePanel() {
  const { isAuthenticated, principalId, logout } = useAuth();
  const { data: wishlist } = useWishlist(isAuthenticated);
  const wishlistCount = wishlist?.length ?? 0;
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    if (!principalId) return;
    await navigator.clipboard.writeText(principalId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const initials = principalId ? getInitials(principalId) : "U";

  return (
    <AnimatePresence>
      {isAuthenticated && (
        <motion.aside
          key="profile-panel"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 40 }}
          transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
          className="hidden lg:flex flex-col w-72 flex-shrink-0"
          aria-label="User profile panel"
          data-ocid="user-profile-panel"
        >
          {/* Sticky inner container */}
          <div
            className="sticky top-20 flex flex-col gap-3 rounded-2xl p-0.5"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.52 0.18 152 / 0.7) 0%, oklch(0.68 0.16 55 / 0.5) 100%)",
              boxShadow:
                "0 0 32px oklch(0.52 0.18 152 / 0.18), 0 4px 24px oklch(0 0 0 / 0.12)",
            }}
          >
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background:
                  "linear-gradient(160deg, oklch(0.99 0.003 260 / 0.97) 0%, oklch(0.97 0.007 152 / 0.96) 100%)",
                backdropFilter: "blur(16px)",
              }}
            >
              {/* Avatar + name section */}
              <div
                className="px-5 py-5 flex flex-col items-center gap-3"
                style={{
                  background:
                    "radial-gradient(ellipse 90% 80% at 50% -10%, oklch(0.52 0.18 152 / 0.1) 0%, transparent 70%)",
                }}
              >
                {/* Avatar circle */}
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    delay: 0.1,
                    duration: 0.4,
                    type: "spring",
                    stiffness: 200,
                  }}
                  className="relative"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-white font-display font-bold text-xl select-none"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.48 0.17 165) 50%, oklch(0.56 0.19 142) 100%)",
                      boxShadow:
                        "0 0 0 3px oklch(0.52 0.18 152 / 0.25), 0 4px 16px oklch(0.52 0.18 152 / 0.4)",
                    }}
                    aria-label="User avatar"
                  >
                    {initials}
                  </div>
                  {/* Active dot */}
                  <div
                    className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full border-2 border-card"
                    style={{ background: "oklch(0.65 0.19 145)" }}
                    title="Active"
                  />
                </motion.div>

                {/* My Account label */}
                <div className="text-center">
                  <h2 className="font-display font-bold text-sm text-foreground tracking-wide">
                    My Account
                  </h2>
                  <Badge
                    className="mt-1 text-[10px] px-2 py-0 h-4 font-semibold"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.52 0.18 152 / 0.15) 0%, oklch(0.65 0.19 145 / 0.1) 100%)",
                      color: "oklch(0.42 0.16 152)",
                      border: "1px solid oklch(0.52 0.18 152 / 0.3)",
                    }}
                    data-ocid="profile-active-badge"
                  >
                    <ShieldCheck className="w-2.5 h-2.5 mr-0.5" />
                    Active
                  </Badge>
                </div>
              </div>

              <Separator className="opacity-50" />

              {/* Principal ID */}
              <div className="px-5 py-4 space-y-1.5">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Principal ID
                </p>
                <button
                  type="button"
                  className="w-full flex items-center gap-2 rounded-lg px-3 py-2 group cursor-pointer text-left"
                  style={{
                    background: "oklch(0.94 0.008 260 / 0.6)",
                    border: "1px solid oklch(0.9 0.008 260)",
                  }}
                  onClick={handleCopy}
                  title={principalId}
                  data-ocid="principal-id-copy"
                >
                  <User className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                  <span className="font-mono text-[11px] text-foreground flex-1 min-w-0 truncate">
                    {principalId ? truncatePrincipal(principalId) : "—"}
                  </span>
                  <span
                    className="flex-shrink-0 transition-fast"
                    aria-label={copied ? "Copied!" : "Copy principal ID"}
                  >
                    {copied ? (
                      <CheckCircle2
                        className="w-3.5 h-3.5"
                        style={{ color: "oklch(0.65 0.19 145)" }}
                      />
                    ) : (
                      <ClipboardCopy className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-fast" />
                    )}
                  </span>
                </button>
                {copied && (
                  <p
                    className="text-[10px] text-center font-medium"
                    style={{ color: "oklch(0.55 0.18 152)" }}
                  >
                    Copied to clipboard!
                  </p>
                )}
              </div>

              <Separator className="opacity-50" />

              {/* Stats row */}
              <div className="px-5 py-4 grid grid-cols-2 gap-3">
                {/* Wishlist count */}
                <Link to="/wishlist" data-ocid="profile-wishlist-stat">
                  <div
                    className="rounded-xl p-3 text-center transition-smooth hover:scale-[1.03] cursor-pointer"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.52 0.18 152 / 0.08) 0%, oklch(0.52 0.18 152 / 0.03) 100%)",
                      border: "1px solid oklch(0.52 0.18 152 / 0.2)",
                    }}
                  >
                    <Heart
                      className="w-4 h-4 mx-auto mb-1"
                      style={{ color: "oklch(0.52 0.18 152)" }}
                    />
                    <p
                      className="font-display font-bold text-lg leading-none"
                      style={{ color: "oklch(0.52 0.18 152)" }}
                    >
                      {wishlistCount}
                    </p>
                    <p className="text-[10px] text-muted-foreground mt-0.5 font-medium">
                      Saved
                    </p>
                  </div>
                </Link>

                {/* Member status */}
                <div
                  className="rounded-xl p-3 text-center"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.68 0.16 55 / 0.08) 0%, oklch(0.68 0.16 55 / 0.03) 100%)",
                    border: "1px solid oklch(0.68 0.16 55 / 0.2)",
                  }}
                >
                  <ShieldCheck
                    className="w-4 h-4 mx-auto mb-1"
                    style={{ color: "oklch(0.58 0.16 55)" }}
                  />
                  <p
                    className="font-display font-bold text-[11px] leading-none"
                    style={{ color: "oklch(0.48 0.14 55)" }}
                  >
                    Member
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-0.5 font-medium">
                    {new Date().getFullYear()}
                  </p>
                </div>
              </div>

              <Separator className="opacity-50" />

              {/* Quick links */}
              <div className="px-5 py-4 space-y-2">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-2">
                  Quick Links
                </p>
                <Link
                  to="/wishlist"
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-foreground transition-smooth hover:bg-primary/8 hover:text-primary group"
                  data-ocid="profile-goto-wishlist"
                >
                  <Heart className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-fast flex-shrink-0" />
                  <span>My Wishlist</span>
                  {wishlistCount > 0 && (
                    <Badge
                      className="ml-auto text-[10px] h-4 px-1.5 text-white"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.65 0.19 145) 100%)",
                      }}
                    >
                      {wishlistCount}
                    </Badge>
                  )}
                </Link>
                <Link
                  to="/search"
                  search={{ q: "", category: "" }}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-foreground transition-smooth hover:bg-primary/8 hover:text-primary group"
                  data-ocid="profile-goto-search"
                >
                  <Search className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-fast flex-shrink-0" />
                  <span>Search Products</span>
                </Link>
              </div>

              <Separator className="opacity-50" />

              {/* Sign out */}
              <div className="px-5 py-4">
                <Button
                  variant="ghost"
                  className="w-full flex items-center gap-2 text-sm font-semibold rounded-lg transition-smooth hover:bg-destructive/10 hover:text-destructive"
                  onClick={logout}
                  data-ocid="profile-signout-btn"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </Button>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
