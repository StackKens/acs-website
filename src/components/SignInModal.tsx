import React, { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { useAppRouter } from './RouterContext';
import { BrandMark } from './Navbar';
import { appLoginUrl } from '../site';

export function SignInModal() {
  const { isSignInOpen, closeSignIn, navigate } = useAppRouter();
  const [schoolCode, setSchoolCode] = useState('');
  const [staffEmail, setStaffEmail] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!isSignInOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSignIn();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSignInOpen, closeSignIn]);

  if (!isSignInOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!schoolCode.trim() || !staffEmail.trim()) {
      setNotice('Enter both your school code and staff email to continue.');
      return;
    }
    window.location.assign(appLoginUrl);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="signin-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={closeSignIn}
    >
      <div
        className="w-full max-w-[440px] rounded-xl border border-black/10 bg-white p-6 sm:p-8 shadow-xl dark:border-white/12 dark:bg-[#141416]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2">
            <BrandMark className="h-[18px] w-[18px] text-[#0D0D0D] dark:text-white" />
            <span className="text-[15px] font-semibold text-[#0D0D0D] dark:text-white">
              sernik-acs
            </span>
          </div>
          <button
            type="button"
            onClick={closeSignIn}
            aria-label="Close sign in dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 cursor-pointer dark:text-neutral-400 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h2
          id="signin-modal-title"
          className="mt-5 text-2xl font-medium tracking-tight text-[#0D0D0D] dark:text-white"
        >
          School portal sign in
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          For headteachers, teachers, secretaries, and finance staff at onboarded primary schools.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="portal-school-code"
              className="block text-xs font-medium text-neutral-600 dark:text-neutral-300"
            >
              School code
            </label>
            <input
              id="portal-school-code"
              type="text"
              value={schoolCode}
              onChange={(e) => {
                setSchoolCode(e.target.value);
                setNotice(null);
              }}
              placeholder="e.g. kampala-ps"
              className="mt-1.5 w-full rounded-lg border border-black/10 bg-[#F4F4F5] px-3.5 py-2.5 text-sm text-[#0D0D0D] focus:border-black/40 focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#222225] dark:text-white dark:focus:border-white/30"
            />
          </div>
          <div>
            <label
              htmlFor="portal-staff-email"
              className="block text-xs font-medium text-neutral-600 dark:text-neutral-300"
            >
              Staff email
            </label>
            <input
              id="portal-staff-email"
              type="email"
              value={staffEmail}
              onChange={(e) => {
                setStaffEmail(e.target.value);
                setNotice(null);
              }}
              placeholder="name@school.ac.ug"
              className="mt-1.5 w-full rounded-lg border border-black/10 bg-[#F4F4F5] px-3.5 py-2.5 text-sm text-[#0D0D0D] focus:border-black/40 focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#222225] dark:text-white dark:focus:border-white/30"
            />
          </div>

          {notice && (
            <div className="rounded-lg bg-[#F4F4F5] p-3.5 text-xs leading-relaxed text-neutral-700 dark:bg-[#222225] dark:text-neutral-300">
              {notice}
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-full bg-[#0D0D0D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 cursor-pointer dark:bg-white dark:text-black dark:hover:bg-neutral-200"
          >
            Continue to workspace
          </button>
        </form>

        <div className="mt-5 flex items-center justify-between border-t border-black/[0.06] pt-4 text-xs text-neutral-500 dark:border-white/10 dark:text-neutral-400">
          <span>Not onboarded yet?</span>
          <button
            type="button"
            onClick={() => {
              closeSignIn();
              navigate('/contact');
            }}
            className="inline-flex items-center gap-1 font-medium text-[#0D0D0D] hover:underline cursor-pointer dark:text-white"
          >
            <span>Request a demo</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
