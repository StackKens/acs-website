import React from 'react';
import { useAppRouter } from '../components/RouterContext';
import { PageClosingCta } from '../components/PageClosingCta';

const PRIVACY_SECTIONS = [
  {
    title: '1. Information schools enter into sernik-acs',
    body: 'Schools using sernik-acs store operational records necessary to run primary school administration in Uganda, including pupil names, class and stream placements, daily attendance records, term examination marks, fee payment histories in UGX, staff roles, and parent or guardian contact details.',
  },
  {
    title: '2. School ownership and data control',
    body: 'Every school retains full ownership of its pupil, academic, staff, and financial records. sernik-acs processes school records strictly to deliver the school management workspace requested by the school leadership and does not sell or rent school or pupil information to third parties.',
  },
  {
    title: '3. Role-based access and pupil privacy',
    body: 'Access inside each school workspace is scoped by assigned role. Teachers access their assigned classes, registers, and subject mark sheets; finance staff access fee structures and payment ledgers; and headteachers or administrators oversee school-wide operations.',
  },
  {
    title: '4. AI assistance and human review',
    body: 'When school staff use AI-assisted drafting or workflow summaries inside sernik-acs, outputs are generated solely to assist staff within their authorised workspace. Staff review all generated notices and summaries before anything is saved or shared with parents.',
  },
  {
    title: '5. Data retention and corrections',
    body: 'Schools may update, correct, or request export or removal of pupil and staff records at any time through their school administrator or by contacting our support team directly.',
  },
  {
    title: '6. Privacy inquiries',
    body: 'For questions about pupil data protection, workspace access, or this Privacy Policy, contact us at stackkens@gmail.com or +256755038100.',
  },
];

export function PrivacyPolicyPage() {
  const { navigate } = useAppRouter();

  return (
    <div>
      <section className="pt-16 pb-10 sm:pt-24 sm:pb-14">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8">
          <div className="text-[12px] text-neutral-500 dark:text-neutral-400">
            Legal · Effective 2026
          </div>
          <h1 className="mt-2 text-3xl font-medium tracking-tight text-[#0D0D0D] sm:text-[42px] sm:leading-[1.12] dark:text-white">
            Privacy Policy
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
            sernik-acs is designed with pupil privacy at the centre of every school workspace. This policy explains how school, pupil, parent, and staff data is handled across the platform.
          </p>
        </div>
      </section>

      <section className="pb-16 sm:pb-20">
        <div className="mx-auto max-w-[820px] divide-y divide-black/[0.08] border-t border-black/[0.08] px-5 sm:px-8 dark:divide-white/10 dark:border-white/10">
          {PRIVACY_SECTIONS.map((section) => (
            <div key={section.title} className="py-7">
              <h2 className="text-[17px] font-medium tracking-tight text-[#0D0D0D] dark:text-white">
                {section.title}
              </h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-6 max-w-[820px] px-5 sm:px-8">
          <button
            type="button"
            onClick={() => navigate('/terms')}
            className="text-[13px] font-medium text-[#0D0D0D] hover:underline cursor-pointer dark:text-white"
          >
            Read Terms of Operation →
          </button>
        </div>
      </section>

      <PageClosingCta
        title="Questions about pupil privacy?"
        description="Speak directly with our team about role permissions, school data handling, or onboarding."
        primaryLabel="Contact us"
        primaryRoute="/contact"
        secondaryLabel="About ACS"
        secondaryRoute="/about"
      />
    </div>
  );
}
