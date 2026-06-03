import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuthState } from "@/hooks/useAuthState";
import { useProfile } from "@/hooks/useProfile";
import { Link, Outlet } from "@tanstack/react-router";
import { ClipboardList, LogOut, UserCircle } from "lucide-react";

export function Layout() {
  const { isLoggedIn, isLoading, logout } = useAuthState();
  const { data: profile } = useProfile();

  const displayName = profile?.name
    ? profile.name.split(" ")[0]
    : isLoggedIn
      ? "Account"
      : "Guest";

  return (
    <div className="w-full overflow-x-hidden">
      {/* Account dropdown — fixed top-right, always visible above everything */}
      <div className="fixed top-3 right-3 z-50">
        {isLoading ? (
          <div className="w-9 h-9 rounded-full bg-black/30 animate-pulse" />
        ) : isLoggedIn ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="flex items-center gap-1.5 pl-2 pr-3 py-1.5 rounded-full bg-black/40 hover:bg-black/60 transition-smooth text-white text-sm font-body font-medium backdrop-blur-sm"
                data-ocid="nav.account_menu"
              >
                <UserCircle className="w-5 h-5 text-white/80" />
                <span className="max-w-[72px] truncate">{displayName}</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem asChild>
                <Link
                  to="/history"
                  className="flex items-center gap-2"
                  data-ocid="nav.history_link"
                >
                  <ClipboardList className="w-4 h-4" />
                  My Requests
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link
                  to="/login"
                  className="flex items-center gap-2"
                  data-ocid="nav.profile_link"
                >
                  <UserCircle className="w-4 h-4" />
                  My Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={logout}
                className="text-destructive focus:text-destructive flex items-center gap-2"
                data-ocid="nav.logout_button"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : null}
      </div>

      {/* Page content — scrolls normally in document flow */}
      <main className="w-full max-w-2xl mx-auto min-w-0">
        <Outlet />
      </main>
    </div>
  );
}
