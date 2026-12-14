import React, { useState } from 'react';
import {
  ACS_MODULES,
  FEATURED_SPOTLIGHT_CARDS,
  PACKAGES,
  PRINCIPLES_CARDS,
  ROLE_CARDS,
  WORKFLOW_TABS,
  WorkflowKey,
} from '../data/acsContent';
import {
  FeaturedWorkflowStage,
  HeroPromptBar,
} from '../components/HeroInteractivePreview';
import { VisualSurface } from '../components/VisualSurface';
import { PageClosingCta } from '../components/PageClosingCta';
import { Reveal } from '../components/Reveal';
import { useAppRouter } from '../components/RouterContext';

const WORKFLOW_HEADLINES: Record<
  WorkflowKey,
  { title: string; category: string; audience: string }
> = {
  attendance: {
    title: 'Take attendance in seconds, not minutes',
    category: 'Attendance',
    audience: 'Teachers',
  },
  pupils: {
    title: 'Every pupil’s record, kept in one place',
    category: 'Students',
    audience: 'Secretaries',
  },
  fees: {
    title: 'Fees and balances, tracked in UGX',
    category: 'Finance',
    audience: 'Finance staff',
  },
  results: {
    title: 'From recorded marks to term reports',
    category: 'Assessment',
    audience: 'Teachers',
  },
  parents: {
    title: 'Notifications from the school reach parents and guardians',
    category: 'Communication',
    audience: 'Parents',
  },
};

export function HomePage() {
  const { navigate } = useAppRouter();
  const [activeTab, setActiveTab] = useState<WorkflowKey>('attendance');
  const [queryFeedback, setQueryFeedback] = useState<string | null>(null);

  const handleSelectTab = (tab: WorkflowKey) => {
    setActiveTab(tab);
    setQueryFeedback(null);
  };

  const handleSubmitQuery = (raw: string) => {
    const cleaned = raw.trim().toLowerCase();
    if (!cleaned) {
      setActiveTab('fees');
      setQueryFeedback('Showing sample UGX fee ledger in the preview below.');
    } else {
      const matched = WORKFLOW_TABS.find((tab) =>
        tab.sampleQueries.some((kw) => cleaned.includes(kw))
      );
      if (matched) {
        setActiveTab(matched.key);
        setQueryFeedback(`Showing ${matched.label.toLowerCase()} preview below.`);
      } else {
        setActiveTab('pupils');
        setQueryFeedback(`Showing sample pupil records for "${raw.trim()}".`);
      }
    }

    const stage = document.getElementById('featured-stage');
    if (stage) {
      stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeHeadline = WORKFLOW_HEADLINES[activeTab];

  return (
    <div>
      {/* 1. Centered Hero Prompt */}
      <section className="pt-20 pb-20 sm:pt-28 sm:pb-28">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="mx-auto max-w-[660px] text-center">
            <h1 className="text-[26px] font-medium tracking-tight text-[#0D0D0D] sm:text-[32px] dark:text-white">
              What would you like to manage?
            </h1>
          </div>

          <div className="mt-6">
            <HeroPromptBar
              activeTab={activeTab}
              onSelectTab={handleSelectTab}
              onSubmitQuery={handleSubmitQuery}
              queryFeedback={queryFeedback}
            />
          </div>
        </div>
      </section>

      {/* 2. Sticky 2-Column Editorial Featured Section */}
      <section id="featured-stage" className="pb-20 sm:pb-28 scroll-mt-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_310px] xl:grid-cols-[minmax(0,1fr)_330px] lg:items-start">
            {/* Sticky Left Big Focal Card */}
            <div className="lg:sticky lg:top-24">
              <FeaturedWorkflowStage activeTab={activeTab} />

              <h2 className="mt-5 text-[28px] font-medium tracking-tight text-[#0D0D0D] sm:text-[34px] sm:leading-[1.16] dark:text-white">
                {activeHeadline.title}
              </h2>
              <div className="mt-2 flex items-center gap-2 text-[13px] text-neutral-500 dark:text-neutral-400">
                <span>{activeHeadline.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeHeadline.audience}</span>
              </div>
            </div>

            {/* Scrolling Right Column (3 stacked cards) */}
            <div className="space-y-10">
              {FEATURED_SPOTLIGHT_CARDS.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() =>
                    navigate('/features', { scrollToId: `module-${card.id}` })
                  }
                  className="group block w-full text-left cursor-pointer"
                >
                  <VisualSurface
                    tone={card.tone}
                    label={card.label}
                    glyph={card.glyph}
                    className="aspect-square w-full rounded-lg"
                  />
                  <h3 className="mt-3.5 text-[15px] font-medium leading-snug text-[#0D0D0D] transition-colors group-hover:text-neutral-600 dark:text-white dark:group-hover:text-neutral-300">
                    {card.title}
                  </h3>
                  <div className="mt-1.5 flex items-center gap-2 text-[12px] text-neutral-500 dark:text-neutral-400">
                    <span>{card.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{card.audience}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Everything in ACS */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <Reveal>
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-[20px] font-medium tracking-tight text-[#0D0D0D] sm:text-[22px] dark:text-white">
                Everything in ACS
              </h2>
              <button
                type="button"
                onClick={() => navigate('/features')}
                className="text-[13px] font-medium text-neutral-500 hover:text-[#0D0D0D] transition-colors whitespace-nowrap shrink-0 cursor-pointer dark:text-neutral-400 dark:hover:text-white"
              >
                View more
              </button>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
            {ACS_MODULES.map((mod, idx) => (
              <Reveal key={mod.id} delay={(idx % 2) * 0.04}>
                <button
                  type="button"
                  onClick={() =>
                    navigate('/features', { scrollToId: `module-${mod.id}` })
                  }
                  className="group flex w-full items-center gap-6 text-left cursor-pointer"
                >
                  <VisualSurface
                    tone={mod.tone}
                    glyph={mod.glyph}
                    showLabel={false}
                    variant="tile"
                    className="h-[112px] w-[112px] shrink-0 rounded-md sm:h-[136px] sm:w-[136px]"
                  />
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-medium leading-snug text-[#0D0D0D] transition-colors group-hover:text-neutral-600 dark:text-white dark:group-hover:text-neutral-300">
                      {mod.headline}
                    </h3>
                    <div className="mt-2 flex items-center gap-2 text-[12px] text-neutral-500 dark:text-neutral-400">
                      <span>{mod.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.audience}</span>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Built around each role */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <Reveal>
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-[20px] font-medium tracking-tight text-[#0D0D0D] sm:text-[22px] dark:text-white">
                Built around each role
              </h2>
              <button
                type="button"
                onClick={() => navigate('/how-it-works')}
                className="text-[13px] font-medium text-neutral-500 hover:text-[#0D0D0D] transition-colors whitespace-nowrap shrink-0 cursor-pointer dark:text-neutral-400 dark:hover:text-white"
              >
                View all
              </button>
            </div>
          </Reveal>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ROLE_CARDS.map((role, idx) => (
              <Reveal key={role.id} delay={idx * 0.05}>
                <button
                  type="button"
                  onClick={() => navigate('/how-it-works')}
                  className="group block w-full text-left cursor-pointer"
                >
                  <VisualSurface
                    tone={role.tone}
                    label={role.label}
                    glyph={role.glyph}
                    imageSrc={role.imageSrc}
                    imageAlt={role.imageAlt}
                    className="aspect-square w-full rounded-md"
                  />
                  <h3 className="mt-3.5 text-[15px] font-medium leading-snug text-[#0D0D0D] transition-colors group-hover:text-neutral-600 dark:text-white dark:group-hover:text-neutral-300">
                    {role.title}
                  </h3>
                  <div className="mt-1.5 text-[12px] text-neutral-500 dark:text-neutral-400">
                    {role.audience}
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Principles */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <Reveal>
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-[20px] font-medium tracking-tight text-[#0D0D0D] sm:text-[22px] dark:text-white">
                Principles
              </h2>
              <button
                type="button"
                onClick={() => navigate('/about')}
                className="text-[13px] font-medium text-neutral-500 hover:text-[#0D0D0D] transition-colors whitespace-nowrap shrink-0 cursor-pointer dark:text-neutral-400 dark:hover:text-white"
              >
                View all
              </button>
            </div>
          </Reveal>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PRINCIPLES_CARDS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="group block w-full text-left cursor-pointer"
                >
                  <VisualSurface
                    tone={item.tone}
                    label={item.label}
                    glyph={item.glyph}
                    className="aspect-square w-full rounded-md"
                  />
                  <h3 className="mt-3.5 text-[15px] font-medium leading-snug text-[#0D0D0D] transition-colors group-hover:text-neutral-600 dark:text-white dark:group-hover:text-neutral-300">
                    {item.title}
                  </h3>
                  <div className="mt-1.5 text-[12px] text-neutral-500 dark:text-neutral-400">
                    {item.category}
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Packages */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <Reveal>
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-[20px] font-medium tracking-tight text-[#0D0D0D] sm:text-[22px] dark:text-white">
                Packages
              </h2>
              <button
                type="button"
                onClick={() => navigate('/pricing')}
                className="text-[13px] font-medium text-neutral-500 hover:text-[#0D0D0D] transition-colors whitespace-nowrap shrink-0 cursor-pointer dark:text-neutral-400 dark:hover:text-white"
              >
                Compare plans
              </button>
            </div>
          </Reveal>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PACKAGES.map((pkg, idx) => (
              <Reveal key={pkg.id} delay={idx * 0.05}>
                <button
                  type="button"
                  onClick={() =>
                    navigate('/pricing', { selectedPackage: pkg.label })
                  }
                  className="group block w-full text-left cursor-pointer"
                >
                  <VisualSurface
                    tone={pkg.tone}
                    label={pkg.label}
                    glyph={pkg.glyph}
                    className="aspect-square w-full rounded-md"
                  />
                  <h3 className="mt-3.5 text-[15px] font-medium leading-snug text-[#0D0D0D] transition-colors group-hover:text-neutral-600 dark:text-white dark:group-hover:text-neutral-300">
                    {pkg.subtitle}
                  </h3>
                  <div className="mt-1.5 text-[12px] font-mono-num text-neutral-500 dark:text-neutral-400">
                    {pkg.category}
                  </div>
                </button>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 text-[13px] text-neutral-500 dark:text-neutral-400">
            Priced in UGX. The first two schools receive their first two months free.
          </p>
        </div>
      </section>

      {/* 7. Clean Closing CTA (contact form lives strictly on /contact) */}
      <PageClosingCta />
    </div>
  );
}
