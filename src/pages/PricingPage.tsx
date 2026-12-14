import React, { useState } from 'react';
import { Award, Check, CheckSquare, ChevronDown, ChevronRight, TrendingUp } from 'lucide-react';
import { PACKAGES, PRICING_COMPARISON_GROUPS, PRICING_FAQS } from '../data/acsContent';
import { PageClosingCta } from '../components/PageClosingCta';
import { Reveal } from '../components/Reveal';
import { useAppRouter } from '../components/RouterContext';

type SchoolSizeTier = 'starter' | 'growth' | 'professional' | 'custom';

const SIZE_OPTIONS: {
  id: SchoolSizeTier;
  label: string;
  recommendation: string;
}[] = [
  {
    id: 'starter',
    label: 'Up to 200 pupils',
    recommendation: 'Recommended: Starter — UGX 150,000 per term (from UGX 750 per pupil/term at 200 pupils).',
  },
  {
    id: 'growth',
    label: '201–500 pupils',
    recommendation: 'Recommended: Growth — UGX 250,000 per term (from UGX 500 per pupil/term at 500 pupils).',
  },
  {
    id: 'professional',
    label: '501–1,000 pupils',
    recommendation: 'Recommended: Professional — UGX 400,000 per term (from UGX 400 per pupil/term at 1,000 pupils).',
  },
  {
    id: 'custom',
    label: 'More than 1,000 pupils',
    recommendation: 'Recommended: Custom school-wide deployment tailored to your total enrollment.',
  },
];

function PlanIcon({ id, className }: { id: 'starter' | 'growth' | 'professional'; className: string }) {
  if (id === 'starter') return <CheckSquare className={className} strokeWidth={1.6} aria-hidden="true" />;
  if (id === 'growth') return <TrendingUp className={className} strokeWidth={1.6} aria-hidden="true" />;
  return <Award className={className} strokeWidth={1.6} aria-hidden="true" />;
}

export function PricingPage() {
  const { navigate } = useAppRouter();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedSize, setSelectedSize] = useState<SchoolSizeTier>('growth');

  const activeSizeMeta =
    SIZE_OPTIONS.find((opt) => opt.id === selectedSize) ?? SIZE_OPTIONS[1];

  return (
    <div>
      {/* Header + Enrollment-based Plan Estimator */}
      <section className="pt-16 pb-10 sm:pt-24 sm:pb-12">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="max-w-[680px]">
            <h1 className="text-3xl font-medium tracking-tight text-[#0D0D0D] sm:text-[42px] sm:leading-[1.12] dark:text-white">
              Simple term pricing in UGX
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
              Choose the plan matched to your primary school’s enrollment. The first two schools receive their first two months free.
            </p>
          </div>

          <div className="mt-8">
            <div className="text-[12px] font-medium text-neutral-500 dark:text-neutral-400">
              Select your school size
            </div>
            <div
              role="tablist"
              aria-label="Estimate plan by pupil count"
              className="mt-2.5 flex flex-wrap gap-2"
            >
              {SIZE_OPTIONS.map((opt) => {
                const isActive = selectedSize === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedSize(opt.id)}
                    className={`whitespace-nowrap shrink-0 rounded-full border px-4 py-1.5 text-[13px] font-medium transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'border-[#0D0D0D] bg-[#0D0D0D] text-white dark:border-white dark:bg-white dark:text-black'
                        : 'border-black/12 bg-transparent text-neutral-600 hover:border-black/30 hover:text-[#0D0D0D] dark:border-white/15 dark:text-neutral-400 dark:hover:border-white/35 dark:hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-[13px] font-mono-num text-neutral-600 dark:text-neutral-300">
              {activeSizeMeta.recommendation}
            </p>
          </div>
        </div>
      </section>

      {/* Uncluttered 3-column summary tiers with simple icons */}
      <section className="pb-14 sm:pb-20">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PACKAGES.map((pkg, idx) => {
              const isHighlighted = selectedSize === pkg.id;
              return (
                <Reveal key={pkg.id} delay={idx * 0.05}>
                  <div
                    className={`flex h-full flex-col justify-between rounded-xl p-7 sm:p-8 transition-all duration-200 ${
                      pkg.popular
                        ? 'bg-[#0D0D0D] text-white dark:bg-[#171718]'
                        : 'bg-[#F4F4F5] text-[#0D0D0D] dark:bg-[#101012] dark:text-white'
                    } ${
                      isHighlighted
                        ? 'ring-2 ring-[#0D0D0D] dark:ring-white'
                        : 'ring-1 ring-black/[0.06] dark:ring-white/10'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <PlanIcon
                          id={pkg.id}
                          className={`h-5 w-5 ${
                            pkg.popular ? 'text-neutral-200' : 'text-neutral-700 dark:text-neutral-300'
                          }`}
                        />
                        {isHighlighted ? (
                          <span
                            className={`text-[12px] font-medium ${
                              pkg.popular ? 'text-white' : 'text-[#0D0D0D] dark:text-white'
                            }`}
                          >
                            Matches your school size
                          </span>
                        ) : pkg.popular ? (
                          <span className="text-[12px] font-medium text-neutral-300">
                            Most popular
                          </span>
                        ) : (
                          <span className="text-[12px] text-neutral-500 dark:text-neutral-400">
                            {pkg.pupilRange}
                          </span>
                        )}
                      </div>

                      <div className="mt-6">
                        <h2 className="text-xl font-semibold tracking-tight">
                          {pkg.label}
                        </h2>
                        <div className="mt-1 text-[13px] opacity-70">
                          {pkg.pupilRange}
                        </div>
                      </div>

                      <div className="mt-6 flex items-baseline gap-2">
                        <span className="font-mono-num text-[34px] font-semibold tracking-tight leading-none">
                          {pkg.priceUgx}
                        </span>
                        <span className="text-[13px] opacity-70">
                          {pkg.billingCycle}
                        </span>
                      </div>

                      <p className="mt-4 text-[14px] leading-relaxed opacity-80">
                        {pkg.bestFor}
                      </p>

                      <ul
                        className={`mt-6 space-y-3 border-t pt-6 ${
                          pkg.popular
                            ? 'border-white/15'
                            : 'border-black/[0.08] dark:border-white/10'
                        }`}
                      >
                        {pkg.keyHighlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[13px] leading-snug"
                          >
                            <Check
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                pkg.popular
                                  ? 'text-white'
                                  : 'text-[#0D0D0D] dark:text-white'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        navigate('/contact', { selectedPackage: pkg.label })
                      }
                      className={`mt-8 w-full rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors cursor-pointer ${
                        pkg.popular
                          ? 'bg-white text-[#0D0D0D] hover:bg-neutral-200'
                          : 'bg-[#0D0D0D] text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200'
                      }`}
                    >
                      Get started with {pkg.label}
                    </button>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Dedicated card for schools above 1,000 pupils */}
          <Reveal delay={0.1}>
            <div
              className={`mt-8 flex flex-col items-start justify-between gap-6 rounded-xl bg-white p-7 transition-all duration-200 sm:flex-row sm:items-center sm:p-9 dark:bg-[#121214] ${
                selectedSize === 'custom'
                  ? 'ring-2 ring-[#0D0D0D] dark:ring-white'
                  : 'border border-black/[0.08] dark:border-white/12'
              }`}
            >
              <div className="max-w-[660px]">
                <div className="text-[12px] font-medium text-neutral-500 dark:text-neutral-400">
                  Large primary schools · 1,000+ pupils
                </div>
                <h2 className="mt-1.5 text-xl font-medium tracking-tight text-[#0D0D0D] sm:text-[22px] dark:text-white">
                  More than 1,000 pupils?
                </h2>
                <p className="mt-2 text-[14px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                  For larger multi-stream schools or school networks exceeding 1,000 pupils, we configure higher operational limits, dedicated staff onboarding, and custom UGX term billing tailored to your enrollment.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  navigate('/contact', { selectedPackage: 'Custom (1,000+ pupils)' })
                }
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0D0D0D] px-6 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-neutral-800 whitespace-nowrap cursor-pointer dark:bg-white dark:text-black dark:hover:bg-neutral-200"
              >
                <span>Contact us</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <p className="mt-6 text-[13px] text-neutral-500 dark:text-neutral-400">
            All standard packages are billed per term in Ugandan Shillings (UGX). The first two schools receive their first two months free.
          </p>
        </div>
      </section>

      {/* Spacious Full Feature Comparison Matrix */}
      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <Reveal>
            <div className="max-w-[600px]">
              <h2 className="text-[22px] font-medium tracking-tight text-[#0D0D0D] sm:text-[26px] dark:text-white">
                Compare what is included
              </h2>
              <p className="mt-2 text-[14px] text-neutral-600 dark:text-neutral-400">
                Full breakdown across Starter, Growth, and Professional tiers.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead>
                <tr className="border-b border-black/10 dark:border-white/15">
                  <th className="py-4 pr-6 text-[13px] font-medium text-neutral-500 dark:text-neutral-400">
                    Capability
                  </th>
                  <th className="w-[160px] py-4 px-4 text-[14px] font-semibold text-[#0D0D0D] dark:text-white">
                    Starter
                    <div className="mt-0.5 font-mono-num text-[12px] font-normal text-neutral-500 dark:text-neutral-400">
                      UGX 150,000
                    </div>
                  </th>
                  <th className="w-[160px] py-4 px-4 text-[14px] font-semibold text-[#0D0D0D] dark:text-white">
                    Growth
                    <div className="mt-0.5 font-mono-num text-[12px] font-normal text-neutral-500 dark:text-neutral-400">
                      UGX 250,000
                    </div>
                  </th>
                  <th className="w-[160px] py-4 pl-4 text-[14px] font-semibold text-[#0D0D0D] dark:text-white">
                    Professional
                    <div className="mt-0.5 font-mono-num text-[12px] font-normal text-neutral-500 dark:text-neutral-400">
                      UGX 400,000
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {PRICING_COMPARISON_GROUPS.map((section) => (
                  <React.Fragment key={section.group}>
                    <tr>
                      <td
                        colSpan={4}
                        className="pt-8 pb-3 text-[12px] font-semibold text-neutral-500 dark:text-neutral-400"
                      >
                        {section.group}
                      </td>
                    </tr>
                    {section.rows.map((row) => (
                      <tr
                        key={row.feature}
                        className="border-b border-black/[0.06] dark:border-white/[0.08]"
                      >
                        <td className="py-3.5 pr-6 text-[14px] text-[#0D0D0D] dark:text-neutral-200">
                          {row.feature}
                        </td>
                        <td className="py-3.5 px-4 text-[13px] text-neutral-600 dark:text-neutral-400">
                          {row.starter}
                        </td>
                        <td className="py-3.5 px-4 text-[13px] font-medium text-[#0D0D0D] dark:text-white">
                          {row.growth}
                        </td>
                        <td className="py-3.5 pl-4 text-[13px] text-neutral-600 dark:text-neutral-300">
                          {row.professional}
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8">
          <h2 className="text-[22px] font-medium tracking-tight text-[#0D0D0D] sm:text-[26px] dark:text-white">
            Frequently asked questions
          </h2>

          <div className="mt-8 divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/10 dark:border-white/10">
            {PRICING_FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-[15px] font-medium text-[#0D0D0D] dark:text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-[14px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <PageClosingCta
        title="Ready to get started?"
        description="Speak with our team to pick the right UGX term package and schedule onboarding for your school."
        primaryLabel="Request a demo"
        primaryRoute="/contact"
        secondaryLabel="Explore features"
        secondaryRoute="/features"
      />
    </div>
  );
}
