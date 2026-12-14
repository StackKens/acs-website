import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AppRoute, useAppRouter } from './RouterContext';

const NAV_LINKS: { label: string; route: AppRoute }[] = [
  { label: 'Features', route: '/features' },
  { label: 'How it works', route: '/how-it-works' },
  { label: 'Pricing', route: '/pricing' },
  { label: 'About', route: '/about' },
  { label: 'Contact', route: '/contact' },
];

export function BrandMark({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      <path
        d="M12 2.5V7.2M12 16.8V21.5M2.5 12H7.2M16.8 12H21.5M5.3 5.3L8.6 8.6M15.4 15.4L18.7 18.7M18.7 5.3L15.4 8.6M8.6 15.4L5.3 18.7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Navbar() {
  const { route, navigate, openSignIn } = useAppRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [route]);

  const handleLinkClick = (e: React.MouseEvent, targetRoute: AppRoute) => {
    e.preventDefault();
    navigate(targetRoute);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-black/[0.06] bg-white/90 backdrop-blur-md dark:border-white/[0.08] dark:bg-black/90'
          : 'border-b border-transparent bg-white/95 backdrop-blur-sm dark:bg-black/95'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Left: Brand + concise links */}
        <div className="flex items-center gap-8">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="inline-flex items-center gap-2 text-[15px] font-semibold tracking-tight text-[#0D0D0D] whitespace-nowrap shrink-0 dark:text-white"
          >
            <BrandMark className="h-[17px] w-[17px] text-[#0D0D0D] dark:text-white" />
            <span>sernik-acs</span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 text-[13px] font-medium text-neutral-600 dark:text-neutral-300"
          >
            {NAV_LINKS.map((item) => {
              const active = route === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => handleLinkClick(e, item.route)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-[#0D0D0D] dark:text-white'
                      : 'hover:text-[#0D0D0D] dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#0D0D0D] dark:bg-white"
                    />
                  )}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Right: Sign in + Primary CTA */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={openSignIn}
            className="px-2 py-1.5 text-[13px] font-medium text-neutral-700 hover:text-[#0D0D0D] transition-colors whitespace-nowrap shrink-0 cursor-pointer dark:text-neutral-300 dark:hover:text-white"
          >
            Sign in
          </button>
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="rounded-full bg-[#F4F4F5] px-4 py-1.5 text-[13px] font-medium text-[#0D0D0D] transition-colors hover:bg-[#E7E7EA] whitespace-nowrap shrink-0 dark:bg-[#1E1E20] dark:text-white dark:hover:bg-[#2A2A2E]"
          >
            Talk to us
          </a>
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="inline-flex items-center gap-1 rounded-full bg-[#0D0D0D] px-4 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-neutral-800 whitespace-nowrap shrink-0 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
          >
            <span>Request a demo</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-neutral-700 hover:bg-neutral-100 md:hidden dark:text-neutral-200 dark:hover:bg-white/10"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-black/[0.06] bg-white px-5 py-5 md:hidden dark:border-white/10 dark:bg-black">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => {
              const active = route === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => handleLinkClick(e, item.route)}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors ${
                    active
                      ? 'bg-[#F4F4F5] text-[#0D0D0D] dark:bg-[#161616] dark:text-white'
                      : 'text-neutral-600 hover:bg-neutral-50 hover:text-[#0D0D0D] dark:text-neutral-300 dark:hover:bg-[#161616] dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-black/[0.06] pt-4 dark:border-white/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openSignIn();
              }}
              className="w-full rounded-full bg-[#F4F4F5] px-4 py-2.5 text-sm font-medium text-[#0D0D0D] hover:bg-[#E7E7EA] dark:bg-[#1E1E20] dark:text-white"
            >
              Sign in
            </button>
            <a
              href="/contact"
              onClick={(e) => {
                setMobileOpen(false);
                handleLinkClick(e, '/contact');
              }}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#0D0D0D] px-4 py-2.5 text-sm font-medium text-white dark:bg-white dark:text-black"
            >
              <span>Request a demo</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
