import React, { useState } from 'react';
import { HOW_IT_WORKS_STEPS, ROLE_CARDS } from '../data/acsContent';
import { VisualSurface } from '../components/VisualSurface';
import { PageClosingCta } from '../components/PageClosingCta';
import { Reveal } from '../components/Reveal';
import { useAppRouter } from '../components/RouterContext';

export function HowItWorksPage() {
  const { navigate } = useAppRouter();
  const [activeRoleId, setActiveRoleId] = useState<string>(ROLE_CARDS[0].id);

  const selectedRole =
    ROLE_CARDS.find((r) => r.id === activeRoleId) ?? ROLE_CARDS[0];

  return (
    <div>
      <section className="pt-16 pb-12 sm:pt-24 sm:pb-16">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="max-w-[700px]">
            <h1 className="text-3xl font-medium tracking-tight text-[#0D0D0D] sm:text-[42px] sm:leading-[1.12] dark:text-white">
              From term setup to parent updates, without extra paperwork
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
              sernik-acs mirrors how primary schools in Uganda already operate across terms, streams, fees in UGX, and end-of-term reporting.
            </p>
          </div>
        </div>
      </section>

      {/* 4 editorial steps */}
      <section className="py-12 sm:py-18">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <h2 className="text-[22px] font-medium tracking-tight text-[#0D0D0D] dark:text-white">
            How onboarding and daily use work
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {HOW_IT_WORKS_STEPS.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.05}>
                <div className="rounded-lg bg-[#F4F4F5] p-7 sm:p-8 dark:bg-[#171718]">
                  <div className="flex items-center justify-between gap-4 text-xs text-neutral-500 dark:text-neutral-400">
                    <span className="font-mono-num font-medium text-[#0D0D0D] dark:text-white">
                      {step.number}
                    </span>
                    <span>{step.role}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-medium tracking-tight text-[#0D0D0D] dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive role walkthrough */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-[22px] font-medium tracking-tight text-[#0D0D0D] sm:text-[26px] dark:text-white">
                Built around each role
              </h2>
              <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400">
                Select a school role to inspect their daily workspace.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="School roles">
              {ROLE_CARDS.map((role) => {
                const active = role.id === activeRoleId;
                return (
                  <button
                    key={role.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveRoleId(role.id)}
                    className={`whitespace-nowrap shrink-0 rounded-full border px-4 py-1.5 text-[13px] font-medium transition-colors duration-200 cursor-pointer ${
                      active
                        ? 'border-[#0D0D0D] bg-[#0D0D0D] text-white dark:border-white dark:bg-white dark:text-black'
                        : 'border-black/12 bg-transparent text-neutral-600 hover:border-black/30 dark:border-white/15 dark:text-neutral-400 dark:hover:border-white/35'
                    }`}
                  >
                    {role.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="group mt-10 grid grid-cols-1 items-center gap-8 rounded-lg bg-[#F4F4F5] p-6 sm:p-10 lg:grid-cols-12 dark:bg-[#171718]">
            <div className="lg:col-span-6">
              <VisualSurface
                tone={selectedRole.tone}
                label={selectedRole.label}
                glyph={selectedRole.glyph}
                imageSrc={selectedRole.imageSrc}
                imageAlt={selectedRole.imageAlt}
                className="aspect-[4/3] w-full rounded-md"
              />
            </div>
            <div className="lg:col-span-6">
              <div className="text-xs text-neutral-500 dark:text-neutral-400">
                {selectedRole.audience}
              </div>
              <h3 className="mt-2 text-2xl font-medium tracking-tight text-[#0D0D0D] sm:text-[28px] dark:text-white">
                {selectedRole.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                {selectedRole.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="rounded-full bg-[#0D0D0D] px-5 py-2 text-[13px] font-medium text-white hover:bg-neutral-800 cursor-pointer dark:bg-white dark:text-black dark:hover:bg-neutral-200"
                >
                  Request a walkthrough
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/features')}
                  className="rounded-full bg-white px-5 py-2 text-[13px] font-medium text-[#0D0D0D] hover:bg-neutral-100 cursor-pointer dark:bg-[#232326] dark:text-white dark:hover:bg-[#2E2E32]"
                >
                  Explore all modules
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PageClosingCta
        title="Onboard your school in days, not months"
        description="Start with your pupil roster and daily registers, then bring fee tracking and report cards online."
        primaryLabel="Talk to us"
        primaryRoute="/contact"
        secondaryLabel="View pricing"
        secondaryRoute="/pricing"
      />
    </div>
  );
}
