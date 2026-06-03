import { useAuthState } from "@/hooks/useAuthState";
import { useProfile } from "@/hooks/useProfile";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export function LoginPage() {
  const { isLoggedIn, isLoading, login } = useAuthState();
  const { data: profile } = useProfile();
  if (isLoggedIn && profile) {
    return (
      <div className="space-y-6" data-ocid="login.page">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="p-2 rounded-lg hover:bg-muted transition-smooth"
            data-ocid="login.back_link"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="font-display text-xl font-bold text-foreground">
            My Profile
          </h1>
        </div>

        <div
          className="border border-border rounded-2xl p-5 space-y-3 shadow-card"
          style={{
            backgroundColor: "rgba(255,255,255,0.80)",
            backdropFilter: "blur(8px)",
          }}
        >
          <div>
            <p className="text-xs text-muted-foreground font-body uppercase tracking-wide">
              Name
            </p>
            <p className="font-body text-foreground mt-0.5">
              {profile.name || "—"}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground font-body uppercase tracking-wide">
              Email
            </p>
            <p className="font-body text-foreground mt-0.5">
              {profile.email || "—"}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground font-body uppercase tracking-wide">
              Phone
            </p>
            <p className="font-body text-foreground mt-0.5">
              {profile.phone || "—"}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground font-body uppercase tracking-wide">
              Address
            </p>
            <p className="font-body text-foreground mt-0.5">
              {profile.address || "—"}
            </p>
          </div>
        </div>

        <p className="text-xs text-muted-foreground font-body text-center">
          Profile is auto-filled when you submit a request.
        </p>
      </div>
    );
  }

  return (
    <div
      className="space-y-6 flex flex-col items-center text-center py-10"
      data-ocid="login.page"
    >
      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
        <svg
          className="w-8 h-8 text-primary"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
      </div>
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">
          Sign In
        </h1>
        <p className="mt-2 text-muted-foreground font-body text-sm max-w-xs mx-auto">
          Sign in to save your information and pre-fill future requests
          automatically.
        </p>
      </div>

      <button
        type="button"
        onClick={login}
        disabled={isLoading}
        className="btn-primary w-full max-w-xs"
        data-ocid="login.signin_button"
      >
        {isLoading ? "Connecting..." : "Sign In with Internet Identity"}
      </button>

      <Link
        to="/"
        className="text-sm text-muted-foreground hover:text-foreground transition-colors font-body"
        data-ocid="login.continue_guest_link"
      >
        Continue as Guest instead
      </Link>
    </div>
  );
}
