import React, { useEffect, useState } from 'react';
import { Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { useAppRouter } from './RouterContext';

interface DemoRequestSectionProps {
  id?: string;
  compactTop?: boolean;
}

const DRAFT_STORAGE_KEY = 'acs_last_demo_request';

export function DemoRequestSection({
  id = 'demo-request',
  compactTop = false,
}: DemoRequestSectionProps) {
  const { selectedPackage } = useAppRouter();
  const [schoolName, setSchoolName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [pkg, setPkg] = useState(selectedPackage || '');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(DRAFT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<{
          schoolName: string;
          contactPerson: string;
          email: string;
          phone: string;
          pkg: string;
          notes: string;
        }>;
        if (parsed.schoolName) setSchoolName(parsed.schoolName);
        if (parsed.contactPerson) setContactPerson(parsed.contactPerson);
        if (parsed.email) setEmail(parsed.email);
        if (parsed.phone) setPhone(parsed.phone);
        if (parsed.pkg && !selectedPackage) setPkg(parsed.pkg);
        if (parsed.notes) setNotes(parsed.notes);
      }
    } catch {
      // ignore localStorage read errors
    }
  }, [selectedPackage]);

  useEffect(() => {
    if (selectedPackage) {
      setPkg(selectedPackage);
    }
  }, [selectedPackage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!schoolName.trim()) {
      setError('Please enter your school name.');
      return;
    }
    if (!contactPerson.trim()) {
      setError('Please enter the contact person’s name.');
      return;
    }
    if (!email.trim() && !phone.trim()) {
      setError('Please provide an email address or phone number so we can reach you.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    try {
      window.localStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({
          schoolName: schoolName.trim(),
          contactPerson: contactPerson.trim(),
          email: email.trim(),
          phone: phone.trim(),
          pkg,
          notes: notes.trim(),
        })
      );
    } catch {
      // ignore localStorage write errors
    }

    setSubmitted(true);
  };

  const formattedInquiry = [
    `School name: ${schoolName.trim()}`,
    `Contact person: ${contactPerson.trim()}`,
    email.trim() ? `Email: ${email.trim()}` : null,
    phone.trim() ? `Phone: ${phone.trim()}` : null,
    pkg ? `Package interest: ${pkg}` : null,
    notes.trim() ? `Notes: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedInquiry);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  const mailtoHref = `mailto:stackkens@gmail.com?subject=${encodeURIComponent(
    `sernik-acs demo request — ${schoolName.trim()}`
  )}&body=${encodeURIComponent(formattedInquiry)}`;

  const whatsappHref = `https://wa.me/256755038100?text=${encodeURIComponent(
    `Hello sernik-acs team, here is our demo request:\n\n${formattedInquiry}`
  )}`;

  return (
    <section
      id={id}
      className={compactTop ? 'pb-20' : 'py-16 sm:py-24'}
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="rounded-lg bg-[#F4F4F5] px-6 py-14 sm:px-12 sm:py-16 dark:bg-[#171718]">
          <div className="mx-auto max-w-[600px] text-center">
            <h2 className="text-[28px] font-medium tracking-tight text-[#0D0D0D] sm:text-[34px] dark:text-white">
              Request a demo
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-neutral-600 dark:text-neutral-400">
              Schedule a walkthrough for your primary school’s classes, UGX fee structure, and term reporting.
            </p>
          </div>

          {!submitted ? (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mx-auto mt-9 max-w-[600px] space-y-3.5"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${id}-school`} className="sr-only">
                    School name
                  </label>
                  <input
                    id={`${id}-school`}
                    type="text"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    placeholder="School name"
                    required
                    className="w-full rounded-lg border border-black/[0.08] bg-white px-4 py-2.5 text-[14px] text-[#0D0D0D] placeholder:text-neutral-500 focus:border-black/40 focus:outline-none dark:border-white/10 dark:bg-[#232326] dark:text-white dark:placeholder:text-neutral-400 dark:focus:border-white/30"
                  />
                </div>
                <div>
                  <label htmlFor={`${id}-contact`} className="sr-only">
                    Contact person
                  </label>
                  <input
                    id={`${id}-contact`}
                    type="text"
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    placeholder="Contact person"
                    required
                    className="w-full rounded-lg border border-black/[0.08] bg-white px-4 py-2.5 text-[14px] text-[#0D0D0D] placeholder:text-neutral-500 focus:border-black/40 focus:outline-none dark:border-white/10 dark:bg-[#232326] dark:text-white dark:placeholder:text-neutral-400 dark:focus:border-white/30"
                  />
                </div>
                <div>
                  <label htmlFor={`${id}-email`} className="sr-only">
                    Email
                  </label>
                  <input
                    id={`${id}-email`}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    className="w-full rounded-lg border border-black/[0.08] bg-white px-4 py-2.5 text-[14px] text-[#0D0D0D] placeholder:text-neutral-500 focus:border-black/40 focus:outline-none dark:border-white/10 dark:bg-[#232326] dark:text-white dark:placeholder:text-neutral-400 dark:focus:border-white/30"
                  />
                </div>
                <div>
                  <label htmlFor={`${id}-phone`} className="sr-only">
                    Phone
                  </label>
                  <input
                    id={`${id}-phone`}
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone (e.g. +256 7XX XXX XXX)"
                    className="w-full rounded-lg border border-black/[0.08] bg-white px-4 py-2.5 text-[14px] text-[#0D0D0D] placeholder:text-neutral-500 focus:border-black/40 focus:outline-none dark:border-white/10 dark:bg-[#232326] dark:text-white dark:placeholder:text-neutral-400 dark:focus:border-white/30"
                  />
                </div>
              </div>

              <div>
                <label htmlFor={`${id}-package`} className="sr-only">
                  Package interest (optional)
                </label>
                <select
                  id={`${id}-package`}
                  value={pkg}
                  onChange={(e) => setPkg(e.target.value)}
                  className="w-full rounded-lg border border-black/[0.08] bg-white px-4 py-2.5 text-[14px] text-[#0D0D0D] focus:border-black/40 focus:outline-none dark:border-white/10 dark:bg-[#232326] dark:text-white dark:focus:border-white/30"
                >
                  <option value="">Package interest (optional)</option>
                  <option value="Starter">Starter — UGX 150,000 / term (Up to 200 pupils)</option>
                  <option value="Growth">Growth — UGX 250,000 / term (201–500 pupils)</option>
                  <option value="Professional">Professional — UGX 400,000 / term (501–1,000 pupils)</option>
                  <option value="Custom (1,000+ pupils)">Custom — Schools with more than 1,000 pupils</option>
                </select>
              </div>

              <div>
                <label htmlFor={`${id}-notes`} className="sr-only">
                  Anything we should know?
                </label>
                <textarea
                  id={`${id}-notes`}
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Anything we should know?"
                  className="w-full rounded-lg border border-black/[0.08] bg-white px-4 py-2.5 text-[14px] text-[#0D0D0D] placeholder:text-neutral-500 focus:border-black/40 focus:outline-none dark:border-white/10 dark:bg-[#232326] dark:text-white dark:placeholder:text-neutral-400 dark:focus:border-white/30"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="rounded-full bg-[#0D0D0D] px-6 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-neutral-800 cursor-pointer dark:bg-[#2E2E32] dark:text-white dark:hover:bg-[#3A3A3F]"
                >
                  Prepare request
                </button>
                <span className="text-[12px] text-neutral-500 dark:text-neutral-400">
                  Direct to stackkens@gmail.com or WhatsApp +256755038100
                </span>
              </div>
            </form>
          ) : (
            <div className="mx-auto mt-9 max-w-[600px] rounded-xl bg-white p-6 sm:p-8 dark:bg-[#232326]">
              <h3 className="text-lg font-medium text-[#0D0D0D] dark:text-white">
                Demo request ready for {schoolName.trim()}
              </h3>
              <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                Choose how you would like to send this inquiry to our onboarding team:
              </p>

              <pre className="mt-4 whitespace-pre-wrap rounded-lg bg-[#F4F4F5] p-4 font-mono-num text-xs leading-relaxed text-neutral-700 dark:bg-black/50 dark:text-neutral-300">
                {formattedInquiry}
              </pre>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0D0D0D] px-5 py-2 text-[13px] font-medium text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-5 py-2 text-[13px] font-medium text-[#0D0D0D] hover:bg-neutral-50 dark:border-white/15 dark:bg-transparent dark:text-white dark:hover:bg-white/10"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Open in email app</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2 text-[13px] font-medium text-[#0D0D0D] hover:bg-neutral-50 cursor-pointer dark:border-white/15 dark:bg-transparent dark:text-white dark:hover:bg-white/10"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="ml-auto text-[13px] font-medium text-neutral-500 hover:text-[#0D0D0D] cursor-pointer dark:text-neutral-400 dark:hover:text-white"
                >
                  Edit details
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
