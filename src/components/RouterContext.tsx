import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { canonical } from '../site';

export type AppRoute =
  | '/'
  | '/features'
  | '/how-it-works'
  | '/pricing'
  | '/about'
  | '/contact'
  | '/privacy'
  | '/terms'
  | '/login'
  | '/get-started';

const VALID_ROUTES: AppRoute[] = [
  '/',
  '/features',
  '/how-it-works',
  '/pricing',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
  '/login',
  '/get-started',
];

function normalizeRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.includes(clean as AppRoute)) {
    return clean as AppRoute;
  }
  return '/';
}

interface RouterContextValue {
  route: AppRoute;
  navigate: (to: AppRoute, options?: { scrollToId?: string; selectedPackage?: string }) => void;
  selectedPackage: string;
  setSelectedPackage: (pkg: string) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  isSignInOpen: boolean;
  openSignIn: () => void;
  closeSignIn: () => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<AppRoute>(() => normalizeRoute(window.location.pathname));
  const [selectedPackage, setSelectedPackage] = useState<string>('');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = window.localStorage.getItem('acs_theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignore storage errors
    }
    return 'light';
  });
  const [isSignInOpen, setIsSignInOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('acs_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const titles: Record<AppRoute, string> = {
      '/': 'sernik-acs | Modern School Management',
      '/features': 'Features | sernik-acs',
      '/how-it-works': 'How It Works | sernik-acs',
      '/pricing': 'Pricing | sernik-acs',
      '/about': 'About | sernik-acs',
      '/contact': 'Contact & Demo | sernik-acs',
      '/privacy': 'Privacy Policy | sernik-acs',
      '/terms': 'Terms of Operation | sernik-acs',
      '/login': 'Sign in | sernik-acs',
      '/get-started': 'Get started | sernik-acs',
    };
    document.title = titles[route];

    let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonical(route);
  }, [route]);

  const navigate = useCallback(
    (to: AppRoute, options?: { scrollToId?: string; selectedPackage?: string }) => {
      if (options?.selectedPackage !== undefined) {
        setSelectedPackage(options.selectedPackage);
      }

      if (window.location.pathname !== to) {
        window.history.pushState({}, '', to);
      }
      setRoute(to);

      if (options?.scrollToId) {
        window.requestAnimationFrame(() => {
          setTimeout(() => {
            const target = document.getElementById(options.scrollToId!);
            if (target) {
              target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 60);
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const openSignIn = useCallback(() => setIsSignInOpen(true), []);
  const closeSignIn = useCallback(() => setIsSignInOpen(false), []);

  return (
    <RouterContext.Provider
      value={{
        route,
        navigate,
        selectedPackage,
        setSelectedPackage,
        theme,
        toggleTheme,
        isSignInOpen,
        openSignIn,
        closeSignIn,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useAppRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useAppRouter must be used inside AppProvider');
  return ctx;
}
