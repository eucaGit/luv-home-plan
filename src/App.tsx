import { useState } from 'react';
import { Camera, MapPin, MessageSquare, PhoneCall, Sparkles } from 'lucide-react';
import { SUBJECT_PROPERTY, TerrainType } from './data/peninsulaData';
import { MONTHLY_PULSE_META } from './data/monthlyPulse';
import HeroConversationCard, { CheckInState } from './components/HeroConversationCard';
import FloatingAdvisorDrawer from './components/FloatingAdvisorDrawer';
import HomeGalleryShowcase from './components/HomeGalleryShowcase';
import MoveUpSpreadSimulator from './components/MoveUpSpreadSimulator';
import PeninsulaMap from './components/PeninsulaMap';
import BuyVsSellSimulator from './components/BuyVsSellSimulator';
import MonthlyPulseSection from './components/MonthlyPulseSection';
import RoadmapTimeline, { HorizonKey } from './components/RoadmapTimeline';

export default function App() {
  const [sellPrice, setSellPrice] = useState<number>(2_450_000);
  const [targetBudget, setTargetBudget] = useState<number>(3_500_000);
  const [terrainFilter, setTerrainFilter] = useState<'all' | TerrainType>('all');
  const [activePath, setActivePath] = useState<'buy-first' | 'sell-first'>('buy-first');
  const [horizon, setHorizon] = useState<HorizonKey>('spring-2027');
  const [monthlyStatus, setMonthlyStatus] = useState<string>('Just Watching & Learning');

  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [checkIn, setCheckIn] = useState<CheckInState>({
    budgetBand: '$3.2M – $3.6M',
    terrain: 'Flat, Open to Gentle Hills',
    transition: 'Want Sean’s Rec',
    timeline: 'Spring 2027 (3–6m)',
    topQuestion: '',
    monthlyOptIn: true,
  });

  const patchCheckIn = (patch: Partial<CheckInState>) =>
    setCheckIn((prev) => ({ ...prev, ...patch }));

  const openAskSean = (prefill: string) => {
    patchCheckIn({ topQuestion: prefill });
    setSubmitted(false);
    setDrawerOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F7F2]">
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
                Luv, Navita &amp; Aarav · Move-Up Hub
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-5 text-xs font-medium text-[#C8D3D5]">
            <a href="#home-showcase" className="hover:text-[#D4B272] transition">
              728 Gallery
            </a>
            <a href="#timing-simulator" className="hover:text-[#D4B272] transition">
              Timing Math
            </a>
            <a href="#map-explorer" className="hover:text-[#D4B272] transition">
              Map &amp; Comps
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
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="px-3.5 py-1.5 rounded bg-[#D4B272] text-[#1A2729] font-bold hover:bg-[#E2C488] transition cursor-pointer flex items-center gap-1.5"
            >
              <MessageSquare className="w-3.5 h-3.5" /> Reply to Sean
            </button>
          </nav>
        </div>
      </header>

      {/* ABOVE-THE-FOLD HERO WITH LIVE INTERACTIVE 4-STEP CHECK-IN RIGHT AT THE TOP */}
      <section id="top" className="relative bg-[#1A2729] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={SUBJECT_PROPERTY.heroPhoto}
            alt="728 Newport Cir, Redwood City"
            className="w-full h-full object-cover object-center opacity-40 scale-[1.01]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#131E20]/96 via-[#1A2729]/84 to-[#1A2729]/68" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A2729] via-transparent to-[#131E20]/75" />
        </div>

        <div className="relative max-w-6xl mx-auto px-5 md:px-8 pt-10 pb-14 md:pt-14 md:pb-18">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A2729]/85 backdrop-blur-xs border border-[#B89352]/50 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#D4B272]">
              <Sparkles className="w-3.5 h-3.5" />
              GAEA PRIVATE ADVISORY · EDITION #{MONTHLY_PULSE_META.editionNumber} ({MONTHLY_PULSE_META.currentMonth})
            </div>
            <img src="/img/gaea-logo-light.png" alt="GAEA Realty" className="h-11 w-auto hidden sm:block opacity-95" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Personal Intro + Call Recap + Quick Visual Anchor */}
            <div className="lg:col-span-6 pt-1">
              <p className="text-xs tracking-[0.22em] uppercase text-[#D4B272] font-semibold mb-2.5">
                PREPARED FOR {SUBJECT_PROPERTY.owners.toUpperCase()} · 728 NEWPORT CIR
              </p>
              <h1 className="font-serif-editorial text-4xl sm:text-5xl font-semibold leading-[1.07] tracking-tight text-white">
                When Is the Right Time to{' '}
                <span className="italic text-[#D4B272]">Make the Move?</span>
              </h1>

              {/* Punchy Call Recap Box right above the fold */}
              <div className="mt-5 bg-[#1A2729]/80 backdrop-blur-xs border-l-3 border-[#D4B272] rounded-r-lg p-4 text-sm text-[#DDE5E6] space-y-2.5 leading-relaxed">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#D4B272]">
                  <PhoneCall className="w-3.5 h-3.5" /> Following Up On Yesterday&apos;s Call
                </div>
                <p>
                  We compared your neighbor at <strong className="text-white">742 Newport Cir</strong> (4bd/1,890 sf,
                  listed $2.94M → sold $2.80M) with nearby 1,510 sf comps ($2.30M–$2.40M) and your{' '}
                  <strong className="text-[#D4B272]">$2.50M goal</strong>. Your home shows beautifully, and in today&apos;s
                  balanced market, buy-side leverage in San Carlos, Belmont (Carlmont) &amp; Burlingame often works even
                  harder in your favor.
                </p>
                <p className="text-xs text-[#B6C5C7]">
                  <strong className="text-white">Start on the right →</strong> Tap 4 quick choices so I can tailor your
                  comps, flat vs. hills tour, and monthly 15th updates.
                </p>
              </div>

              {/* Compact 728 Newport Cir Photo Strip + Quick Jump Buttons */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="#home-showcase"
                  className="flex items-center gap-2.5 bg-[#213235]/90 border border-[#3A4F53] hover:border-[#D4B272] rounded-lg p-1.5 pr-3.5 transition"
                >
                  <img
                    src="/photos/rws-728_int_14.jpg"
                    alt="728 Newport Lagoon Deck"
                    className="w-12 h-9 rounded object-cover"
                  />
                  <div className="text-left leading-tight">
                    <div className="text-xs font-bold text-white flex items-center gap-1">
                      <Camera className="w-3 h-3 text-[#D4B272]" /> 728 Gallery
                    </div>
                    <div className="text-[10.5px] text-[#A8B8BA]">6 photos · Waterfront</div>
                  </div>
                </a>

                <a
                  href="#map-explorer"
                  className="flex items-center gap-2.5 bg-[#213235]/90 border border-[#3A4F53] hover:border-[#D4B272] rounded-lg p-1.5 pr-3.5 transition"
                >
                  <img
                    src="/photos/bur-1324cortez.jpg"
                    alt="Peninsula Comps"
                    className="w-12 h-9 rounded object-cover"
                  />
                  <div className="text-left leading-tight">
                    <div className="text-xs font-bold text-white flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#D4B272]" /> 22 Real Comps
                    </div>
                    <div className="text-[10.5px] text-[#A8B8BA]">Flats vs. Hills Map</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Right: THE INTERACTIVE 4-STEP CONVERSATION CARD — FRONT & CENTER ABOVE THE FOLD */}
            <div className="lg:col-span-6">
              <HeroConversationCard
                state={checkIn}
                onChange={patchCheckIn}
                onBudgetPreset={setTargetBudget}
                onTerrainFilter={setTerrainFilter}
                onPathSwitch={setActivePath}
                onHorizonSwitch={setHorizon}
                submitted={submitted}
                onSubmitted={setSubmitted}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: 728 NEWPORT CIR INTERIOR/EXTERIOR GALLERY + NEIGHBOR PHOTO COMPS */}
      <HomeGalleryShowcase />

      {/* SECTION 3: INTERACTIVE TIMING & SPREAD SIMULATOR */}
      <MoveUpSpreadSimulator
        sellPrice={sellPrice}
        setSellPrice={setSellPrice}
        targetBudget={targetBudget}
        setTargetBudget={setTargetBudget}
      />

      {/* SECTION 4: INTERACTIVE PENINSULA MAP + VISUAL FLAT VS HILLS SHOWCASE */}
      <PeninsulaMap
        targetBudget={targetBudget}
        terrainFilter={terrainFilter}
        setTerrainFilter={setTerrainFilter}
        onAskSean={openAskSean}
      />

      {/* SECTION 5: BUY FIRST VS SELL FIRST + INTERIM HOUSING */}
      <BuyVsSellSimulator
        sellPrice={sellPrice}
        targetBudget={targetBudget}
        activePath={activePath}
        setActivePath={setActivePath}
      />

      {/* SECTION 6: MONTHLY EQUITY TRACKER & CADENCE */}
      <MonthlyPulseSection
        monthlyStatus={monthlyStatus}
        onSelectMonthlyStatus={(status) => {
          setMonthlyStatus(status);
          openAskSean(`Monthly Pulse status: "${status}" — let's discuss next steps for 728 Newport Cir.`);
        }}
      />

      {/* SECTION 7: INTERACTIVE ROADMAP */}
      <RoadmapTimeline horizon={horizon} setHorizon={setHorizon} />

      {/* COMPACT LUXURY FOOTER & CONVERSATION CTA */}
      <footer className="bg-[#1A2729] text-white border-t border-[#2E4043] py-14 pb-24">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="bg-[#213134] border border-[#B89352]/40 rounded-xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
              <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#D4B272] mb-1">
                ONGOING ADVISORY FOR LUV, NAVITA &amp; AARAV
              </p>
              <h3 className="font-serif-editorial text-2xl md:text-3xl font-semibold text-white">
                Have a Question About Any Street, Budget, or Timing?
              </h3>
              <p className="text-xs sm:text-sm text-[#B8C7C9] mt-1 max-w-xl">
                My job is to keep stress-testing your questions every month — zero pressure, just clear Peninsula data.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="px-6 py-3.5 rounded-md bg-[#D4B272] text-[#1A2729] font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#E2C488] transition shrink-0 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" /> Reply to Sean (30s)
            </button>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-6 border-t border-[#2D3E41]">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border-2 border-[#B89352] bg-[#223336] flex items-center justify-center font-serif-editorial text-lg font-bold text-[#D4B272]">
                SC
              </div>
              <div>
                <div className="font-serif-editorial text-xl font-semibold text-white">Sean Chen</div>
                <div className="text-[10.5px] tracking-[0.16em] uppercase text-[#D4B272]">
                  Founder &amp; Broker · GAEA Realty · CA DRE# 02022634
                </div>
                <div className="text-xs text-[#A9B8BA]">650-668-8888 · ongoing@gmail.com · gaearealty.com</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <img src="/img/gaea-logo-light.png" alt="GAEA Realty" className="h-12 w-auto opacity-90" />
              <div className="text-[11px] text-[#8A9B9D] leading-relaxed">
                Gaea Realty &amp; Co., Inc. · CA DRE# 02382690
                <br />
                4546 El Camino Real B10, Ste 178, Los Altos, CA 94022
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* ALWAYS-ACCESSIBLE FLOATING ADVISOR DOCK & DRAWER */}
      <FloatingAdvisorDrawer
        open={drawerOpen}
        setOpen={setDrawerOpen}
        state={checkIn}
        onChange={patchCheckIn}
        onBudgetPreset={setTargetBudget}
        onTerrainFilter={setTerrainFilter}
        onPathSwitch={setActivePath}
        onHorizonSwitch={setHorizon}
        submitted={submitted}
        onSubmitted={setSubmitted}
      />
    </div>
  );
}
