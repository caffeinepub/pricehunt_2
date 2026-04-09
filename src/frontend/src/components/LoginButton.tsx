import { Button } from "@/components/ui/button";
import { Loader2, LogIn, LogOut } from "lucide-react";
import { useAuth } from "../hooks/useAuth";

interface LoginButtonProps {
  variant?: "default" | "outline" | "ghost" | "prominent";
  size?: "default" | "sm" | "lg";
  showLabel?: boolean;
  className?: string;
}

export function LoginButton({
  variant = "default",
  size = "default",
  showLabel = true,
  className,
}: LoginButtonProps) {
  const { isAuthenticated, isLoading, login, logout } = useAuth();

  const isProminent = variant === "prominent";
  const buttonVariant = isProminent ? "default" : variant;

  const prominentStyle = isProminent
    ? {
        background:
          "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.60 0.18 162) 100%)",
        boxShadow:
          "0 2px 12px oklch(0.52 0.18 152 / 0.45), 0 0 0 1px oklch(0.52 0.18 152 / 0.2)",
        border: "none",
        color: "white",
      }
    : undefined;

  if (isLoading) {
    return (
      <Button
        variant={buttonVariant}
        size={size}
        disabled
        className={className}
        style={prominentStyle}
        data-ocid="auth-btn-loading"
      >
        <Loader2 className="w-4 h-4 animate-spin" />
        {showLabel && <span className="ml-2">Loading...</span>}
      </Button>
    );
  }

  if (isAuthenticated) {
    return (
      <Button
        variant="outline"
        size={size}
        onClick={logout}
        className={className}
        data-ocid="auth-btn-logout"
      >
        <LogOut className="w-4 h-4" />
        {showLabel && <span className="ml-2">Logout</span>}
      </Button>
    );
  }

  return (
    <Button
      variant={buttonVariant}
      size={size}
      onClick={login}
      className={className}
      style={prominentStyle}
      data-ocid="auth-btn-login"
    >
      <LogIn className="w-4 h-4" />
      {showLabel && <span className="ml-2">Sign In</span>}
    </Button>
  );
}
