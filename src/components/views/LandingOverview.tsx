import React, { useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  Coins,
  Compass,
  Copy,
  Gift,
  Info,
  Lock,
  LogIn,
  Mail,
  Scale,
  ShieldCheck,
  Timer,
} from 'lucide-react';
import { useFocusApp } from '../../context/FocusAppContext';
import { useI18n } from '../../i18n/I18nContext';
import { PUBLIC_LANDING_COPY } from '../../i18n/landingCopy';
import { CORPORATE_REWARD_IMAGES } from '../../shared/rewardMedia';
import type { PlatformSection } from '../../types/navigation';
import { BusinessInsightsPreview } from '../landing/BusinessInsightsPreview';
import { HowItWorksSection } from '../landing/HowItWorksSection';
import { LandingFaqSection } from '../landing/LandingFaqSection';

interface LandingOverviewProps {
  onSelectProduct: (section: PlatformSection) => void;
}

export function LandingOverview({ onSelectProduct }: LandingOverviewProps) {
  const { t, locale } = useI18n();
  const copy = PUBLIC_LANDING_COPY[locale];
  const { openAuthModal, isAuthenticated, publicBootstrap, workspace } = useFocusApp();

  const authSignInTab = publicBootstrap?.demoAuthEnabled ? 'roles' : 'signin';
  const authCreateBusinessTab =
    publicBootstrap?.trialEnabled !== false ? 'trial' : 'owner';

  const currentRole = workspace?.currentUser.role;
  const isPlatformOwner = currentRole === 'platform:platform_admin';
  const canOpenBonusWorkspace = Boolean(
    workspace &&
      !isPlatformOwner &&
      ['work:owner', 'work:admin', 'work:branch_admin', 'work:manager'].includes(
        workspace.currentUser.role
      )
  );

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactOrg, setContactOrg] = useState('');
  const [contactTeamSize, setContactTeamSize] = useState('50–250');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState<string | null>(null);
  const [pilotBriefReady, setPilotBriefReady] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const markImgFailed = (key: string) =>
    setImgErrors((prev) => ({ ...prev, [key]: true }));

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const buildPilotBriefText = () => {
    const lines = [
      `FOCUS Rewards — Pilot Inquiry`,
      `Name: ${contactName.trim()}`,
      `Work Email: ${contactEmail.trim()}`,
      `Company: ${contactOrg.trim()}`,
      `Team Size: ${contactTeamSize} ${copy.finalCta.employeesSuffix}`,
    ];
    if (contactMessage.trim()) {
      lines.push(`Goals / Notes: ${contactMessage.trim()}`);
    }
    return lines.join('\n');
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = contactEmail.trim();
    if (
      !contactName.trim() ||
      !cleanEmail.includes('@') ||
      cleanEmail.length < 5 ||
      !contactOrg.trim()
    ) {
      setContactError(t.ui.landingPage.formErrorInvalid);
      setPilotBriefReady(false);
      return;
    }
    setContactError(null);
    setCopiedBrief(false);
    setPilotBriefReady(true);
  };

  const handleCopyPilotBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildPilotBriefText());
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      setCopiedBrief(false);
    }
  };

  const mailtoHref = `mailto:support@focusrewards.com?subject=${encodeURIComponent(
    `FOCUS Rewards Pilot Inquiry — ${contactOrg.trim() || 'Organization'}`
  )}&body=${encodeURIComponent(buildPilotBriefText())}`;

  return (
    <div id="top" className="luxury-canvas text-slate-900 dark:text-[#FFFFFF]">
      {/* =====================================================================
          1. HERO — Philosophy-First Obsidian & Metallic Gold Flagship
         ===================================================================== */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#050505] text-[#FFFFFF]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(245,197,24,0.16),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(212,175,55,0.08),transparent_55%)]"
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-[#FFE26A]">
              FOCUS Rewards · {copy.hero.kicker}
            </p>

            <h1 className="font-display mt-4 whitespace-pre-line text-[clamp(2.05rem,3.85vw,3.3rem)] font-bold leading-[1.1] tracking-tight text-[#FFFFFF] [text-wrap:balance]">
              {copy.hero.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#C4C4C4] sm:text-lg">
              {copy.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {isAuthenticated ? (
                <>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(isPlatformOwner ? 'super-admin' : 'home')}
                    className="btn-gold-luxury inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-xl px-6 py-3 text-sm"
                  >
                    <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="whitespace-nowrap">
                      {isPlatformOwner
                        ? copy.hero.openPlatformControl
                        : copy.hero.openWorkspace}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
                  </button>
                  {canOpenBonusWorkspace && (
                    <button
                      type="button"
                      onClick={() => onSelectProduct('bonus')}
                      className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-xl border border-white/[0.16] bg-white/[0.04] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-[#F5C518]/50 hover:bg-white/[0.08]"
                    >
                      <Briefcase className="h-4 w-4 shrink-0 text-[#FFE26A]" aria-hidden="true" />
                      <span className="whitespace-nowrap">{copy.hero.openBonusWorkspace}</span>
                    </button>
                  )}
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => openAuthModal(authCreateBusinessTab)}
                    className="btn-gold-luxury inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-xl px-6 py-3 text-sm"
                  >
                    <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="whitespace-nowrap">{copy.hero.primaryStartBusiness}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('how-it-works')}
                    className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-xl border border-white/[0.16] bg-white/[0.04] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-[#F5C518]/50 hover:bg-white/[0.08]"
                  >
                    <span className="whitespace-nowrap">{copy.hero.secondaryHowItWorks}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectProduct('pricing')}
                    className="inline-flex min-h-[48px] shrink-0 items-center gap-1.5 px-2 py-3 text-sm font-medium text-[#FFE26A] transition-colors hover:text-[#FFFFFF]"
                  >
                    <span className="whitespace-nowrap">{copy.hero.tertiaryPricing}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <p className="mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-medium text-[#A3A3A3]">
              {copy.hero.trustLine.map((item, idx) => (
                <React.Fragment key={item}>
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[#F5C518]/60">
                      ·
                    </span>
                  )}
                  <span>{item}</span>
                </React.Fragment>
              ))}
            </p>
          </div>

          <div className="flex flex-col lg:col-span-6">
            <div className="relative flex min-h-[290px] flex-1 overflow-hidden rounded-2xl border border-white/[0.12] bg-[#111111] sm:min-h-[360px]">
              {!imgErrors.hero ? (
                <img
                  src={CORPORATE_REWARD_IMAGES.executiveAlignment}
                  alt={copy.hero.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => markImgFailed('hero')}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#111111] p-8 text-center">
                  <ShieldCheck className="h-10 w-10 text-[#F5C518]" aria-hidden="true" />
                  <p className="mt-3 text-sm font-semibold text-[#FFFFFF]">
                    {copy.hero.captionLeft}
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-[#050505]/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 px-5 py-4 text-xs">
                <span className="font-semibold text-[#FFFFFF]">{copy.hero.captionLeft}</span>
                <span className="text-[#FFE26A]">{copy.hero.captionRight}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. THE PROBLEM — Why Subjective Bonuses Break Trust
         ===================================================================== */}
      <section
        id="the-problem"
        className="scroll-mt-20 border-b border-[#E2DED5] bg-[#F7F6F2] py-16 dark:border-white/[0.08] dark:bg-[#080808] sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B6D1B] dark:text-[#FFE26A]">
              {copy.problem.eyebrow}
            </p>
            <h2 className="font-display mt-3 text-[clamp(1.85rem,3.2vw,2.65rem)] font-bold leading-[1.12] tracking-tight text-slate-950 dark:text-[#FFFFFF] [text-wrap:balance]">
              {copy.problem.headline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-[#A3A3A3] sm:text-lg">
              {copy.problem.intro}
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-2">
            {copy.problem.points.map((point) => (
              <div
                key={point.num}
                className="rounded-2xl border border-[#E2DED5] bg-white p-6 dark:border-white/[0.08] dark:bg-[#0E0E0E]"
              >
                <span className="font-mono text-xs font-bold text-[#8B6D1B] tabular-nums dark:text-[#F5C518]">
                  {point.num}
                </span>
                <h3 className="font-display mt-2.5 text-lg font-bold leading-snug text-slate-950 dark:text-[#FFFFFF]">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#A8A8A8]">
                  {point.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 max-w-3xl text-sm font-medium leading-relaxed text-slate-700 dark:text-[#D4D4D4] sm:text-base">
            {copy.problem.respectNote}
          </p>
        </div>
      </section>

      {/* =====================================================================
          3. THE FOCUS APPROACH — Clear Goals, Criteria & Human Approval
         ===================================================================== */}
      <section
        id="approach"
        className="scroll-mt-20 border-b border-[#E2DED5] bg-[#FFFFFF] py-16 dark:border-white/[0.08] dark:bg-[#050505] sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B6D1B] dark:text-[#FFE26A]">
                {copy.approach.eyebrow}
              </p>
              <h2 className="font-display mt-3 text-[clamp(1.85rem,3.2vw,2.65rem)] font-bold leading-[1.12] tracking-tight text-slate-950 dark:text-[#FFFFFF] [text-wrap:balance]">
                {copy.approach.headline}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-[#A3A3A3] sm:text-lg">
                {copy.approach.intro}
              </p>

              <div className="mt-6 rounded-2xl border border-[#8B6D1B]/30 bg-[#F7F6F2] p-5 dark:border-[#F5C518]/25 dark:bg-[#111111]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8B6D1B] dark:text-[#FFE26A]">
                  {copy.approach.honestyNoteTitle}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-[#CFCFCF]">
                  {copy.approach.honestyNoteBody}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#E2DED5] bg-[#141414] dark:border-white/[0.1]">
                {!imgErrors.fairRecognition ? (
                  <img
                    src={CORPORATE_REWARD_IMAGES.fairRecognition}
                    alt={copy.approach.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => markImgFailed('fairRecognition')}
                    className="aspect-[16/10] w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex aspect-[16/10] w-full items-center justify-center bg-[#141414] p-6 text-center">
                    <Scale className="h-9 w-9 text-[#F5C518]" aria-hidden="true" />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Traditional vs. FOCUS Rewards Comparison */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-[#E2DED5] bg-[#F7F6F2] dark:border-white/[0.09] dark:bg-[#0E0E0E]">
            <div className="hidden grid-cols-12 border-b border-[#E2DED5] bg-white px-6 py-4 text-xs font-semibold tracking-wide text-slate-500 dark:border-white/[0.08] dark:bg-[#141414] dark:text-[#9A9A9A] md:grid">
              <div className="col-span-3" />
              <div className="col-span-4">{copy.approach.traditionalColumnTitle}</div>
              <div className="col-span-5 text-[#8B6D1B] dark:text-[#FFE26A]">
                {copy.approach.structuredColumnTitle}
              </div>
            </div>
            <div className="divide-y divide-[#E2DED5] dark:divide-white/[0.08]">
              {copy.approach.comparisons.map((row) => (
                <div
                  key={row.dimension}
                  className="grid grid-cols-1 gap-3 px-6 py-4 md:grid-cols-12 md:gap-6"
                >
                  <div className="text-sm font-bold text-slate-950 dark:text-[#FFFFFF] md:col-span-3">
                    {row.dimension}
                  </div>
                  <div className="text-sm leading-relaxed text-slate-600 dark:text-[#9A9A9A] md:col-span-4">
                    <span className="mb-1 block text-xs font-semibold text-slate-500 md:hidden">
                      {copy.approach.traditionalColumnTitle}
                    </span>
                    {row.traditional}
                  </div>
                  <div className="text-sm font-medium leading-relaxed text-slate-900 dark:text-[#EDEDED] md:col-span-5">
                    <span className="mb-1 block text-xs font-semibold text-[#8B6D1B] dark:text-[#FFE26A] md:hidden">
                      {copy.approach.structuredColumnTitle}
                    </span>
                    {row.structured}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. HOW IT WORKS — Interactive 5-Stage Operational Workflow
         ===================================================================== */}
      <HowItWorksSection />

      {/* =====================================================================
          5. VERIFIED FOCUS — Optional Verified Sessions, Never Auto-Cash
         ===================================================================== */}
      <section
        id="verified-focus"
        className="scroll-mt-20 border-b border-[#E2DED5] bg-[#FFFFFF] py-16 dark:border-white/[0.08] dark:bg-[#050505] sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2">
                <Timer
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#8B6D1B] dark:text-[#F5C518]"
                />
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B6D1B] dark:text-[#FFE26A]">
                  {copy.verifiedFocus.eyebrow}
                </p>
              </div>
              <h2 className="font-display mt-3 text-[clamp(1.8rem,3vw,2.45rem)] font-bold leading-[1.12] tracking-tight text-slate-950 dark:text-[#FFFFFF] [text-wrap:balance]">
                {copy.verifiedFocus.headline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-[#A3A3A3]">
                {copy.verifiedFocus.subtitle}
              </p>

              <div className="mt-6 rounded-2xl border border-[#8B6D1B]/30 bg-[#F7F6F2] p-5 dark:border-[#F5C518]/25 dark:bg-[#111111]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8B6D1B] dark:text-[#FFE26A]">
                  {copy.verifiedFocus.clarificationTitle}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-[#CFCFCF]">
                  {copy.verifiedFocus.clarificationBody}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:col-span-7">
              {copy.verifiedFocus.pillars.map((pillar) => (
                <div
                  key={pillar.num}
                  className="rounded-2xl border border-[#E2DED5] bg-[#F7F6F2] p-5 dark:border-white/[0.08] dark:bg-[#0E0E0E]"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-bold text-[#8B6D1B] tabular-nums dark:text-[#F5C518]">
                      {pillar.num}
                    </span>
                    <h3 className="font-display text-base font-bold text-slate-950 dark:text-[#FFFFFF] sm:text-lg">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 ps-7 text-sm leading-relaxed text-slate-600 dark:text-[#A8A8A8]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. EMPLOYEE EXPERIENCE — Clarity, Progress & Privacy
         ===================================================================== */}
      <section
        id="for-employees"
        className="scroll-mt-20 border-b border-[#E2DED5] bg-[#F7F6F2] py-16 dark:border-white/[0.08] dark:bg-[#080808] sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B6D1B] dark:text-[#FFE26A]">
                {copy.employeeExperience.eyebrow}
              </p>
              <h2 className="font-display mt-3 text-[clamp(1.85rem,3.1vw,2.55rem)] font-bold leading-[1.12] tracking-tight text-slate-950 dark:text-[#FFFFFF] [text-wrap:balance]">
                {copy.employeeExperience.headline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-[#A3A3A3]">
                {copy.employeeExperience.subtitle}
              </p>

              <div className="mt-7 grid grid-cols-1 gap-4">
                {copy.employeeExperience.points.map((point) => (
                  <div
                    key={point.num}
                    className="rounded-2xl border border-[#E2DED5] bg-white p-5 dark:border-white/[0.08] dark:bg-[#0E0E0E]"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-bold text-[#8B6D1B] tabular-nums dark:text-[#F5C518]">
                        {point.num}
                      </span>
                      <h3 className="font-display text-base font-bold text-slate-950 dark:text-[#FFFFFF]">
                        {point.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 ps-7 text-sm leading-relaxed text-slate-600 dark:text-[#A8A8A8]">
                      {point.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() =>
                    isAuthenticated
                      ? onSelectProduct(isPlatformOwner ? 'super-admin' : 'home')
                      : openAuthModal(authSignInTab)
                  }
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#E2DED5] bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-[#8B6D1B]/45 dark:border-white/[0.14] dark:bg-[#141414] dark:text-[#FFFFFF] dark:hover:border-[#F5C518]/45"
                >
                  <LogIn className="h-4 w-4 shrink-0 text-[#8B6D1B] dark:text-[#FFE26A]" aria-hidden="true" />
                  <span>{copy.employeeExperience.ctaLabel}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#E2DED5] bg-[#141414] dark:border-white/[0.1]">
                {!imgErrors.employees ? (
                  <img
                    src={CORPORATE_REWARD_IMAGES.giftCards}
                    alt={copy.employeeExperience.sideImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => markImgFailed('employees')}
                    className="aspect-[4/3] w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full items-center justify-center bg-[#141414] p-6">
                    <Gift className="h-9 w-9 text-[#F5C518]" aria-hidden="true" />
                  </div>
                )}
              </div>

              <div className="mt-5 rounded-2xl border border-[#E2DED5] bg-white p-5 dark:border-white/[0.08] dark:bg-[#0E0E0E]">
                <div className="flex items-center gap-2.5">
                  <Lock
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#8B6D1B] dark:text-[#F5C518]"
                  />
                  <h3 className="font-display text-base font-bold text-slate-950 dark:text-[#FFFFFF]">
                    {copy.employeeExperience.sideCaptionTitle}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#A8A8A8]">
                  {copy.employeeExperience.sideCaptionBody}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. MANAGER & BUSINESS OWNER EXPERIENCE
         ===================================================================== */}
      <section
        id="for-businesses"
        className="scroll-mt-20 border-b border-[#E2DED5] bg-[#FFFFFF] py-16 dark:border-white/[0.08] dark:bg-[#050505] sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B6D1B] dark:text-[#FFE26A]">
                {copy.managerExperience.eyebrow}
              </p>
              <h2 className="font-display mt-3 text-[clamp(1.85rem,3.1vw,2.55rem)] font-bold leading-[1.12] tracking-tight text-slate-950 dark:text-[#FFFFFF] [text-wrap:balance]">
                {copy.managerExperience.headline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-[#A3A3A3]">
                {copy.managerExperience.subtitle}
              </p>

              <div className="mt-6 overflow-hidden rounded-2xl border border-[#E2DED5] bg-[#141414] dark:border-white/[0.1]">
                {!imgErrors.businesses ? (
                  <img
                    src={CORPORATE_REWARD_IMAGES.technologyTabletWorkspace}
                    alt={copy.managerExperience.sideImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => markImgFailed('businesses')}
                    className="aspect-[16/10] w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex aspect-[16/10] w-full items-center justify-center bg-[#141414] p-6">
                    <Building2 className="h-9 w-9 text-[#F5C518]" aria-hidden="true" />
                  </div>
                )}
              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-600 dark:text-[#9A9A9A]">
                {copy.managerExperience.governanceNote}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    isAuthenticated
                      ? onSelectProduct(
                          isPlatformOwner
                            ? 'super-admin'
                            : canOpenBonusWorkspace
                            ? 'bonus'
                            : 'home'
                        )
                      : openAuthModal(authCreateBusinessTab)
                  }
                  className="btn-gold-luxury inline-flex min-h-[46px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm"
                >
                  <span>{copy.managerExperience.primaryCta}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProduct('pricing')}
                  className="inline-flex min-h-[46px] items-center rounded-xl border border-[#E2DED5] bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-[#8B6D1B]/45 dark:border-white/[0.12] dark:bg-[#141414] dark:text-[#FFFFFF] dark:hover:border-[#F5C518]/40"
                >
                  {copy.managerExperience.secondaryCta}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:col-span-7">
              {copy.managerExperience.points.map((point) => (
                <div
                  key={point.num}
                  className="rounded-2xl border border-[#E2DED5] bg-[#F7F6F2] p-6 dark:border-white/[0.08] dark:bg-[#0E0E0E]"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-bold text-[#8B6D1B] tabular-nums dark:text-[#F5C518]">
                      {point.num}
                    </span>
                    <h3 className="font-display text-base font-bold text-slate-950 dark:text-[#FFFFFF] sm:text-lg">
                      {point.title}
                    </h3>
                  </div>
                  <p className="mt-2 ps-7 text-sm leading-relaxed text-slate-600 dark:text-[#A8A8A8]">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. REWARDS & BONUSES — 4 Real Reward Tracks Clearly Distinguished
         ===================================================================== */}
      <section
        id="corporate-benefits"
        className="scroll-mt-20 border-b border-[#E2DED5] bg-[#F7F6F2] py-16 dark:border-white/[0.08] dark:bg-[#080808] sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B6D1B] dark:text-[#FFE26A]">
                {copy.rewardsAndBonuses.eyebrow}
              </p>
              <h2 className="font-display mt-3 text-[clamp(1.85rem,3.2vw,2.65rem)] font-bold leading-[1.12] tracking-tight text-slate-950 dark:text-[#FFFFFF] [text-wrap:balance]">
                {copy.rewardsAndBonuses.headline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-[#A3A3A3] sm:text-lg">
                {copy.rewardsAndBonuses.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                isAuthenticated && !isPlatformOwner
                  ? onSelectProduct('rewards')
                  : scrollToSection('business-insights')
              }
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-xl border border-[#E2DED5] bg-[#F7F6F2] px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-[#8B6D1B]/45 dark:border-white/[0.12] dark:bg-[#141414] dark:text-[#FFFFFF] dark:hover:border-[#F5C518]/45 lg:self-end"
            >
              <span>{copy.rewardsAndBonuses.browseCta}</span>
              <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {copy.rewardsAndBonuses.tracks.map((track) => {
              if (track.isFocusCoins) {
                return (
                  <article
                    key={track.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#8B6D1B]/40 bg-[#0B0B0B] p-6 text-[#FFFFFF] dark:border-[#F5C518]/35 dark:bg-[#12100A] sm:p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#FFE26A]">
                          {track.category}
                        </p>
                        <Coins
                          aria-hidden="true"
                          className="h-5 w-5 shrink-0 text-[#F5C518]"
                        />
                      </div>
                      <h3 className="font-display mt-3 text-2xl font-bold text-[#FFFFFF]">
                        {track.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#C4C4C4] sm:text-base">
                        {track.description}
                      </p>
                    </div>
                    <p className="mt-6 border-t border-white/[0.1] pt-4 text-xs font-medium text-[#FFE26A]">
                      {track.policyTag}
                    </p>
                  </article>
                );
              }

              return (
                <article
                  key={track.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#E2DED5] bg-white dark:border-white/[0.08] dark:bg-[#0E0E0E]"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#141414]">
                    {track.imageUrl && !imgErrors[track.id] ? (
                      <img
                        src={track.imageUrl}
                        alt={track.title}
                        referrerPolicy="no-referrer"
                        onError={() => markImgFailed(track.id)}
                        className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#141414] p-6">
                        <Gift className="h-8 w-8 text-[#F5C518]" aria-hidden="true" />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#8B6D1B] dark:text-[#FFE26A]">
                        {track.category}
                      </p>
                      <h3 className="font-display mt-1.5 text-xl font-bold text-slate-950 dark:text-[#FFFFFF]">
                        {track.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#A8A8A8]">
                        {track.description}
                      </p>
                    </div>
                    <p className="mt-5 border-t border-[#E2DED5] pt-3.5 text-xs font-medium text-slate-600 dark:border-white/[0.08] dark:text-[#9A9A9A]">
                      {track.policyTag}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-7 text-xs leading-relaxed text-slate-600 dark:text-[#9A9A9A]">
            {copy.rewardsAndBonuses.complianceNote}
          </p>
        </div>
      </section>

      {/* =====================================================================
          9. PRODUCT DEMONSTRATION — 4 Illustrative Interactive Workspace Views
         ===================================================================== */}
      <BusinessInsightsPreview />

      {/* =====================================================================
          10. FAQ — All 15 Comprehensive Questions Across 4 Topic Filters
         ===================================================================== */}
      <LandingFaqSection />

      {/* =====================================================================
          11. FINAL CTA & HONEST PILOT BRIEF BUILDER (ZERO FALSE SUBMISSION)
         ===================================================================== */}
      <section
        id="request-demo"
        className="scroll-mt-20 bg-[#FFFFFF] py-16 dark:bg-[#050505] sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left: Executive Closing CTA */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.1] bg-[#070707] p-7 text-[#FFFFFF] sm:p-10 lg:col-span-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FFE26A]">
                  {copy.finalCta.eyebrow}
                </p>
                <h2 className="font-display mt-3 text-[clamp(1.85rem,3vw,2.55rem)] font-bold leading-[1.12] tracking-tight text-[#FFFFFF] [text-wrap:balance]">
                  {copy.finalCta.headline}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#C4C4C4]">
                  {copy.finalCta.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectProduct('pricing')}
                    className="btn-gold-luxury inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-xl px-6 py-3 text-sm"
                  >
                    <span>{copy.finalCta.primaryPricingCta}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      isAuthenticated
                        ? onSelectProduct(
                            isPlatformOwner
                              ? 'super-admin'
                              : canOpenBonusWorkspace
                              ? 'bonus'
                              : 'home'
                          )
                        : openAuthModal(authCreateBusinessTab)
                    }
                    className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-xl border border-white/[0.18] bg-white/[0.04] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-[#F5C518]/50 hover:bg-white/[0.08]"
                  >
                    <Building2 className="h-4 w-4 shrink-0 text-[#FFE26A]" aria-hidden="true" />
                    <span>{copy.finalCta.secondaryStartCta}</span>
                  </button>

                  {!isAuthenticated && (
                    <button
                      type="button"
                      onClick={() => openAuthModal(authSignInTab)}
                      className="inline-flex min-h-[48px] shrink-0 items-center gap-1.5 px-2 py-3 text-sm font-medium text-[#FFE26A] transition-colors hover:text-[#FFFFFF]"
                    >
                      <LogIn className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{copy.finalCta.signInCta}</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-10 border-t border-white/[0.1] pt-5">
                <p className="text-xs leading-relaxed text-[#A3A3A3]">
                  {copy.finalCta.readinessNote}
                </p>
              </div>
            </div>

            {/* Right: Honest Pilot Inquiry Brief Builder (No Fake Delivery Confirmation) */}
            <div className="rounded-2xl border border-[#E2DED5] bg-[#F7F6F2] p-7 dark:border-white/[0.09] dark:bg-[#0E0E0E] sm:p-10 lg:col-span-6">
              <h3 className="font-display text-xl font-bold text-slate-950 dark:text-[#FFFFFF]">
                {copy.finalCta.pilotHeading}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#A3A3A3]">
                {copy.finalCta.pilotSubtitle}
              </p>

              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#8B6D1B]/25 bg-white px-3.5 py-3 text-xs leading-relaxed text-slate-600 dark:border-[#F5C518]/20 dark:bg-[#141414] dark:text-[#A8A8A8]">
                <Info
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#8B6D1B] dark:text-[#F5C518]"
                />
                <span>{copy.finalCta.deliveryDisclosure}</span>
              </div>

              {pilotBriefReady ? (
                <div className="mt-6 space-y-4 rounded-xl border border-[#8B6D1B]/30 bg-white p-5 dark:border-[#F5C518]/30 dark:bg-[#141414]">
                  <div>
                    <p className="text-sm font-semibold text-slate-950 dark:text-[#FFFFFF]">
                      {copy.finalCta.draftReadyTitle}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-[#A3A3A3]">
                      {copy.finalCta.draftReadyBody}
                    </p>
                  </div>

                  <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg border border-[#E2DED5] bg-[#F7F6F2] p-3.5 font-mono text-xs leading-relaxed text-slate-800 dark:border-white/[0.08] dark:bg-[#0A0A0A] dark:text-[#DCDCDC]">
                    {buildPilotBriefText()}
                  </pre>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => void handleCopyPilotBrief()}
                      className="btn-gold-luxury inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs"
                    >
                      {copiedBrief ? (
                        <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {copiedBrief
                          ? copy.finalCta.copiedLabel
                          : copy.finalCta.copySummaryLabel}
                      </span>
                    </button>

                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#E2DED5] bg-[#F7F6F2] px-4 py-2 text-xs font-semibold text-slate-900 transition-colors hover:border-[#8B6D1B]/50 dark:border-white/[0.12] dark:bg-[#0B0B0B] dark:text-[#FFFFFF]"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#8B6D1B] dark:text-[#FFE26A]" aria-hidden="true" />
                      <span>{copy.finalCta.openEmailLabel}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setPilotBriefReady(false)}
                      className="inline-flex min-h-[42px] items-center px-2 py-2 text-xs font-medium text-slate-600 hover:text-slate-950 dark:text-[#A3A3A3] dark:hover:text-[#FFFFFF]"
                    >
                      {copy.finalCta.editFormLabel}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} noValidate className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="pilot-name"
                        className="block text-xs font-medium text-slate-700 dark:text-[#A3A3A3]"
                      >
                        {t.ui.landingPage.formNameLabel}
                      </label>
                      <input
                        id="pilot-name"
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#E2DED5] bg-white px-3.5 py-2 text-sm text-slate-950 focus:border-[#F5C518] focus:outline-none dark:border-white/[0.1] dark:bg-[#080808] dark:text-[#FFFFFF]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="pilot-email"
                        className="block text-xs font-medium text-slate-700 dark:text-[#A3A3A3]"
                      >
                        {copy.finalCta.workEmailLabel}
                      </label>
                      <input
                        id="pilot-email"
                        type="email"
                        dir="ltr"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#E2DED5] bg-white px-3.5 py-2 text-sm text-slate-950 focus:border-[#F5C518] focus:outline-none dark:border-white/[0.1] dark:bg-[#080808] dark:text-[#FFFFFF]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="pilot-org"
                        className="block text-xs font-medium text-slate-700 dark:text-[#A3A3A3]"
                      >
                        {copy.finalCta.companyNameLabel}
                      </label>
                      <input
                        id="pilot-org"
                        type="text"
                        value={contactOrg}
                        onChange={(e) => setContactOrg(e.target.value)}
                        className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#E2DED5] bg-white px-3.5 py-2 text-sm text-slate-950 focus:border-[#F5C518] focus:outline-none dark:border-white/[0.1] dark:bg-[#080808] dark:text-[#FFFFFF]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="pilot-size"
                        className="block text-xs font-medium text-slate-700 dark:text-[#A3A3A3]"
                      >
                        {copy.finalCta.companySizeLabel}
                      </label>
                      <select
                        id="pilot-size"
                        value={contactTeamSize}
                        onChange={(e) => setContactTeamSize(e.target.value)}
                        className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#E2DED5] bg-white px-3.5 py-2 text-sm text-slate-950 focus:border-[#F5C518] focus:outline-none dark:border-white/[0.1] dark:bg-[#080808] dark:text-[#FFFFFF]"
                      >
                        <option value="20–50">20–50 {copy.finalCta.employeesSuffix}</option>
                        <option value="50–250">50–250 {copy.finalCta.employeesSuffix}</option>
                        <option value="250–1000">250–1,000 {copy.finalCta.employeesSuffix}</option>
                        <option value="1000+">1,000+ {copy.finalCta.employeesSuffix}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="pilot-message"
                      className="block text-xs font-medium text-slate-700 dark:text-[#A3A3A3]"
                    >
                      {t.ui.landingPage.formMessageLabel}
                    </label>
                    <textarea
                      id="pilot-message"
                      rows={3}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#E2DED5] bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#F5C518] focus:outline-none dark:border-white/[0.1] dark:bg-[#080808] dark:text-[#FFFFFF]"
                    />
                  </div>

                  {contactError && (
                    <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
                      {contactError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="btn-gold-luxury inline-flex min-h-[46px] w-full items-center justify-center rounded-xl px-5 py-2.5 text-sm sm:w-auto"
                  >
                    {copy.finalCta.prepareDraftLabel}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
