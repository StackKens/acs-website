import React from 'react';
import { useAppRouter } from '../components/RouterContext';
import { PageClosingCta } from '../components/PageClosingCta';

const TERMS_SECTIONS = [
  {
    title: '1. Scope of service',
    body: 'sernik-acs provides an online school management platform for primary schools in Uganda covering pupil records, academic structures, daily attendance, UGX fee tracking, term report cards, school-to-parent communication, and verified AI workflow assistance.',
  },
  {
    title: '2. School accounts and authorised users',
    body: 'Each onboarded school receives a dedicated workspace managed by authorised school leadership. The school is responsible for assigning appropriate staff roles (headteacher, secretary, teacher, finance staff) and maintaining up-to-date staff access when personnel change.',
  },
  {
    title: '3. Subscription plans and UGX term billing',
    body: 'Packages are priced per school term in Ugandan Shillings (UGX): Starter (UGX 150,000 per term for up to 200 pupils), Growth (UGX 250,000 per term for 201–500 pupils), and Professional (UGX 400,000 per term for 501–1,000 pupils). Schools exceeding 1,000 pupils are quoted custom terms. Under the founding offer, the first two schools receive their first two months free.',
  },
  {
    title: '4. Accuracy of academic and financial records',
    body: 'Schools remain responsible for verifying marks, attendance entries, fee structures, payment receipts, and parent notices recorded by their staff within sernik-acs before issuing official report cards or fee statements.',
  },
  {
    title: '5. Acceptable operation',
    body: 'Users must operate their workspace strictly for legitimate school administration and educational communication. Unauthorised sharing of login credentials, scraping, or attempts to access another school’s workspace are prohibited.',
  },
  {
    title: '6. Support and operational contact',
    body: 'For onboarding, subscription changes, or questions regarding these Terms of Operation, reach us at stackkens@gmail.com or +256755038100.',
  },
];

export function TermsOfOperationPage() {
  const { navigate } = useAppRouter();

  return (
    <div>
      <section className="pt-16 pb-10 sm:pt-24 sm:pb-14">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8">
          <div className="text-[12px] text-neutral-500 dark:text-neutral-400">
            Legal · Effective 2026
          </div>
          <h1 className="mt-2 text-3xl font-medium tracking-tight text-[#0D0D0D] sm:text-[42px] sm:leading-[1.12] dark:text-white">
            Terms of Operation
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
            These Terms of Operation govern how primary schools, administrators, and staff access and operate sernik-acs.
          </p>
        </div>
      </section>

      <section className="pb-16 sm:pb-20">
        <div className="mx-auto max-w-[820px] divide-y divide-black/[0.08] border-t border-black/[0.08] px-5 sm:px-8 dark:divide-white/10 dark:border-white/10">
          {TERMS_SECTIONS.map((section) => (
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
            onClick={() => navigate('/privacy')}
            className="text-[13px] font-medium text-[#0D0D0D] hover:underline cursor-pointer dark:text-white"
          >
            Read Privacy Policy →
          </button>
        </div>
      </section>

      <PageClosingCta
        title="Ready to onboard your school?"
        description="Get in touch for a guided walkthrough or a custom quote for schools above 1,000 pupils."
        primaryLabel="Contact us"
        primaryRoute="/contact"
        secondaryLabel="View pricing"
        secondaryRoute="/pricing"
      />
    </div>
  );
}
