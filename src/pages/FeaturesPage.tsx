import React, { useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { ACS_MODULES } from '../data/acsContent';
import { VisualSurface } from '../components/VisualSurface';
import { PageClosingCta } from '../components/PageClosingCta';
import { Reveal } from '../components/Reveal';
import { useAppRouter } from '../components/RouterContext';

type FeatureFilter = 'all' | 'academics' | 'operations' | 'communication';

const FILTER_TABS: { key: FeatureFilter; label: string }[] = [
  { key: 'all', label: 'All capabilities' },
  { key: 'academics', label: 'Academics & assessment' },
  { key: 'operations', label: 'Operations & finance' },
  { key: 'communication', label: 'Parents & AI' },
];

export function FeaturesPage() {
  const { navigate } = useAppRouter();
  const [filter, setFilter] = useState<FeatureFilter>('all');

  const filteredModules = useMemo(() => {
    if (filter === 'all') return ACS_MODULES;
    if (filter === 'academics') {
      return ACS_MODULES.filter((m) =>
        ['academics', 'attendance', 'report-cards'].includes(m.id)
      );
    }
    if (filter === 'operations') {
      return ACS_MODULES.filter((m) =>
        ['students', 'staff', 'finance'].includes(m.id)
      );
    }
    return ACS_MODULES.filter((m) => ['parents', 'ai'].includes(m.id));
  }, [filter]);

  return (
    <div>
      <section className="pt-16 pb-12 sm:pt-24 sm:pb-16">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="max-w-[700px]">
            <h1 className="text-3xl font-medium tracking-tight text-[#0D0D0D] sm:text-[42px] sm:leading-[1.12] dark:text-white">
              Every school workflow, connected in one system
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
              Built for primary schools in Uganda so pupil records, daily registers, UGX fee balances, and term report cards stay accurate without duplicate entry.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter ACS features"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={`whitespace-nowrap shrink-0 rounded-full border px-4 py-1.5 text-[13px] font-medium transition-colors duration-200 cursor-pointer ${
                    active
                      ? 'border-[#0D0D0D] bg-[#0D0D0D] text-white dark:border-white dark:bg-white dark:text-black'
                      : 'border-black/12 bg-transparent text-neutral-600 hover:border-black/30 dark:border-white/15 dark:text-neutral-400 dark:hover:border-white/35'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-12">
        <div className="mx-auto max-w-[1160px] space-y-16 px-5 sm:px-8">
          {filteredModules.map((mod) => (
            <Reveal key={mod.id}>
              <article
                id={`module-${mod.id}`}
                className="group grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14 scroll-mt-24"
              >
                <div className="lg:col-span-5">
                  <VisualSurface
                    tone={mod.tone}
                    label={mod.label}
                    glyph={mod.glyph}
                    imageSrc={mod.imageSrc}
                    imageAlt={mod.imageAlt}
                    className="aspect-[4/3] w-full rounded-md"
                  />
                </div>

                <div className="lg:col-span-7">
                  <div className="flex items-center gap-2 text-[12px] text-neutral-500 dark:text-neutral-400">
                    <span>{mod.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{mod.audience}</span>
                  </div>
                  <h2 className="mt-2 text-2xl font-medium tracking-tight text-[#0D0D0D] sm:text-[28px] dark:text-white">
                    {mod.headline}
                  </h2>
                  <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {mod.description}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {mod.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-sm text-[#0D0D0D] dark:text-neutral-200"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0D0D0D] dark:text-white"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => navigate('/contact')}
                      className="text-sm font-medium text-[#0D0D0D] hover:underline cursor-pointer dark:text-white"
                    >
                      See {mod.label.toLowerCase()} in a live demo →
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <PageClosingCta
        title="See every module in action"
        description="Book a live walkthrough for your headteacher, secretary, bursar, and teaching staff."
        primaryLabel="Request a demo"
        primaryRoute="/contact"
        secondaryLabel="How it works"
        secondaryRoute="/how-it-works"
      />
    </div>
  );
}
