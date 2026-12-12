import { FormEvent, useState } from 'react';
import { Send, CheckCircle2, Mail, Sparkles } from 'lucide-react';

interface Props {
  monthlyStatus: string;
  targetBudget: number;
}

export default function PreferenceCheckIn({ monthlyStatus, targetBudget }: Props) {
  const [budgetBand, setBudgetBand] = useState<string>('$3.2M – $3.6M (Carlmont Sweet Spot)');
  const [terrain, setTerrain] = useState<string>('Prefer Flat, Open to Gentle Hills');
  const [transition, setTransition] = useState<string>('Want Sean’s Recommendation');
  const [timeline, setTimeline] = useState<string>('Spring – Summer 2027');
  const [topQuestion, setTopQuestion] = useState<string>('');
  const [monthlyOptIn, setMonthlyOptIn] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const summaryText = [
    `Client: Luv Gupta & Navita (728 Newport Cir, Redwood City 94065)`,
    `Current Slider Budget Tested: $${(targetBudget / 1e6).toFixed(2)}M`,
    `Monthly Pulse Status: ${monthlyStatus || 'Not selected'}`,
    `Budget Comfort Band: ${budgetBand}`,
    `Terrain Preference: ${terrain}`,
    `Buy-First vs. Sell-First: ${transition}`,
    `Overall Timeline / Motivation: ${timeline}`,
    `Monthly 15th Equity & Comp Update Opt-In: ${monthlyOptIn ? 'Yes' : 'No'}`,
    `#1 Question / Note: ${topQuestion || '(None entered yet)'}`,
  ].join('\n');

  const mailtoHref = `mailto:ongoing@gmail.com?subject=${encodeURIComponent(
    '728 Newport Cir — Luv & Navita Move-Up Preferences'
  )}&body=${encodeURIComponent(summaryText)}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    try {
      const res = await fetch('https://formsubmit.co/ajax/ongoing@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: '728 Newport Cir — Luv & Navita Interactive Check-In',
          _template: 'table',
          Client: 'Luv, Navita & Aarav (728 Newport Cir)',
          Monthly_Status: monthlyStatus || 'Initial Check-In',
          Slider_Budget_Tested: `$${(targetBudget / 1e6).toFixed(2)}M`,
          Budget_Comfort_Band: budgetBand,
          Terrain_Preference: terrain,
          Transition_Preference: transition,
          Timeline_Motivation: timeline,
          Monthly_Pulse_OptIn: monthlyOptIn ? 'Yes — Send 15th Monthly Update' : 'No',
          Top_Question: topQuestion || 'None entered',
        }),
      });
      if (!res.ok) throw new Error('Form endpoint unavailable');
      setSubmitted(true);
    } catch {
      setErrorMsg('Direct send hit a browser blocker — click "Open in Email App" below to send instantaneously.');
    } finally {
      setSubmitting(false);
    }
  };

  const ChipGroup = ({
    label,
    options,
    value,
    onChange,
  }: {
    label: string;
    options: string[];
    value: string;
    onChange: (v: string) => void;
  }) => (
    <div>
      <label className="block text-xs font-bold uppercase tracking-wider text-[#D4B272] mb-2.5">{label}</label>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            type="button"
            key={opt}
            onClick={() => onChange(opt)}
            className={`px-3.5 py-2 rounded-md text-xs font-semibold transition cursor-pointer ${
              value === opt
                ? 'bg-[#D4B272] text-[#1A2729] shadow-xs'
                : 'bg-[#1A2729] text-[#C8D3D5] border border-[#34484C] hover:border-[#D4B272]'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <section id="check-in" className="py-16 md:py-24 bg-[#1A2729] text-white border-t border-[#2D3F42]">
      <div className="max-w-4xl mx-auto px-5 md:px-8">
        <div className="text-center mb-10">
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#D4B272] mb-2">
            30-SECOND FAMILY CHECK-IN · HELP ME REFINE YOUR PLAN
          </p>
          <h2 className="font-serif-editorial text-3xl md:text-4xl font-semibold text-white">
            Tell Me What Matters Most to <span className="italic text-[#D4B272]">Luv, Navita &amp; Aarav</span>
          </h2>
          <p className="text-sm md:text-base text-[#B6C3C5] mt-2 max-w-2xl mx-auto">
            My job is to keep answering and stress-testing your questions as your thinking evolves. Tap your current
            preferences below and I&apos;ll send back a custom next-step analysis tailored to your exact numbers.
          </p>
        </div>

        {submitted ? (
          <div className="bg-[#213134] border border-[#58B09C] rounded-xl p-8 text-center">
            <CheckCircle2 className="w-12 h-12 text-[#58B09C] mx-auto mb-3" />
            <h3 className="font-serif-editorial text-2xl font-bold text-white mb-2">
              Received — Thank You, Luv &amp; Navita!
            </h3>
            <p className="text-sm text-[#C8D3D5] max-w-lg mx-auto mb-5">
              Sean has your updated budget, terrain, and timing preferences. I&apos;ll follow up directly with custom
              comps and calibrate your January 15th Monthly Pulse accordingly.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="px-4 py-2 rounded bg-[#1A2729] border border-[#3C5155] text-xs font-semibold text-[#D4B272] hover:border-[#D4B272] cursor-pointer"
            >
              Adjust My Answers
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-[#213134] border border-[#324649] rounded-xl p-6 md:p-8 space-y-6"
          >
            <ChipGroup
              label="1. What Feels Like Your Realistic Budget Comfort Zone?"
              options={[
                'Under $3.2M',
                '$3.2M – $3.6M (Carlmont Sweet Spot)',
                '$3.6M – $4.0M (Unlocks Burlingame Flats)',
                '$4.0M+ for the Right Turnkey Home',
                'Still Figuring Out — Let’s Model Together',
              ]}
              value={budgetBand}
              onChange={setBudgetBand}
            />

            <ChipGroup
              label="2. Flat Walkability vs. Hillside Space & Views?"
              options={[
                'Strongly Prefer Flat (Yard for Aarav)',
                'Prefer Flat, Open to Gentle Hills',
                'Open to Hills for More Space / Views',
                'Need to Tour Both to Decide',
              ]}
              value={terrain}
              onChange={setTerrain}
            />

            <ChipGroup
              label="3. How Do You Feel About Buy First vs. Sell First?"
              options={[
                'Buy First (Prefer One Single Move)',
                'Sell First + 60-Day Rent-Back',
                'Sell First + Short-Term Rental Is Fine',
                'Want Sean’s Recommendation',
              ]}
              value={transition}
              onChange={setTransition}
            />

            <ChipGroup
              label="4. What Is Your Overall Timeline & Motivation?"
              options={[
                'Spring 2027 (Active Move)',
                'Spring – Summer 2027',
                'Fall 2027 (Flexible)',
                '2028+ (Waiting for Ideal Home / Rates)',
              ]}
              value={timeline}
              onChange={setTimeline}
            />

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#D4B272] mb-2">
                5. What Is the #1 Question on Your Mind Right Now?
              </label>
              <textarea
                rows={3}
                value={topQuestion}
                onChange={(e) => setTopQuestion(e.target.value)}
                placeholder="e.g., How realistic is $2.50M for 728 Newport this spring? Or what does a bridge loan actually look like?"
                className="w-full rounded-md bg-[#1A2729] border border-[#364B4F] px-3.5 py-2.5 text-sm text-white placeholder-[#7A8E91] focus:outline-none focus:border-[#D4B272]"
              />
            </div>

            <label className="flex items-start gap-2.5 text-xs text-[#C8D3D5] cursor-pointer">
              <input
                type="checkbox"
                checked={monthlyOptIn}
                onChange={(e) => setMonthlyOptIn(e.target.checked)}
                className="mt-0.5 accent-[#D4B272]"
              />
              <span>
                <strong className="text-white">Yes, keep our Monthly Pulse active:</strong> Refresh 728 Newport Cir’s
                valuation + send 3–5 curated San Carlos / Belmont / Burlingame comps on the 15th of every month.
              </span>
            </label>

            {errorMsg && <p className="text-xs text-[#F2B5A5]">{errorMsg}</p>}

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-6 py-3 rounded-md bg-[#D4B272] text-[#1A2729] font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#E0C185] transition cursor-pointer disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                {submitting ? 'Sending to Sean...' : 'Send Preferences to Sean'}
              </button>

              <a
                href={mailtoHref}
                className="w-full sm:w-auto px-5 py-3 rounded-md bg-[#1A2729] border border-[#3E5357] text-[#DDE5E6] font-semibold text-sm flex items-center justify-center gap-2 hover:border-[#D4B272] transition"
              >
                <Mail className="w-4 h-4 text-[#D4B272]" />
                Or Open Directly in Email App
              </a>
            </div>
          </form>
        )}

        {/* Sean Contact Footer Card */}
        <div className="mt-12 pt-8 border-t border-[#2E4043] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full border-2 border-[#B89352] bg-[#223336] flex items-center justify-center font-serif-editorial text-xl font-bold text-[#D4B272]">
              SC
            </div>
            <div>
              <div className="font-serif-editorial text-xl font-semibold text-white">Sean Chen</div>
              <div className="text-[11px] tracking-[0.16em] uppercase text-[#D4B272]">
                Founder &amp; Broker · GAEA Realty · CA DRE# 02022634
              </div>
              <div className="text-xs text-[#A9B8BA] mt-0.5">650-668-8888 · ongoing@gmail.com · gaearealty.com</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <img src="/img/gaea-logo-light.png" alt="GAEA Realty" className="h-14 w-auto opacity-90" />
            <div className="text-[11px] text-[#8A9B9D] leading-relaxed">
              <div className="flex items-center gap-1 text-[#C7D2D4] font-semibold">
                <Sparkles className="w-3 h-3 text-[#D4B272]" /> Private Client Advisory
              </div>
              Gaea Realty &amp; Co., Inc. · CA DRE# 02382690
              <br />
              4546 El Camino Real B10, Ste 178, Los Altos, CA 94022
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
