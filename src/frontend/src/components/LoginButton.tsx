import { Button } from "@/components/ui/button";
import { Loader2, LogIn, LogOut } from "lucide-react";
import { useAuth } from "../hooks/useAuth";

interface LoginButtonProps {
  variant?: "default" | "outline" | "ghost";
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

  if (isLoading) {
    return (
      <Button
        variant={variant}
        size={size}
        disabled
        className={className}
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
      variant={variant}
      size={size}
      onClick={login}
      className={className}
      data-ocid="auth-btn-login"
    >
      <LogIn className="w-4 h-4" />
      {showLabel && <span className="ml-2">Login</span>}
    </Button>
  );
}
