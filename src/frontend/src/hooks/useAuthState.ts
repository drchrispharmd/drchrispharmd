import { useInternetIdentity } from "@caffeineai/core-infrastructure";

export type AuthState = "loading" | "guest" | "logged-in";

export interface UseAuthStateResult {
  authState: AuthState;
  isGuest: boolean;
  isLoggedIn: boolean;
  isLoading: boolean;
  login: () => void;
  logout: () => void;
}

export function useAuthState(): UseAuthStateResult {
  const { loginStatus, login, clear } = useInternetIdentity();

  const authState: AuthState =
    loginStatus === "success"
      ? "logged-in"
      : loginStatus === "logging-in"
        ? "loading"
        : "guest";

  return {
    authState,
    isGuest: authState === "guest",
    isLoggedIn: authState === "logged-in",
    isLoading: authState === "loading",
    login,
    logout: clear,
  };
}
