import { FormEvent, useState } from 'react';
import { ArrowRight, ArrowLeft, CheckCircle2, Mail, Send, Sparkles } from 'lucide-react';

export interface CheckInState {
  budgetBand: string;
  terrain: string;
  transition: string;
  timeline: string;
  topQuestion: string;
  monthlyOptIn: boolean;
}

interface Props {
  state: CheckInState;
  onChange: (patch: Partial<CheckInState>) => void;
  onBudgetPreset: (val: number) => void;
  onTerrainFilter: (val: 'all' | 'flat' | 'hills') => void;
  onPathSwitch: (val: 'buy-first' | 'sell-first') => void;
  onHorizonSwitch: (val: 'spring-2027' | 'fall-2027' | 'horizon-2028') => void;
  submitted: boolean;
  onSubmitted: (v: boolean) => void;
  compact?: boolean;
}

const BUDGET_OPTIONS = [
  {
    label: 'Under $3.2M',
    val: 3_050_000,
    reply: 'Best fit: San Carlos Hills & Belmont (Carlmont) 4-beds like Cipriani ($3.0M) or Coronado ($2.55M).',
  },
  {
    label: '$3.2M – $3.6M',
    val: 3_500_000,
    reply: 'Sweet spot for White Oaks flats ($3.43M), Central Belmont ($3.49M), and selective winter Burlingame deals.',
  },
  {
    label: '$3.6M – $4.0M',
    val: 3_850_000,
    reply: 'Opens up Burlingame Easton Addition flats ($3.65M–$3.90M) alongside turnkey San Carlos 4-beds.',
  },
  {
    label: '$4.0M+ Turnkey',
    val: 4_150_000,
    reply: 'Full Peninsula access — including prime Ray Park & Eaton Ave flat turnkey 4-bedroom homes.',
  },
  {
    label: 'Still Figuring Out',
    val: 3_500_000,
    reply: 'Totally normal — we will use $3.5M as a starting lens below and calibrate together after touring.',
  },
];

const TERRAIN_OPTIONS = [
  {
    label: 'Strongly Prefer Flat',
    filter: 'flat' as const,
    reply: 'Smart for Aarav — level yard, bikeable streets & fastest Peninsula resale liquidity.',
  },
  {
    label: 'Flat, Open to Gentle Hills',
    filter: 'all' as const,
    reply: 'Best balance — lets us compare White Oaks / Easton flats against lower-hill value pockets.',
  },
  {
    label: 'Open to Hills (+Space/Views)',
    filter: 'hills' as const,
    reply: 'Hillside homes typically save 12%–22% per sq ft — often unlocking 500–900 extra sq ft for the same budget.',
  },
  {
    label: 'Need to Tour Both',
    filter: 'all' as const,
    reply: 'Easy fix: one 90-minute weekend contrast tour (2 flats + 2 hills) makes the answer obvious.',
  },
];

const TIMELINE_OPTIONS = [
  { label: 'Spring 2027 (3–6m)', horizon: 'spring-2027' as const },
  { label: 'Fall 2027 (6–10m)', horizon: 'fall-2027' as const },
  { label: '2028+ / Just Watching', horizon: 'horizon-2028' as const },
];

const PATH_OPTIONS = [
  { label: 'Buy First (1 Move)', path: 'buy-first' as const },
  { label: 'Sell First + Rent-Back', path: 'sell-first' as const },
  { label: 'Sell First + Short-Term Rental', path: 'sell-first' as const },
  { label: 'Want Sean’s Rec', path: 'buy-first' as const },
];

export default function HeroConversationCard({
  state,
  onChange,
  onBudgetPreset,
  onTerrainFilter,
  onPathSwitch,
  onHorizonSwitch,
  submitted,
  onSubmitted,
  compact = false,
}: Props) {
  const [step, setStep] = useState<number>(0);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const budgetReply = BUDGET_OPTIONS.find((o) => o.label === state.budgetBand)?.reply;
  const terrainReply = TERRAIN_OPTIONS.find((o) => o.label === state.terrain)?.reply;

  const summaryText = [
    `Client: Luv, Navita & Aarav (728 Newport Cir, Redwood City 94065)`,
    `1. Budget Comfort: ${state.budgetBand || 'Not picked yet'}`,
    `2. Flat vs. Hills: ${state.terrain || 'Not picked yet'}`,
    `3. Timeline: ${state.timeline || 'Not picked yet'}`,
    `4. Buy First vs. Sell First: ${state.transition || 'Not picked yet'}`,
    `5. Monthly 15th Valuation & Comp Pulse: ${state.monthlyOptIn ? 'Yes' : 'No'}`,
    `6. #1 Question for Sean: ${state.topQuestion || '(None entered)'}`,
  ].join('\n');

  const mailtoHref = `mailto:ongoing@gmail.com?subject=${encodeURIComponent(
    '728 Newport Cir — Quick Answers from Luv & Navita'
  )}&body=${encodeURIComponent(summaryText)}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');
    try {
      const res = await fetch('https://formsubmit.co/ajax/ongoing@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: '728 Newport Cir — Luv & Navita Interactive Check-In',
          _template: 'table',
          Client: 'Luv, Navita & Aarav (728 Newport Cir)',
          Budget_Comfort: state.budgetBand,
          Flat_vs_Hills: state.terrain,
          Timeline: state.timeline,
          Buy_vs_Sell: state.transition,
          Monthly_Pulse_15th: state.monthlyOptIn ? 'Yes' : 'No',
          Top_Question: state.topQuestion || 'None entered',
        }),
      });
      if (!res.ok) throw new Error('blocked');
      onSubmitted(true);
    } catch {
      setErrorMsg('Browser blocked direct submit — tap "Send via Email App" below to send immediately.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-[#1A2729]/95 backdrop-blur-md border border-[#58B09C] rounded-xl p-6 text-center shadow-2xl">
        <CheckCircle2 className="w-10 h-10 text-[#58B09C] mx-auto mb-2.5" />
        <h3 className="font-serif-editorial text-2xl font-bold text-white">Sent Straight to Sean!</h3>
        <p className="text-xs text-[#C7D3D5] mt-1.5 leading-relaxed">
          Thank you, Luv &amp; Navita. I&apos;ll reply personally to your question and tailor the{' '}
          <strong className="text-[#D4B272]">January 15th Monthly Pulse</strong> to your exact criteria.
        </p>
        <div className="mt-4 flex justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              onSubmitted(false);
              setStep(3);
            }}
            className="px-3.5 py-1.5 rounded bg-[#223336] border border-[#3C5155] text-xs font-semibold text-[#D4B272] hover:border-[#D4B272] cursor-pointer"
          >
            Ask Another Question
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${
        compact ? 'bg-[#1A2729]' : 'bg-[#1A2729]/92 backdrop-blur-md shadow-2xl'
      } border border-[#B89352]/55 rounded-xl p-5 sm:p-6 text-white`}
    >
      {/* Header + Progress */}
      <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#2F4246]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#58B09C] animate-pulse" />
          <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#D4B272]">
            QUICK CHECK-IN WITH SEAN · 30 SECONDS
          </span>
        </div>
        <span className="text-[11px] font-semibold text-[#A5B4B6]">Step {step + 1} / 4</span>
      </div>

      {/* Stepper Dots */}
      <div className="grid grid-cols-4 gap-1.5 mb-5">
        {['Budget', 'Terrain', 'Timing', 'Ask Sean'].map((lbl, idx) => (
          <button
            key={lbl}
            type="button"
            onClick={() => setStep(idx)}
            className="text-left cursor-pointer group"
          >
            <div
              className={`h-1.5 rounded-full transition ${
                idx <= step ? 'bg-[#D4B272]' : 'bg-[#2E4044] group-hover:bg-[#42585D]'
              }`}
            />
            <div
              className={`text-[10px] mt-1 font-semibold ${
                idx === step ? 'text-[#D4B272]' : idx < step ? 'text-[#C8D3D5]' : 'text-[#7A8D90]'
              }`}
            >
              {idx + 1}. {lbl}
            </div>
          </button>
        ))}
      </div>

      {/* STEP 0: BUDGET */}
      {step === 0 && (
        <div className="space-y-3.5">
          <div>
            <h3 className="font-serif-editorial text-xl sm:text-2xl font-semibold text-white leading-snug">
              What budget range feels comfortable for your next 4-bedroom home?
            </h3>
            <p className="text-xs text-[#A9B8BA] mt-1">
              Tap one — the map &amp; timing calculator below will adapt live to your pick.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {BUDGET_OPTIONS.map((opt) => {
              const active = state.budgetBand === opt.label;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => {
                    onChange({ budgetBand: opt.label });
                    onBudgetPreset(opt.val);
                  }}
                  className={`px-3 py-2 rounded-md text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-[#D4B272] text-[#1A2729] shadow-xs'
                      : 'bg-[#223336] text-[#D9E2E3] border border-[#364B4F] hover:border-[#D4B272]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          {budgetReply && (
            <div className="bg-[#223538] border-l-2 border-[#D4B272] px-3 py-2.5 rounded-r text-xs text-[#DCE5E6] flex items-start gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#D4B272] shrink-0 mt-0.5" />
              <span>{budgetReply}</span>
            </div>
          )}
          <div className="pt-1 flex justify-end">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-4 py-2 rounded-md bg-[#D4B272] text-[#1A2729] font-bold text-xs flex items-center gap-1.5 hover:bg-[#E2C488] transition cursor-pointer"
            >
              Next: Flat vs. Hills <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 1: TERRAIN */}
      {step === 1 && (
        <div className="space-y-3.5">
          <div>
            <h3 className="font-serif-editorial text-xl sm:text-2xl font-semibold text-white leading-snug">
              For Aarav &amp; daily life: Flat walkability or Hillside views?
            </h3>
            <p className="text-xs text-[#A9B8BA] mt-1">
              In San Carlos, Belmont &amp; Burlingame, terrain swings pricing 12%–22%.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {TERRAIN_OPTIONS.map((opt) => {
              const active = state.terrain === opt.label;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => {
                    onChange({ terrain: opt.label });
                    onTerrainFilter(opt.filter);
                  }}
                  className={`px-3 py-2.5 rounded-md text-xs font-semibold text-left transition cursor-pointer ${
                    active
                      ? 'bg-[#D4B272] text-[#1A2729]'
                      : 'bg-[#223336] text-[#D9E2E3] border border-[#364B4F] hover:border-[#D4B272]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          {terrainReply && (
            <div className="bg-[#223538] border-l-2 border-[#58B09C] px-3 py-2.5 rounded-r text-xs text-[#DCE5E6] flex items-start gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#58B09C] shrink-0 mt-0.5" />
              <span>{terrainReply}</span>
            </div>
          )}
          <div className="pt-1 flex justify-between">
            <button
              type="button"
              onClick={() => setStep(0)}
              className="px-3 py-2 rounded-md text-xs text-[#B5C3C5] hover:text-white flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>
            <button
              type="button"
              onClick={() => setStep(2)}
              className="px-4 py-2 rounded-md bg-[#D4B272] text-[#1A2729] font-bold text-xs flex items-center gap-1.5 hover:bg-[#E2C488] transition cursor-pointer"
            >
              Next: Timing &amp; Move Path <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: TIMELINE & BUY VS SELL */}
      {step === 2 && (
        <div className="space-y-3.5">
          <div>
            <h3 className="font-serif-editorial text-xl sm:text-2xl font-semibold text-white leading-snug">
              Rough timeline — and Buy First or Sell First?
            </h3>
            <p className="text-xs text-[#A9B8BA] mt-1">
              Zero commitment — this just calibrates your roadmap &amp; monthly alerts.
            </p>
          </div>

          <div>
            <div className="text-[10.5px] uppercase tracking-wider text-[#9FB0B2] font-semibold mb-1.5">
              Overall Window
            </div>
            <div className="flex flex-wrap gap-1.5">
              {TIMELINE_OPTIONS.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => {
                    onChange({ timeline: opt.label });
                    onHorizonSwitch(opt.horizon);
                  }}
                  className={`px-3 py-1.5 rounded text-xs font-semibold transition cursor-pointer ${
                    state.timeline === opt.label
                      ? 'bg-[#D4B272] text-[#1A2729]'
                      : 'bg-[#223336] text-[#D9E2E3] border border-[#364B4F] hover:border-[#D4B272]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[10.5px] uppercase tracking-wider text-[#9FB0B2] font-semibold mb-1.5">
              Transition Comfort
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PATH_OPTIONS.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => {
                    onChange({ transition: opt.label });
                    onPathSwitch(opt.path);
                  }}
                  className={`px-3 py-1.5 rounded text-xs font-semibold transition cursor-pointer ${
                    state.transition === opt.label
                      ? 'bg-[#58B09C] text-[#1A2729]'
                      : 'bg-[#223336] text-[#D9E2E3] border border-[#364B4F] hover:border-[#58B09C]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-1 flex justify-between">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-3 py-2 rounded-md text-xs text-[#B5C3C5] hover:text-white flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="px-4 py-2 rounded-md bg-[#D4B272] text-[#1A2729] font-bold text-xs flex items-center gap-1.5 hover:bg-[#E2C488] transition cursor-pointer"
            >
              Final Step: Ask Sean <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: QUESTION + SEND */}
      {step === 3 && (
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <h3 className="font-serif-editorial text-xl sm:text-2xl font-semibold text-white leading-snug">
              What&apos;s the #1 question on your mind right now?
            </h3>
            <p className="text-xs text-[#A9B8BA] mt-1">
              I&apos;ll personally analyze it and reply — plus keep your 15th Monthly Pulse updated.
            </p>
          </div>

          <textarea
            rows={3}
            value={state.topQuestion}
            onChange={(e) => onChange({ topQuestion: e.target.value })}
            placeholder="e.g. Can 728 Newport hit $2.50M in spring? Or what does a bridge loan cost for Burlingame?"
            className="w-full rounded-md bg-[#131E20] border border-[#3A4F53] px-3 py-2.5 text-xs sm:text-sm text-white placeholder-[#788C90] focus:outline-none focus:border-[#D4B272]"
          />

          <label className="flex items-start gap-2 text-[11.5px] text-[#C8D3D5] cursor-pointer">
            <input
              type="checkbox"
              checked={state.monthlyOptIn}
              onChange={(e) => onChange({ monthlyOptIn: e.target.checked })}
              className="mt-0.5 accent-[#D4B272]"
            />
            <span>
              Send me the <strong className="text-white">15th Monthly Valuation &amp; Comp Pulse</strong> for 728
              Newport Cir + San Carlos / Belmont / Burlingame.
            </span>
          </label>

          {errorMsg && <p className="text-[11px] text-[#F2B5A5]">{errorMsg}</p>}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="px-2.5 py-2 rounded text-xs text-[#B5C3C5] hover:text-white flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>
            <div className="flex items-center gap-2">
              <a
                href={mailtoHref}
                className="px-3 py-2 rounded-md bg-[#223336] border border-[#3E5357] text-[#DDE5E6] font-semibold text-xs flex items-center gap-1.5 hover:border-[#D4B272] transition"
              >
                <Mail className="w-3.5 h-3.5 text-[#D4B272]" /> Email App
              </a>
              <button
                type="submit"
                disabled={submitting}
                className="px-4 py-2 rounded-md bg-[#D4B272] text-[#1A2729] font-bold text-xs flex items-center gap-1.5 hover:bg-[#E2C488] transition cursor-pointer disabled:opacity-60"
              >
                <Send className="w-3.5 h-3.5" />
                {submitting ? 'Sending...' : 'Send to Sean'}
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
