import { useState } from 'react';
import { Calendar, Compass, CheckCircle2 } from 'lucide-react';

export type HorizonKey = 'spring-2027' | 'fall-2027' | 'horizon-2028';

interface Phase {
  phase: string;
  window: string;
  title: string;
  summary: string;
  actions: string[];
}

const ROADMAPS: Record<HorizonKey, { label: string; subtitle: string; phases: Phase[] }> = {
  'spring-2027': {
    label: 'Spring 2027 Target (3–6 Months)',
    subtitle: 'Best if you want to capture peak spring buyer demand for 728 Newport Cir and settle before Fall 2027.',
    phases: [
      {
        phase: 'Phase 01',
        window: 'Dec 2026 – Jan 2027',
        title: 'Calibrate Budget, Flat vs. Hills & Financing Power',
        summary: 'Zero pressure recon while winter inventory is quiet.',
        actions: [
          'Compare Buy-First bridge/HELOC approval vs. Sell-First cash structure with 2 Peninsula jumbo lenders.',
          'Tour 3–4 contrast homes (1 San Carlos Flat, 1 San Carlos Hill, 1 Belmont Carlmont, 1 Burlingame Flat) so you feel the real $3.3M–$4.0M difference.',
          'Confirm true budget ceiling & whether Aarav’s daily routine favors flat walkability.',
        ],
      },
      {
        phase: 'Phase 02',
        window: 'Feb – Mar 2027',
        title: 'Prep 728 Newport Cir + Quiet Off-Market Hunting',
        summary: 'Get your home photo-ready so you can launch on a 10-day trigger.',
        actions: [
          'Complete pre-inspections, disclosures, and light cosmetic touch-ups on 728 Newport Cir (so it presents above $2.40M comps).',
          'Activate GAEA’s 40+ agent Peninsula off-market pipeline in White Oaks, Carlmont & Easton Addition.',
          'Lock interim housing plan if choosing Sell-First (target 45–59 day Rent-Back or shortlist 3-month Peninsula furnished rentals).',
        ],
      },
      {
        phase: 'Phase 03',
        window: 'Apr – May 2027',
        title: 'Peak Spring Execution Window',
        summary: 'Maximum Peninsula inventory + strongest Redwood Shores buyer turnout.',
        actions: [
          'If Buy-First: Write non-contingent offer on target home, close, move once, then launch staged 728 Newport Cir into peak spring demand.',
          'If Sell-First: Launch 728 Newport Cir in early April targeting $2.48M–$2.50M+ with Rent-Back, then shop peak May inventory with verified cash.',
        ],
      },
      {
        phase: 'Phase 04',
        window: 'Jun – Jul 2027',
        title: 'Close, Move & Settle Before School Year',
        summary: 'Smooth summer transition for Luv, Navita & Aarav.',
        actions: [
          'Coordinate escrow timelines, move logistics, and Santa Clara/San Mateo property tax reassessment review.',
          'Move in with the full summer ahead to unpack and enjoy the new neighborhood.',
        ],
      },
    ],
  },
  'fall-2027': {
    label: 'Fall 2027 Target (6–10 Months)',
    subtitle: 'Ideal if you want 6 months of monthly market observation first, then buy during quieter Autumn leverage.',
    phases: [
      {
        phase: 'Phase 01',
        window: 'Jan – Mar 2027',
        title: 'Monthly Pulse & Selective Weekend Tours',
        summary: 'Watch spring comps close without rushing.',
        actions: [
          'Receive monthly 728 Newport Cir valuation updates on the 15th of each month.',
          'Walk 1–2 open houses a month in San Carlos, Belmont & Burlingame to dial in exact street preferences.',
        ],
      },
      {
        phase: 'Phase 02',
        window: 'Apr – Jun 2027',
        title: 'Lock Strategy & Financial Pre-Approval',
        summary: 'Observe whether spring prices push above or stay flat.',
        actions: [
          'Finalize Buy-First vs. Sell-First choice and stress-test mortgage rates & equity liquidity.',
          'Walk 728 Newport Cir with GAEA’s staging & prep team for a crisp pre-list scope.',
        ],
      },
      {
        phase: 'Phase 03',
        window: 'Jul – Sep 2027',
        title: 'Summer Prep & Early-Fall Launch',
        summary: 'Capture back-to-school buyer wave in Redwood Shores.',
        actions: [
          'Launch 728 Newport Cir cleanly or secure a pre-fall target home before competition ramps up.',
          'Use autumn buyer leverage in San Carlos & Burlingame (when DOM lengthens and sellers negotiate).',
        ],
      },
      {
        phase: 'Phase 04',
        window: 'Oct – Nov 2027',
        title: 'Close & Settle Before the Holidays',
        summary: 'Complete the upgrade before year-end.',
        actions: [
          'Finalize close and coordinate seamless transition with zero school-year rush.',
        ],
      },
    ],
  },
  'horizon-2028': {
    label: '2028+ Strategic Watch (12–18 Months)',
    subtitle: 'Best if you are happy in 728 Newport Cir for another year and want to accumulate equity & wait for an A+ home.',
    phases: [
      {
        phase: 'Phase 01',
        window: 'Q1 – Q2 2027',
        title: 'Zero-Pressure Monthly Tracking',
        summary: 'Build crystal-clear market intuition from home.',
        actions: [
          'Monthly valuation refresh on 728 Newport Cir + curated Peninsula comp digest.',
          'Track mortgage rate shifts and Beacon Shores neighborhood highs.',
        ],
      },
      {
        phase: 'Phase 02',
        window: 'Q3 – Q4 2027',
        title: 'Opportunistic Off-Market Alerts Only',
        summary: 'Only move early if a rare "unicorn" flat 4bd appears.',
        actions: [
          'Keep pre-approval lightly refreshed so you can pounce if a rare off-market White Oaks or Easton Addition home appears.',
          'Review RSU/bonus vesting schedule and optimal down-payment mix.',
        ],
      },
      {
        phase: 'Phase 03',
        window: 'Q1 2028',
        title: 'Pre-Spring Staging & Launch Plan',
        summary: 'Prepare 728 Newport Cir for maximum 2028 spring value.',
        actions: [
          'Execute targeted touch-ups, GAEA staging, and full bilingual/Peninsula marketing.',
        ],
      },
      {
        phase: 'Phase 04',
        window: 'Spring – Summer 2028',
        title: 'Full Execution & Move-Up',
        summary: 'Move seamlessly on your exact schedule.',
        actions: [
          'Close both sides cleanly with your preferred Buy-First or Sell-First structure.',
        ],
      },
    ],
  },
};

interface RoadmapProps {
  horizon: HorizonKey;
  setHorizon: (h: HorizonKey) => void;
}

export default function RoadmapTimeline({ horizon, setHorizon }: RoadmapProps) {
  const current = ROADMAPS[horizon];

  return (
    <section id="roadmap" className="py-16 md:py-24 bg-[#F9F7F2] border-t border-[#E6DFD2]">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="max-w-3xl mb-8">
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#B89352] mb-2">
            PERSONALIZED MOVE-UP ROADMAP · WHEN TO WATCH, PREP &amp; ENTER
          </p>
          <h2 className="font-serif-editorial text-3xl md:text-4xl font-semibold text-[#1A2729] leading-tight">
            Your Step-by-Step <span className="italic text-[#B89352]">Peninsula Action Plan</span>
          </h2>
          <p className="text-sm md:text-base text-[#5B6668] mt-2">
            Switch between timelines below to see exactly when we should observe, tour, prep 728 Newport Cir, and step
            into the market — tailored to your family&apos;s pace.
          </p>
        </div>

        {/* Horizon Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {(Object.keys(ROADMAPS) as HorizonKey[]).map((key) => (
            <button
              key={key}
              onClick={() => setHorizon(key)}
              className={`px-4 py-2.5 rounded-md text-xs md:text-sm font-semibold flex items-center gap-2 transition cursor-pointer ${
                horizon === key
                  ? 'bg-[#1A2729] text-white shadow-sm'
                  : 'bg-white text-[#4C585A] border border-[#E5DEC9] hover:border-[#B89352]'
              }`}
            >
              <Calendar className="w-4 h-4 text-[#D4B272]" />
              {ROADMAPS[key].label}
            </button>
          ))}
        </div>

        <div className="bg-[#EEF4F2] border-l-3 border-[#2D6359] px-4 py-3 rounded-r-md mb-8 text-xs md:text-sm text-[#1E453D] flex items-center gap-2.5">
          <Compass className="w-4 h-4 shrink-0 text-[#2D6359]" />
          <span>{current.subtitle}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {current.phases.map((p, idx) => (
            <div
              key={p.phase}
              className="bg-white border border-[#E5DEC9] rounded-lg p-5 flex flex-col justify-between relative"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#B89352]">
                    {p.phase}
                  </span>
                  <span className="text-[11px] font-semibold bg-[#F3EFE6] text-[#1A2729] px-2.5 py-0.5 rounded">
                    {p.window}
                  </span>
                </div>
                <h3 className="font-serif-editorial text-xl font-bold text-[#1A2729] leading-snug mb-1.5">
                  {p.title}
                </h3>
                <p className="text-xs text-[#6A7476] mb-4">{p.summary}</p>
                <ul className="space-y-2.5">
                  {p.actions.map((act) => (
                    <li key={act} className="flex items-start gap-2 text-xs text-[#344042] leading-relaxed">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2D6359] shrink-0 mt-0.5" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 pt-3 border-t border-[#F0EBE1] flex items-center justify-between text-[11px] text-[#8A9294]">
                <span>Step {idx + 1} of 4</span>
                <span className="text-[#B89352] font-semibold">GAEA Guided</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
