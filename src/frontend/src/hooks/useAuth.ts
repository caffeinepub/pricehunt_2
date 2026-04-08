import { useInternetIdentity } from "@caffeineai/core-infrastructure";

export function useAuth() {
  const { identity, login, clear, loginStatus, isInitializing, isLoggingIn } =
    useInternetIdentity();

  const isAuthenticated = !!identity;
  const isLoading = isInitializing || isLoggingIn;

  const principalId = identity?.getPrincipal().toText();

  return {
    identity,
    isAuthenticated,
    isLoading,
    isInitializing,
    isLoggingIn,
    loginStatus,
    principalId,
    login,
    logout: clear,
  };
}
