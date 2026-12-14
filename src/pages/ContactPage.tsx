import React from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { DemoRequestSection } from '../components/DemoRequestSection';
import { useAppRouter } from '../components/RouterContext';

export function ContactPage() {
  const { navigate } = useAppRouter();

  return (
    <div>
      <section className="pt-16 pb-8 sm:pt-24 sm:pb-10">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="max-w-[700px]">
            <h1 className="text-3xl font-medium tracking-tight text-[#0D0D0D] sm:text-[42px] sm:leading-[1.12] dark:text-white">
              Talk to us about your school
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
              Whether you run a single-stream school or manage over 1,000 pupils across Primary 1 to Primary 7, reach out directly or submit a demo request below.
            </p>
          </div>

          {/* Direct contact strip: email + phone + WhatsApp */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <a
              href="mailto:stackkens@gmail.com"
              className="group rounded-lg bg-[#F4F4F5] p-5 transition-colors hover:bg-[#EAEAEF] dark:bg-[#171718] dark:hover:bg-[#1F1F22]"
            >
              <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email</span>
              </div>
              <div className="mt-2 text-[15px] font-medium text-[#0D0D0D] dark:text-white">
                stackkens@gmail.com
              </div>
              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                Send school inquiries or demo requests
              </p>
            </a>

            <a
              href="tel:+256755038100"
              className="group rounded-lg bg-[#F4F4F5] p-5 transition-colors hover:bg-[#EAEAEF] dark:bg-[#171718] dark:hover:bg-[#1F1F22]"
            >
              <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Phone / Call</span>
              </div>
              <div className="mt-2 font-mono-num text-[15px] font-medium text-[#0D0D0D] dark:text-white">
                +256755038100
              </div>
              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                Speak directly with our onboarding team
              </p>
            </a>

            <a
              href="https://wa.me/256755038100?text=Hello%20sernik-acs%20team%2C%20I%20would%20like%20to%20inquire%20about%20onboarding%20our%20primary%20school."
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-lg bg-[#F4F4F5] p-5 transition-colors hover:bg-[#EAEAEF] dark:bg-[#171718] dark:hover:bg-[#1F1F22]"
            >
              <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </div>
              <div className="mt-2 font-mono-num text-[15px] font-medium text-[#0D0D0D] dark:text-white">
                +256755038100
              </div>
              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                Chat directly for fast school onboarding →
              </p>
            </a>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[13px] text-neutral-500 dark:text-neutral-400">
            <span>The first two schools receive their first two months free.</span>
            <button
              type="button"
              onClick={() => navigate('/pricing')}
              className="font-medium text-[#0D0D0D] hover:underline cursor-pointer dark:text-white"
            >
              Compare UGX term plans →
            </button>
          </div>
        </div>
      </section>

      <DemoRequestSection id="contact-form" compactTop />
    </div>
  );
}
