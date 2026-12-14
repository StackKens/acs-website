import React from 'react';
import { PRINCIPLES_CARDS } from '../data/acsContent';
import { VisualSurface } from '../components/VisualSurface';
import { PageClosingCta } from '../components/PageClosingCta';
import { Reveal } from '../components/Reveal';
import { useAppRouter } from '../components/RouterContext';

export function AboutPage() {
  const { navigate } = useAppRouter();

  return (
    <div>
      <section className="pt-16 pb-12 sm:pt-24 sm:pb-16">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="max-w-[740px]">
            <h1 className="text-3xl font-medium tracking-tight text-[#0D0D0D] sm:text-[42px] sm:leading-[1.12] dark:text-white">
              Academic Cloud System, built for primary schools in Uganda
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
              Primary schools manage thousands of daily details across attendance registers, pupil files, term marks, fee balances in UGX, and guardian communication. sernik-acs brings those records into one reliable workspace.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-18">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <h2 className="text-[22px] font-medium tracking-tight text-[#0D0D0D] sm:text-[26px] dark:text-white">
            Principles
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PRINCIPLES_CARDS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <div className="group">
                  <VisualSurface
                    tone={item.tone}
                    label={item.label}
                    glyph={item.glyph}
                    className="aspect-square w-full rounded-md"
                  />
                  <h3 className="mt-4 text-base font-medium text-[#0D0D0D] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-18">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 rounded-lg bg-[#F4F4F5] p-8 sm:p-12 lg:grid-cols-12 dark:bg-[#171718]">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-medium tracking-tight text-[#0D0D0D] sm:text-[28px] dark:text-white">
                Responsible AI where it saves staff time
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                Inside sernik-acs, AI assistance supports school staff with drafting parent circulars and summarising attendance or assessment trends—never replacing teacher judgement, and always reviewed by staff before sharing.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <button
                type="button"
                onClick={() => navigate('/features')}
                className="rounded-full bg-white px-5 py-2 text-[13px] font-medium text-[#0D0D0D] hover:bg-neutral-100 cursor-pointer dark:bg-[#232326] dark:text-white dark:hover:bg-[#2E2E32]"
              >
                Explore capabilities
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="rounded-full bg-[#0D0D0D] px-5 py-2 text-[13px] font-medium text-white hover:bg-neutral-800 cursor-pointer dark:bg-white dark:text-black"
              >
                Talk to us
              </button>
            </div>
          </div>
        </div>
      </section>

      <PageClosingCta
        title="Built for schools across Uganda"
        description="Read how we protect pupil records or reach out directly to arrange a demonstration."
        primaryLabel="Contact us"
        primaryRoute="/contact"
        secondaryLabel="Privacy Policy"
        secondaryRoute="/privacy"
      />
    </div>
  );
}
