import { Navigate, useLocation } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Routes } from "@/lib/routes";

// Guards a route based on the auth state from AuthContext.
//
// Default (private route): waits for the initial auth check (`loading`)
// before deciding, then redirects guests to the login page, remembering
// where they were headed in location state.
//
// `guestOnly` (login/signup): redirects an already signed-in user away,
// to `redirectTo` (home by default).
//
// `condition(isAuthenticated)` + `redirectTo` is kept for backwards
// compatibility with the previous API: when the condition is true the
// user is redirected to `redirectTo`.
export const ProtectedRoute = ({
  children,
  redirectTo,
  condition,
  guestOnly = false,
}) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  // Don't redirect (or flash protected/guest content) while the stored
  // session is still being restored.
  if (loading) {
    return (
      <div
        className="flex min-h-[400px] items-center justify-center"
        role="status"
        aria-live="polite"
      >
        <div className="space-y-4 text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">טוען...</p>
        </div>
      </div>
    );
  }

  if (typeof condition === "function") {
    if (condition(isAuthenticated)) {
      return <Navigate to={redirectTo || Routes.home} replace />;
    }
    return children;
  }

  if (guestOnly) {
    if (isAuthenticated) {
      return <Navigate to={redirectTo || Routes.home} replace />;
    }
    return children;
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to={redirectTo || Routes.login}
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  return children;
};
