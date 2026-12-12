import { useState } from 'react';
import { ArrowDown, Home, PhoneCall, MapPin, Calendar, Sparkles } from 'lucide-react';
import { SUBJECT_PROPERTY } from './data/peninsulaData';
import { MONTHLY_PULSE_META } from './data/monthlyPulse';
import MoveUpSpreadSimulator from './components/MoveUpSpreadSimulator';
import PeninsulaMap from './components/PeninsulaMap';
import BuyVsSellSimulator from './components/BuyVsSellSimulator';
import MonthlyPulseSection from './components/MonthlyPulseSection';
import RoadmapTimeline from './components/RoadmapTimeline';
import PreferenceCheckIn from './components/PreferenceCheckIn';

export default function App() {
  const [sellPrice, setSellPrice] = useState<number>(2_450_000);
  const [targetBudget, setTargetBudget] = useState<number>(3_500_000);
  const [monthlyStatus, setMonthlyStatus] = useState<string>('Just Watching & Learning');

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Luxury Navigation */}
      <header className="sticky top-0 z-50 bg-[#1A2729]/95 backdrop-blur-md border-b border-[#2D3E41] text-white">
        <div className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <img src="/img/gaea-mark-light.png" alt="GAEA" className="h-8 w-auto" />
            <div className="leading-tight">
              <div className="font-serif-editorial text-lg font-semibold tracking-wide text-white">
                728 Newport Cir
              </div>
              <div className="text-[10px] tracking-[0.18em] uppercase text-[#D4B272]">
                Luv, Navita &amp; Aarav · Move-Up Plan
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-[#C8D3D5]">
            <a href="#call-recap" className="hover:text-[#D4B272] transition">
              Call Recap
            </a>
            <a href="#timing-simulator" className="hover:text-[#D4B272] transition">
              Timing Math
            </a>
            <a href="#map-explorer" className="hover:text-[#D4B272] transition">
              Interactive Map
            </a>
            <a href="#buy-vs-sell" className="hover:text-[#D4B272] transition">
              Buy vs. Sell
            </a>
            <a href="#monthly-pulse" className="hover:text-[#D4B272] transition">
              Monthly Pulse
            </a>
            <a href="#roadmap" className="hover:text-[#D4B272] transition">
              Roadmap
            </a>
            <a
              href="#check-in"
              className="px-3.5 py-1.5 rounded bg-[#D4B272] text-[#1A2729] font-bold hover:bg-[#E2C488] transition"
            >
              30s Check-In
            </a>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <section id="top" className="relative bg-[#1A2729] text-white overflow-hidden">
        {/* Subtle Architectural Grid & Gold Ambient Glow */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />
        <div
          className="absolute -top-24 right-0 w-[520px] h-[520px] rounded-full pointer-events-none opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #B89352 0%, transparent 70%)' }}
        />

        <div className="relative max-w-6xl mx-auto px-5 md:px-8 pt-14 pb-16 md:pt-20 md:pb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#223336] border border-[#B89352]/40 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#D4B272] mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            GAEA PRIVATE ADVISORY · EDITION #{MONTHLY_PULSE_META.editionNumber} ({MONTHLY_PULSE_META.currentMonth})
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs tracking-[0.22em] uppercase text-[#A5B4B6] mb-3">
                PREPARED EXCLUSIVELY FOR {SUBJECT_PROPERTY.owners.toUpperCase()}
              </p>
              <h1 className="font-serif-editorial text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.08] tracking-tight text-white">
                When Is the Right Time to Move Up From{' '}
                <span className="italic text-[#D4B272]">728 Newport Cir?</span>
              </h1>
              <p className="text-base md:text-lg text-[#C6D2D4] mt-5 leading-relaxed max-w-2xl">
                An interactive Peninsula decision hub comparing your Beacon Shores home against 2026 real sales in{' '}
                <strong className="text-white">San Carlos, Belmont (Carlmont High) &amp; Burlingame</strong> — built to
                update monthly as we map out the cleanest path for your family.
              </p>

              <div className="flex flex-wrap items-center gap-3 mt-8">
                <a
                  href="#timing-simulator"
                  className="px-5 py-3 rounded-md bg-[#D4B272] text-[#1A2729] font-bold text-sm flex items-center gap-2 hover:bg-[#E2C488] transition"
                >
                  Explore Interactive Model <ArrowDown className="w-4 h-4" />
                </a>
                <a
                  href="#map-explorer"
                  className="px-5 py-3 rounded-md bg-[#223336] border border-[#3A4F53] text-white font-semibold text-sm flex items-center gap-2 hover:border-[#D4B272] transition"
                >
                  <MapPin className="w-4 h-4 text-[#D4B272]" /> Open Peninsula Map
                </a>
              </div>
            </div>

            {/* Subject Property Snapshot Card */}
            <div className="lg:col-span-5 bg-[#213134]/95 border border-[#34494D] rounded-xl p-6">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#324649]">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D4B272]">
                  <Home className="w-4 h-4" /> Current Home Profile
                </div>
                <span className="text-[11px] text-[#9FB0B2]">Redwood Shores 94065</span>
              </div>

              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#9AA9AB]">Address</span>
                  <span className="font-semibold text-white">728 Newport Cir (Beacon Shores)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9AA9AB]">Family</span>
                  <span className="font-semibold text-white">Luv, Navita &amp; Aarav</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9AA9AB]">Specs</span>
                  <span className="font-semibold text-white">3 Bd / 2.5 Ba · 1,510 sf · 4,700 sf Lot</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9AA9AB]">Purchased</span>
                  <span className="font-semibold text-white">$2,250,000 (Apr 2023) · HOA $245/mo</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9AA9AB]">Dec 2026 Market Range</span>
                  <span className="font-semibold text-[#D4B272]">$2.35M – $2.48M (Goal $2.50M+)</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#324649]">
                  <span className="text-[#9AA9AB]">Target Upgrade</span>
                  <span className="font-semibold text-[#58B09C]">4+ Bd · 1,800+ sf · ~$3.5M Baseline</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: CALL RECAP & PERSONAL INTRO */}
      <section id="call-recap" className="py-14 md:py-20 bg-[#F9F7F2]">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-[#B89352] mb-2">
                <PhoneCall className="w-3.5 h-3.5" /> RECAP OF OUR CONVERSATION · A NOTE FROM SEAN
              </div>
              <h2 className="font-serif-editorial text-3xl md:text-4xl font-semibold text-[#1A2729] leading-tight">
                Honest Context on Newport Cir — and Why{' '}
                <span className="italic text-[#B89352]">Confidence Still Wins</span>
              </h2>
              <div className="w-10 h-0.5 bg-[#B89352] my-4" />

              <div className="space-y-4 text-sm md:text-[15px] text-[#334042] leading-relaxed">
                <p>
                  Luv &amp; Navita — really enjoyed catching up on the phone yesterday. You asked the exact right core
                  question: <strong>&ldquo;What is a good time for us to make the move?&rdquo;</strong>
                </p>
                <p>
                  We talked through your neighbor at <strong>742 Newport Cir</strong> (which our team listed at $2.94M
                  and closed at <strong>$2.80M</strong> — a larger 1,890 sf 4-bedroom waterfront floor plan with a
                  private dock), alongside the two nearby 1,510 sf homes similar to yours that sold in the{' '}
                  <strong>$2.30M–$2.40M</strong> band. I completely hear you: $2.30M–$2.40M doesn&apos;t feel exciting
                  when you&apos;ve taken wonderful care of 728 Newport Cir and would love to see closer to{' '}
                  <strong>$2.50M</strong>.
                </p>
                <p>
                  Here is my candid read: right now is a <strong>balanced Peninsula market</strong>, not a runaway
                  seller&apos;s frenzy. Because your home shows beautifully, I have strong confidence we can position it
                  at the top of Beacon Shores comps. Even more importantly, as a <strong>move-up family</strong> trading
                  into a larger 4-bedroom home in San Carlos, Belmont (Carlmont High), or Burlingame, a calmer market
                  often gives you <strong>$150K–$300K of leverage on the buy side</strong> — which far outweighs an
                  extra $50K–$100K on the sale side.
                </p>
                <p>
                  My role going forward is simple: keep answering and stress-testing your questions every step of the
                  way, refresh your numbers monthly, and build a clear roadmap so whenever you, Navita &amp; Aarav are
                  ready, you move with total clarity.
                </p>
              </div>
            </div>

            {/* Neighbor & Street Benchmark Visual Cards */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white border border-[#E5DEC9] rounded-lg p-5">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#B89352] mb-3">
                  NEWPORT CIRCLE BENCHMARKS DISCUSSED ON OUR CALL
                </p>
                <div className="space-y-3">
                  <div className="p-3.5 rounded-md bg-[#EEF4F2] border border-[#CFE2DC]">
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-sm text-[#1A2729]">742 Newport Cir (Neighbor)</span>
                      <span className="font-serif-editorial text-xl font-bold text-[#2D6359]">$2.80M</span>
                    </div>
                    <p className="text-xs text-[#3C5852] mt-1">
                      Listed $2.94M → Sold $2.80M ($1,481/sf) · 4bd/3ba · <strong>1,890 sf</strong> (+380 sf larger
                      model, private dock).
                    </p>
                  </div>

                  <div className="p-3.5 rounded-md bg-[#F9F7F2] border border-[#E5DEC9]">
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-sm text-[#1A2729]">860 Newport Cir (Same Size)</span>
                      <span className="font-serif-editorial text-xl font-bold text-[#1A2729]">$2.40M</span>
                    </div>
                    <p className="text-xs text-[#5B6668] mt-1">
                      Sold Sep 2026 ($1,589/sf) · 3bd/2.5ba · 1,510 sf. Current top comp for the 1,510 sf plan.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-md bg-[#FAF5EA] border border-[#D4B272]/60">
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-sm text-[#1A2729]">728 Newport Cir (Your Target)</span>
                      <span className="font-serif-editorial text-xl font-bold text-[#9A7638]">$2.45M–$2.50M+</span>
                    </div>
                    <p className="text-xs text-[#5D5038] mt-1">
                      Achievable with GAEA in-house staging, editorial media &amp; spring peak liquidity — or pair a
                      clean $2.40M–$2.48M sale with bigger buy-side savings.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#1A2729] text-white rounded-lg p-5 flex items-start gap-3">
                <Calendar className="w-5 h-5 text-[#D4B272] shrink-0 mt-0.5" />
                <div className="text-xs text-[#C7D2D4] leading-relaxed">
                  <strong className="text-white block mb-0.5">How to Use This Interactive Hub</strong>
                  1) Adjust your budget &amp; sell price below · 2) Click real Peninsula comps on the map · 3) Compare
                  Buy First vs. Sell First · 4) Send your 30-second check-in at the bottom so I can tailor Edition #02.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INTERACTIVE TIMING & SPREAD SIMULATOR */}
      <MoveUpSpreadSimulator
        sellPrice={sellPrice}
        setSellPrice={setSellPrice}
        targetBudget={targetBudget}
        setTargetBudget={setTargetBudget}
      />

      {/* SECTION 3: INTERACTIVE PENINSULA MAP & FLAT VS HILLS */}
      <PeninsulaMap targetBudget={targetBudget} />

      {/* SECTION 4: BUY FIRST VS SELL FIRST + INTERIM HOUSING */}
      <BuyVsSellSimulator sellPrice={sellPrice} targetBudget={targetBudget} />

      {/* SECTION 5: MONTHLY EQUITY TRACKER & CADENCE */}
      <MonthlyPulseSection monthlyStatus={monthlyStatus} onSelectMonthlyStatus={setMonthlyStatus} />

      {/* SECTION 6: INTERACTIVE ROADMAP */}
      <RoadmapTimeline />

      {/* SECTION 7: 30-SECOND PREFERENCE CHECK-IN + FOOTER */}
      <PreferenceCheckIn monthlyStatus={monthlyStatus} targetBudget={targetBudget} />
    </div>
  );
}
