import { FormEvent, useEffect, useState } from 'react';
import {
  buildAffiliateUrl,
  FOCUS_MAP,
  FocusSlug,
  PREVIEW_CHECKLIST_STEPS,
  STITCH_IMAGES,
} from '../data/reviewData';
import { copyToClipboard } from '../utils/clipboard';
import { ResilientImage } from './ResilientImage';

interface LeadMagnetSectionProps {
  currentFocus: FocusSlug;
  currentBaseUrl: string;
}

const STORAGE_KEY = 'smartbuzz_checklist_state_v1';

export function LeadMagnetSection({
  currentFocus,
  currentBaseUrl,
}: LeadMagnetSectionProps) {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [permission, setPermission] = useState(false);
  const [formError, setFormError] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [unlockedName, setUnlockedName] = useState('');
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean[]>>({});
  const [copyStatus, setCopyStatus] = useState<{ message: string; isError: boolean }>({
    message: '',
    isError: false,
  });

  // Restore saved state safely if available
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          isUnlocked?: boolean;
          unlockedName?: string;
          checkedSteps?: Record<string, boolean[]>;
        };
        if (parsed.isUnlocked) {
          setIsUnlocked(true);
          setUnlockedName(parsed.unlockedName || '');
        }
        if (parsed.checkedSteps) {
          setCheckedSteps(parsed.checkedSteps);
        }
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const persistState = (
    nextUnlocked: boolean,
    nextName: string,
    nextChecked: Record<string, boolean[]>,
  ) => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          isUnlocked: nextUnlocked,
          unlockedName: nextName,
          checkedSteps: nextChecked,
          focus: currentFocus,
        }),
      );
    } catch {
      // Ignore storage restrictions
    }
  };

  const activeData = FOCUS_MAP[currentFocus];
  const currentChecks = checkedSteps[currentFocus] || [false, false, false, false];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailVal = email.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

    if (!isValidEmail) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!permission) {
      setFormError('Please check the permission box to unlock your checklist.');
      return;
    }

    const cleanName = firstName.trim();
    setFormError('');
    setUnlockedName(cleanName);
    setIsUnlocked(true);
    persistState(true, cleanName, checkedSteps);
  };

  const toggleStep = (index: number) => {
    const updatedForFocus = [...currentChecks];
    updatedForFocus[index] = !updatedForFocus[index];
    const nextChecked = {
      ...checkedSteps,
      [currentFocus]: updatedForFocus,
    };
    setCheckedSteps(nextChecked);
    persistState(isUnlocked, unlockedName, nextChecked);
  };

  const handleCopyChecklist = async () => {
    const lines = [
      `SmartBuzz AI Income Starter Checklist (${activeData.label})`,
      '--------------------------------------------------',
      ...activeData.checklist.map(
        (step, i) => `[${currentChecks[i] ? 'x' : ' '}] Step ${i + 1}: ${step}`,
      ),
      '',
      `Builder Link: ${buildAffiliateUrl(currentBaseUrl, currentFocus)}`,
    ];

    const ok = await copyToClipboard(lines.join('\n'));
    if (ok) {
      setCopyStatus({ message: 'Checklist copied to clipboard!', isError: false });
    } else {
      setCopyStatus({
        message: 'Copy unavailable in this browser; please copy manually.',
        isError: true,
      });
    }
  };

  const titlePrefix = unlockedName ? `${unlockedName}'s ` : 'Your ';

  return (
    <section className="py-7" id="lead-magnet">
      <div className="w-full max-w-[1120px] mx-auto px-5">
        <div className="rounded-[20px] p-4.5 sm:p-7 border border-sky-400/38 bg-gradient-to-br from-[#161f42]/96 to-[#111833]/98 shadow-[0_18px_40px_-18px_rgba(2,6,23,0.75)]">
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-7 items-start">
            {/* Left Preview Column */}
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-400/12 border border-sky-400/30 text-[#38bdf8] text-[0.8rem] font-semibold mb-3.5">
                Free Action Resource
              </span>
              <h2 className="m-0 mb-3.5 text-[clamp(1.35rem,2.2vw,1.75rem)] leading-[1.25] tracking-[-0.01em] font-bold text-[#f1f5f9]">
                Free AI Income Starter Checklist
              </h2>
              <p className="m-0 mb-4 text-[#cbd5e1]">
                Want a practical roadmap you can execute right away alongside the 2-Minute Builder?
                Unlock our 4-step <strong className="text-[#f1f5f9]">AI Income Starter Checklist</strong>,
                dynamically tailored to your selected focus (
                <strong className="text-[#f1f5f9]">{activeData.label}</strong>).
              </p>

              <ul className="list-none m-0 mt-4 p-0 grid gap-3">
                {PREVIEW_CHECKLIST_STEPS.map((item) => (
                  <li
                    key={item.num}
                    className="flex gap-3 items-start bg-[#070b1a]/52 border border-slate-400/20 rounded-[8px] px-3.5 py-3 text-[0.92rem] text-[#cbd5e1]"
                  >
                    <span className="shrink-0 w-[26px] h-[26px] rounded-full inline-grid place-items-center bg-sky-400/16 text-[#38bdf8] font-bold text-[0.82rem] tabular-nums">
                      {item.num}
                    </span>
                    <div>
                      <strong className="text-[#f1f5f9]">{item.lead}</strong> {item.body}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Form / Unlocked Checklist Column */}
            <div>
              <ResilientImage
                src={STITCH_IMAGES.checklistBlueprint.src}
                alt={STITCH_IMAGES.checklistBlueprint.alt}
                variant={STITCH_IMAGES.checklistBlueprint.variant}
                className="mb-4"
              />

              {!isUnlocked ? (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="bg-[#070b1a]/65 border border-slate-400/20 rounded-[14px] p-5.5 grid gap-3.5"
                >
                  <h3 className="m-0 text-[1.12rem] font-bold text-[#38bdf8]">
                    Unlock Your Tailored Checklist
                  </h3>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="first-name" className="text-[0.84rem] font-semibold text-[#cbd5e1]">
                      First Name
                    </label>
                    <input
                      id="first-name"
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Alex"
                      autoComplete="given-name"
                      className="w-full px-3 py-2.5 rounded-[8px] border border-slate-400/20 bg-[#070b1a] text-[#f1f5f9] text-[0.92rem] focus:border-[#38bdf8] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="email-address"
                      className="text-[0.84rem] font-semibold text-[#cbd5e1]"
                    >
                      Email Address <span className="text-[#fb923c]">*</span>
                    </label>
                    <input
                      id="email-address"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      autoComplete="email"
                      className="w-full px-3 py-2.5 rounded-[8px] border border-slate-400/20 bg-[#070b1a] text-[#f1f5f9] text-[0.92rem] focus:border-[#38bdf8] focus:outline-none"
                    />
                  </div>

                  <label className="flex gap-2.5 items-start text-[0.84rem] text-[#cbd5e1] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={permission}
                      onChange={(e) => setPermission(e.target.checked)}
                      required
                      className="mt-1 w-4 h-4 accent-[#38bdf8] shrink-0"
                    />
                    <span>
                      Yes, unlock my free AI Income Starter Checklist and send occasional SmartBuzz
                      workflow tips (unsubscribe anytime).
                    </span>
                  </label>

                  {formError && (
                    <div role="alert" className="text-[#fca5a5] text-[0.84rem]">
                      {formError}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[8px] font-bold text-[0.95rem] leading-[1.2] text-[#070b1a] bg-gradient-to-br from-[#38bdf8] to-[#60a5fa] hover:from-[#67e8f9] hover:to-[#38bdf8] shadow-[0_8px_24px_-6px_rgba(56,189,248,0.45)] cursor-pointer transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    Unlock Free Starter Checklist →
                  </button>
                </form>
              ) : (
                <div
                  aria-live="polite"
                  className="bg-[#070b1a]/72 border border-emerald-400/45 rounded-[14px] p-5.5"
                >
                  <div className="flex items-center justify-between gap-3 flex-wrap mb-3">
                    <span className="text-[0.78rem] font-bold text-[#070b1a] bg-[#34d399] px-2.5 py-1 rounded-full">
                      Unlocked
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyChecklist}
                      className="inline-flex items-center justify-center px-3.5 py-2 rounded-[8px] font-bold text-[0.85rem] text-[#f1f5f9] bg-[#161f42] border border-slate-400/20 hover:border-[#38bdf8] cursor-pointer transition-all duration-150"
                    >
                      Copy Checklist
                    </button>
                  </div>

                  <h3 className="m-0 mb-1.5 text-[1.12rem] font-bold text-[#38bdf8]">
                    {titlePrefix}
                    {activeData.label} Starter Checklist
                  </h3>
                  <p className="text-[0.86rem] text-[#cbd5e1] mb-3">
                    Tailored for {activeData.label}. Check off each step or copy the list below.
                  </p>

                  <ul className="list-none m-0 mb-4 p-0 grid gap-2.5">
                    {activeData.checklist.map((stepText, idx) => {
                      const isDone = Boolean(currentChecks[idx]);
                      const inputId = `cl-step-${currentFocus}-${idx}`;
                      return (
                        <li
                          key={inputId}
                          className="flex gap-2.5 items-start px-3 py-2.5 rounded-[8px] bg-[#111833] border border-slate-400/20 text-[0.92rem]"
                        >
                          <input
                            id={inputId}
                            type="checkbox"
                            checked={isDone}
                            onChange={() => toggleStep(idx)}
                            className="mt-1 w-[17px] h-[17px] accent-[#34d399] shrink-0 cursor-pointer"
                          />
                          <label
                            htmlFor={inputId}
                            className={`cursor-pointer ${
                              isDone ? 'line-through text-[#94a3b8]' : 'text-[#cbd5e1]'
                            }`}
                          >
                            Step {idx + 1}: {stepText}
                          </label>
                        </li>
                      );
                    })}
                  </ul>

                  {copyStatus.message && (
                    <div
                      aria-live="polite"
                      className={`text-[0.82rem] ${
                        copyStatus.isError ? 'text-[#fca5a5]' : 'text-[#34d399]'
                      }`}
                    >
                      {copyStatus.message}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
