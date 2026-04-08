import { Button } from "@/components/ui/button";
import { LogIn, ShieldAlert } from "lucide-react";
import { useAuth } from "../hooks/useAuth";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, isInitializing, login } = useAuth();

  if (isInitializing) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          <p className="text-muted-foreground font-body text-sm">
            Checking authentication...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div
        className="flex items-center justify-center min-h-[60vh]"
        data-ocid="protected-route-gate"
      >
        <div className="text-center max-w-md px-6 py-12 bg-card rounded-xl border border-border shadow-sm animate-fade-in">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
            <ShieldAlert className="w-7 h-7 text-primary" />
          </div>
          <h2 className="font-display text-2xl font-bold text-foreground mb-2">
            Login Required
          </h2>
          <p className="text-muted-foreground font-body text-sm mb-6 leading-relaxed">
            You need to be logged in to access your wishlist. Login with
            Internet Identity — it's free, fast, and completely secure.
          </p>
          <Button
            onClick={login}
            className="w-full"
            size="lg"
            data-ocid="protected-route-login-cta"
          >
            <LogIn className="w-4 h-4 mr-2" />
            Login with Internet Identity
          </Button>
          <p className="text-xs text-muted-foreground mt-4">
            No password required. No personal data stored.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
