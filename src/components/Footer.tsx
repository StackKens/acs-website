import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { AppRoute, useAppRouter } from './RouterContext';

interface FooterColumn {
  heading: string;
  links: { label: string; route: AppRoute; scrollToId?: string; pkg?: string }[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Product',
    links: [
      { label: 'Students', route: '/features', scrollToId: 'module-students' },
      { label: 'Academics', route: '/features', scrollToId: 'module-academics' },
      { label: 'Attendance', route: '/features', scrollToId: 'module-attendance' },
      { label: 'Staff', route: '/features', scrollToId: 'module-staff' },
      { label: 'Finance', route: '/features', scrollToId: 'module-finance' },
      { label: 'Report cards', route: '/features', scrollToId: 'module-report-cards' },
    ],
  },
  {
    heading: 'Solutions',
    links: [
      { label: 'Headteachers', route: '/how-it-works' },
      { label: 'Teachers', route: '/how-it-works' },
      { label: 'Parents', route: '/features', scrollToId: 'module-parents' },
      { label: 'AI assistance', route: '/features', scrollToId: 'module-ai' },
    ],
  },
  {
    heading: 'Principles',
    links: [
      { label: 'Pupil privacy', route: '/about' },
      { label: 'Built for Uganda', route: '/about' },
      { label: 'Priced in UGX', route: '/pricing' },
    ],
  },
  {
    heading: 'Packages',
    links: [
      { label: 'Starter', route: '/pricing', pkg: 'Starter' },
      { label: 'Growth', route: '/pricing', pkg: 'Growth' },
      { label: 'Professional', route: '/pricing', pkg: 'Professional' },
      { label: '1,000+ pupils', route: '/contact', pkg: 'Custom (1,000+ pupils)' },
    ],
  },
  {
    heading: 'Get started & Legal',
    links: [
      { label: 'Request a demo', route: '/contact' },
      { label: 'Talk to us', route: '/contact' },
      { label: 'How it works', route: '/how-it-works' },
      { label: 'Privacy Policy', route: '/privacy' },
      { label: 'Terms of Operation', route: '/terms' },
    ],
  },
];

export function Footer() {
  const { navigate, theme, toggleTheme } = useAppRouter();

  const handleLink = (
    e: React.MouseEvent,
    link: { route: AppRoute; scrollToId?: string; pkg?: string }
  ) => {
    e.preventDefault();
    navigate(link.route, {
      scrollToId: link.scrollToId,
      selectedPackage: link.pkg,
    });
  };

  return (
    <footer className="bg-white dark:bg-black">
      <div className="mx-auto max-w-[1160px] px-5 pt-16 pb-14 sm:px-8 lg:pt-20">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="text-[12px] font-medium text-neutral-500 dark:text-neutral-500">
                {col.heading}
              </h3>
              <ul className="mt-3.5 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.route}
                      onClick={(e) => handleLink(e, link)}
                      className="text-[13px] text-[#0D0D0D] transition-colors hover:text-neutral-500 dark:text-neutral-200 dark:hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 pt-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-neutral-500 dark:text-neutral-500">
            <span>sernik-acs © 2026</span>
            <a
              href="/privacy"
              onClick={(e) => handleLink(e, { route: '/privacy' })}
              className="hover:text-[#0D0D0D] transition-colors dark:hover:text-white"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => handleLink(e, { route: '/terms' })}
              className="hover:text-[#0D0D0D] transition-colors dark:hover:text-white"
            >
              Terms of Operation
            </a>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            className="inline-flex items-center gap-2 rounded-full bg-[#F4F4F5] px-4 py-2 text-[12px] font-medium text-[#0D0D0D] transition-colors hover:bg-[#E7E7EA] cursor-pointer dark:bg-[#1A1A1C] dark:text-neutral-200 dark:hover:bg-[#252528]"
          >
            {theme === 'light' ? (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{theme === 'light' ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
