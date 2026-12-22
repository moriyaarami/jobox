import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Routes, getRouteProps } from '@/lib/routes';
import {
  Home,
  MessageCircle,
  User,
  Settings,
  Sun,
  Moon,
  Loader2,
  Users
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const NavItem = ({ icon, label, route, isActive, isMobile = false }) => {
  const Icon = icon;

  return (
    <Link
      to={route}
      {...getRouteProps(route)}
      className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
        isActive
          ? 'bg-primary text-primary-foreground'
          : 'text-muted-foreground hover:text-foreground hover:bg-accent'
      } ${isMobile ? 'flex-col gap-1 text-xs' : ''}`}
    >
      <Icon className={`${isMobile ? 'h-5 w-5' : 'h-4 w-4'}`} />
      <span className={isMobile ? 'text-xs' : ''}>{label}</span>
    </Link>
  );
};

const Layout = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const location = useLocation();
  const { user, loading } = useAuth();

  // While the stored session is being restored, don't flash the guest
  // landing page (or the app shell) at a signed-in user refreshing.
  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center bg-background"
        role="status"
        aria-live="polite"
      >
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
          <p className="text-muted-foreground">טוען...</p>
        </div>
      </div>
    );
  }

  // Guests get the routed page itself (e.g. the landing page at "/")
  // without the app navigation. Private routes are guarded by
  // ProtectedRoute, which redirects guests to the login page.
  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Outlet />
      </div>
    );
  }

  // Toggle dark mode
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  // Navigation items for job seekers
  const seekerNavItems = [
    { icon: Home, label: 'דף הבית', route: Routes.home },
    { icon: MessageCircle, label: 'הודעות', route: Routes.messages },
    { icon: User, label: 'פרופיל', route: Routes.profile(user.id) },
    { icon: Settings, label: 'הגדרות', route: Routes.settings }
  ];

  // Navigation items for employers
  const employerNavItems = [
    { icon: Home, label: 'דף הבית', route: Routes.home },
    { icon: Users, label: 'חיפוש מועמדים', route: Routes.search },
    { icon: MessageCircle, label: 'הודעות', route: Routes.messages },
    { icon: Settings, label: 'הגדרות', route: Routes.settings }
  ];

  const navItems = user.type === 'seeker' ? seekerNavItems : employerNavItems;

  return (

    <div className="min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden md:fixed md:inset-y-0 md:right-0 md:z-50 md:w-64 md:flex md:flex-col">
        <div className="flex grow flex-col gap-y-5 overflow-y-auto border-l bg-card px-6 pb-4">
          <div className="flex h-16 shrink-0 items-center justify-between">
            <Link to={Routes.home} {...getRouteProps(Routes.home)} className="text-xl font-bold">
              Jobox
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleDarkMode}
              className="h-8 w-8"
            >
              {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
          </div>
          <nav className="flex flex-1 flex-col">
            <ul role="list" className="flex flex-1 flex-col gap-y-7">
              <li>
                <ul role="list" className="-mx-2 space-y-1">
                  {navItems.map((item) => (
                    <li key={item.route}>
                      <NavItem
                        {...item}
                        isActive={location.pathname === item.route}
                      />
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </nav>
        </div>
      </aside>


      {/* Main Content */}
    <main className="md:pr-64">
        <div className="px-4 py-6 md:px-6 md:py-8">
          <Outlet />
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-card border-t pb-[env(safe-area-inset-bottom)] md:hidden">
        <nav className="flex justify-around py-2">
          {navItems.slice(0, 5).map((item) => (
            <NavItem
              key={item.route}
              {...item}
              isMobile
              isActive={location.pathname === item.route}
            />
          ))}
        </nav>
      </div>

      {/* Bottom padding for mobile navigation */}
      <div className="h-[var(--mobile-nav-height)] md:hidden" />
    </div>
  );
};

export default Layout;
