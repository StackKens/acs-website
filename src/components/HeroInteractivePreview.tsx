import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUp, Check, RotateCcw } from 'lucide-react';
import {
  INITIAL_P5_REGISTER,
  PupilRegisterRow,
  SAMPLE_FEE_LEDGER,
  SAMPLE_PARENT_NOTICES,
  SAMPLE_PUPIL_DIRECTORY,
  SAMPLE_RESULTS_SHEET,
  WORKFLOW_TABS,
  WorkflowKey,
} from '../data/acsContent';
import { useAppRouter } from './RouterContext';

interface HeroPromptBarProps {
  activeTab: WorkflowKey;
  onSelectTab: (tab: WorkflowKey) => void;
  onSubmitQuery: (query: string) => void;
  queryFeedback: string | null;
}

export function HeroPromptBar({
  activeTab,
  onSelectTab,
  onSubmitQuery,
  queryFeedback,
}: HeroPromptBarProps) {
  const [query, setQuery] = useState('');

  const currentTabMeta =
    WORKFLOW_TABS.find((t) => t.key === activeTab) ?? WORKFLOW_TABS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitQuery(query);
  };

  return (
    <div className="mx-auto w-full max-w-[660px]">
      <form onSubmit={handleSubmit}>
        <div className="relative rounded-2xl bg-[#F4F4F5] px-4 pt-4 pb-12 transition-colors duration-200 focus-within:bg-[#EFEFF2] dark:bg-[#1C1C1E] dark:focus-within:bg-[#232326]">
          <label htmlFor="hero-workflow-query" className="sr-only">
            What would you like to manage in ACS?
          </label>
          <input
            id="hero-workflow-query"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={currentTabMeta.promptPlaceholder}
            className="w-full bg-transparent text-[14px] text-[#0D0D0D] placeholder:text-neutral-500 focus:outline-none dark:text-white dark:placeholder:text-neutral-400"
          />
          <button
            type="submit"
            aria-label="Preview workflow"
            className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#0D0D0D] text-white transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer dark:bg-[#4B4B50] dark:text-white dark:hover:bg-white dark:hover:text-black"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </form>

      <div
        role="tablist"
        aria-label="ACS school workflows"
        className="mt-4 flex flex-wrap items-center justify-center gap-2"
      >
        {WORKFLOW_TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectTab(tab.key)}
              className={`whitespace-nowrap shrink-0 rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-colors duration-200 cursor-pointer ${
                isActive
                  ? 'border-[#0D0D0D] bg-[#0D0D0D] text-white dark:border-white dark:bg-white dark:text-black'
                  : 'border-black/12 bg-transparent text-neutral-600 hover:border-black/30 hover:text-[#0D0D0D] dark:border-white/15 dark:text-neutral-400 dark:hover:border-white/35 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {queryFeedback && (
        <p className="mt-3 text-center text-xs text-neutral-500 dark:text-neutral-400">
          {queryFeedback}
        </p>
      )}
    </div>
  );
}

interface FeaturedWorkflowStageProps {
  activeTab: WorkflowKey;
}

export function FeaturedWorkflowStage({ activeTab }: FeaturedWorkflowStageProps) {
  const { navigate } = useAppRouter();
  const prefersReducedMotion = useReducedMotion();
  const [register, setRegister] = useState<PupilRegisterRow[]>(INITIAL_P5_REGISTER);
  const [resultsMode, setResultsMode] = useState<'marks' | 'report'>('marks');

  const presentCount = useMemo(
    () => register.filter((row) => row.present).length,
    [register]
  );
  const totalCount = register.length;
  const percentage = Math.round((presentCount / totalCount) * 100);

  const handleTogglePupil = (id: string) => {
    setRegister((prev) =>
      prev.map((row) => (row.id === id ? { ...row, present: !row.present } : row))
    );
  };

  return (
    <div
      className="relative overflow-hidden rounded-lg p-5 sm:p-8 lg:p-10"
      style={{
        backgroundColor: '#030B1C',
        backgroundImage:
          'radial-gradient(110% 90% at 50% 0%, rgba(37, 99, 235, 0.38) 0%, rgba(15, 23, 42, 0.4) 55%, rgba(3, 11, 28, 1) 100%)',
      }}
    >
      <div className="mx-auto max-w-[540px] rounded-xl bg-white p-5 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.35)] dark:bg-[#141416] dark:border dark:border-white/10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'attendance' && (
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-[17px] font-semibold tracking-tight text-[#0D0D0D] dark:text-white">
                      Primary 5 register
                    </h3>
                    <p className="mt-0.5 text-[13px] text-neutral-500 dark:text-neutral-400">
                      Try it: tap a pupil to mark them absent or present.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[12px] text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
                      Sample data
                    </span>
                    <button
                      type="button"
                      onClick={() => setRegister(INITIAL_P5_REGISTER)}
                      title="Reset sample register"
                      aria-label="Reset sample register"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-black cursor-pointer dark:text-neutral-400 dark:hover:bg-white/10 dark:hover:text-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 space-y-1.5">
                  {register.map((pupil) => (
                    <button
                      key={pupil.id}
                      type="button"
                      onClick={() => handleTogglePupil(pupil.id)}
                      className={`flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left transition-colors duration-150 cursor-pointer ${
                        pupil.present
                          ? 'bg-[#F4F4F5] hover:bg-[#EAEAEF] text-[#0D0D0D] dark:bg-white/[0.06] dark:hover:bg-white/[0.1] dark:text-white'
                          : 'bg-neutral-100/60 hover:bg-neutral-100 text-neutral-400 dark:bg-white/[0.02] dark:hover:bg-white/[0.05] dark:text-neutral-500'
                      }`}
                    >
                      <span
                        className={`text-[14px] font-medium ${
                          pupil.present ? '' : 'line-through'
                        }`}
                      >
                        {pupil.name}
                      </span>
                      <span
                        className={`text-[13px] font-medium ${
                          pupil.present
                            ? 'text-[#0D0D0D] dark:text-neutral-200'
                            : 'text-neutral-400 dark:text-neutral-500'
                        }`}
                      >
                        {pupil.present ? 'Present' : 'Absent'}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-4 border-t border-black/[0.06] pt-3.5 dark:border-white/10">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono-num text-xl font-semibold tracking-tight text-[#0D0D0D] dark:text-white">
                        {presentCount} of {totalCount}
                      </span>
                      <span className="text-[13px] text-neutral-500 dark:text-neutral-400 font-mono-num">
                        pupils present · {percentage}%
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate('/features', { scrollToId: 'module-attendance' })}
                      className="text-[12px] font-medium text-[#0D0D0D] hover:underline cursor-pointer dark:text-neutral-200"
                    >
                      Explore attendance →
                    </button>
                  </div>
                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-neutral-200/80 dark:bg-white/10">
                    <div
                      className="h-full rounded-full bg-[#0D0D0D] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-white"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'pupils' && (
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-[17px] font-semibold tracking-tight text-[#0D0D0D] dark:text-white">
                      Pupil directory · Primary 5
                    </h3>
                    <p className="mt-0.5 text-[13px] text-neutral-500 dark:text-neutral-400">
                      Every pupil profile and guardian contact in one record.
                    </p>
                  </div>
                  <span className="text-[12px] text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
                    Sample data
                  </span>
                </div>

                <div className="mt-4 divide-y divide-black/[0.06] dark:divide-white/10">
                  {SAMPLE_PUPIL_DIRECTORY.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between gap-4 py-3"
                    >
                      <div>
                        <div className="text-[14px] font-medium text-[#0D0D0D] dark:text-white">
                          {item.name}
                        </div>
                        <div className="text-[12px] text-neutral-500 dark:text-neutral-400">
                          {item.classLabel} · Guardian: {item.guardian}
                        </div>
                      </div>
                      <span className="text-[12px] font-medium text-neutral-600 dark:text-neutral-300 whitespace-nowrap">
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'fees' && (
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-[17px] font-semibold tracking-tight text-[#0D0D0D] dark:text-white">
                      Fee ledger · Term II (UGX)
                    </h3>
                    <p className="mt-0.5 text-[13px] text-neutral-500 dark:text-neutral-400">
                      Payments and remaining balances tracked in Ugandan Shillings.
                    </p>
                  </div>
                  <span className="text-[12px] text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
                    Sample data
                  </span>
                </div>

                <div className="mt-4 divide-y divide-black/[0.06] dark:divide-white/10">
                  {SAMPLE_FEE_LEDGER.map((row) => (
                    <div
                      key={row.pupil}
                      className="flex items-center justify-between gap-4 py-3"
                    >
                      <div>
                        <div className="text-[14px] font-medium text-[#0D0D0D] dark:text-white">
                          {row.pupil}
                        </div>
                        <div className="text-[12px] text-neutral-500 dark:text-neutral-400 font-mono-num">
                          Paid {row.paid}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[13px] font-mono-num font-medium text-[#0D0D0D] dark:text-white">
                          {row.balance}
                        </div>
                        <div className="text-[12px] text-neutral-500 dark:text-neutral-400">
                          {row.status}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'results' && (
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-[17px] font-semibold tracking-tight text-[#0D0D0D] dark:text-white">
                      {resultsMode === 'marks'
                        ? 'Term II mark sheet · Primary 5'
                        : 'Term II report card · Aisha Nakato'}
                    </h3>
                    <p className="mt-0.5 text-[13px] text-neutral-500 dark:text-neutral-400">
                      {resultsMode === 'marks'
                        ? 'Recorded subject marks compile directly into report cards.'
                        : 'Sample printable summary compiled from Term II marks.'}
                    </p>
                  </div>

                  <div className="inline-flex rounded-full bg-[#F4F4F5] p-0.5 dark:bg-white/10">
                    <button
                      type="button"
                      onClick={() => setResultsMode('marks')}
                      className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                        resultsMode === 'marks'
                          ? 'bg-white text-[#0D0D0D] shadow-xs dark:bg-black dark:text-white'
                          : 'text-neutral-600 dark:text-neutral-300'
                      }`}
                    >
                      Mark sheet
                    </button>
                    <button
                      type="button"
                      onClick={() => setResultsMode('report')}
                      className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                        resultsMode === 'report'
                          ? 'bg-white text-[#0D0D0D] shadow-xs dark:bg-black dark:text-white'
                          : 'text-neutral-600 dark:text-neutral-300'
                      }`}
                    >
                      Report card
                    </button>
                  </div>
                </div>

                {resultsMode === 'marks' ? (
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left text-[13px]">
                      <thead>
                        <tr className="border-b border-black/[0.08] text-[12px] text-neutral-500 dark:border-white/10 dark:text-neutral-400">
                          <th className="pb-2 font-medium">Subject</th>
                          <th className="pb-2 font-medium text-right">Mid</th>
                          <th className="pb-2 font-medium text-right">End</th>
                          <th className="pb-2 font-medium text-right">Grade</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-black/[0.06] dark:divide-white/10">
                        {SAMPLE_RESULTS_SHEET.map((row) => (
                          <tr key={row.subject}>
                            <td className="py-2.5">
                              <div className="font-medium text-[#0D0D0D] dark:text-white">
                                {row.subject}
                              </div>
                              <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
                                {row.teacher}
                              </div>
                            </td>
                            <td className="py-2.5 text-right font-mono-num text-neutral-600 dark:text-neutral-300">
                              {row.midTerm}
                            </td>
                            <td className="py-2.5 text-right font-mono-num text-[#0D0D0D] dark:text-white">
                              {row.endTerm}
                            </td>
                            <td className="py-2.5 text-right font-mono-num font-semibold text-[#0D0D0D] dark:text-white">
                              {row.grade}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="mt-4 rounded-lg border border-black/[0.08] bg-[#FAFAFA] p-4 dark:border-white/10 dark:bg-white/[0.03]">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] pb-3 text-[12px] dark:border-white/10">
                      <div>
                        <span className="font-semibold text-[#0D0D0D] dark:text-white">
                          Aisha Nakato
                        </span>
                        <span className="ml-2 text-neutral-500 dark:text-neutral-400">
                          Primary 5 · North
                        </span>
                      </div>
                      <span className="font-mono-num text-neutral-500 dark:text-neutral-400">
                        Sample report
                      </span>
                    </div>

                    <div className="mt-3 space-y-2 text-[13px]">
                      {SAMPLE_RESULTS_SHEET.map((row) => (
                        <div
                          key={row.subject}
                          className="flex items-center justify-between"
                        >
                          <span className="text-neutral-700 dark:text-neutral-300">
                            {row.subject}
                          </span>
                          <span className="font-mono-num font-medium text-[#0D0D0D] dark:text-white">
                            {row.endTerm}% · {row.grade}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3.5 flex items-center justify-between border-t border-black/[0.06] pt-3 text-[12px] dark:border-white/10">
                      <span className="font-medium text-[#0D0D0D] dark:text-white">
                        Aggregate 7 · Division I
                      </span>
                      <span className="text-neutral-500 dark:text-neutral-400">
                        Total 327 / 400
                      </span>
                    </div>
                    <p className="mt-2 text-[12px] text-neutral-600 dark:text-neutral-400">
                      Remark: Consistent progress in English and Science across Term II.
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'parents' && (
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-[17px] font-semibold tracking-tight text-[#0D0D0D] dark:text-white">
                      Parent notifications
                    </h3>
                    <p className="mt-0.5 text-[13px] text-neutral-500 dark:text-neutral-400">
                      Direct updates from school administration to guardians.
                    </p>
                  </div>
                  <span className="text-[12px] text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
                    Sample data
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  {SAMPLE_PARENT_NOTICES.map((notice) => (
                    <div
                      key={notice.title}
                      className="rounded-lg bg-[#F4F4F5] p-3.5 dark:bg-white/[0.06]"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[13px] font-medium text-[#0D0D0D] dark:text-white">
                          {notice.title}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
                          <Check className="h-3 w-3" />
                          {notice.time}
                        </span>
                      </div>
                      <div className="mt-1 text-[12px] text-neutral-500 dark:text-neutral-400">
                        {notice.audience} · {notice.channel}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
