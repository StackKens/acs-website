import React from 'react';
import { AppRoute, useAppRouter } from './RouterContext';

interface PageClosingCtaProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryRoute?: AppRoute;
  secondaryLabel?: string;
  secondaryRoute?: AppRoute;
}

export function PageClosingCta({
  title = 'Get started with sernik-acs',
  description = 'See how daily registers, pupil records, UGX fee balances, and term report cards work together for your school.',
  primaryLabel = 'Request a demo',
  primaryRoute = '/contact',
  secondaryLabel = 'View pricing',
  secondaryRoute = '/pricing',
}: PageClosingCtaProps) {
  const { navigate } = useAppRouter();

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="rounded-lg bg-[#F4F4F5] px-6 py-16 text-center sm:px-12 sm:py-20 dark:bg-[#171718]">
          <h2 className="mx-auto max-w-[620px] text-[28px] font-medium tracking-tight text-[#0D0D0D] sm:text-[38px] sm:leading-[1.15] dark:text-white">
            {title}
          </h2>
          <p className="mx-auto mt-3.5 max-w-[520px] text-[14px] leading-relaxed text-neutral-600 dark:text-neutral-400">
            {description}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate(primaryRoute)}
              className="rounded-full bg-[#0D0D0D] px-6 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-neutral-800 cursor-pointer dark:bg-[#2E2E32] dark:text-white dark:hover:bg-[#3A3A3F]"
            >
              {primaryLabel}
            </button>
            {secondaryLabel && secondaryRoute && (
              <button
                type="button"
                onClick={() => navigate(secondaryRoute)}
                className="rounded-full bg-white px-6 py-2.5 text-[13px] font-medium text-[#0D0D0D] transition-colors hover:bg-neutral-100 cursor-pointer dark:bg-transparent dark:text-neutral-300 dark:ring-1 dark:ring-white/15 dark:hover:bg-white/5 dark:hover:text-white"
              >
                {secondaryLabel}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
