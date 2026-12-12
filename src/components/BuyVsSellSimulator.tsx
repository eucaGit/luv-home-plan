import { useState } from 'react';
import { ArrowRightLeft, KeyRound, Home, AlertCircle, CheckCircle2 } from 'lucide-react';

interface Props {
  sellPrice: number;
  targetBudget: number;
  activePath: 'buy-first' | 'sell-first';
  setActivePath: (v: 'buy-first' | 'sell-first') => void;
}

function fmtK(v: number) {
  return `$${Math.round(v / 1000).toLocaleString()}K`;
}

export default function BuyVsSellSimulator({
  sellPrice,
  targetBudget,
  activePath,
  setActivePath,
}: Props) {
  const [bridgeMonths, setBridgeMonths] = useState<number>(3);
  const [interimMode, setInterimMode] = useState<'rent-back' | 'short-term'>('rent-back');
  const [rentalMonths, setRentalMonths] = useState<number>(3);

  // Path 1: Buy First carrying / bridge cost estimate
  // Assume ~7.5% annualized bridge/HELOC carrying cost on ~65% of sellPrice + property tax/HOA overlap
  const monthlyOverlapCarry = Math.round((sellPrice * 0.65 * 0.075) / 12 + (sellPrice * 0.0115) / 12 + 245);
  const buyFirstTotalCarry = monthlyOverlapCarry * bridgeMonths + 6_500; // origination/setup buffer

  // Path 2: Sell First interim housing cost estimate
  const monthlyFurnishedRent = 7_200; // Peninsula 3bd furnished rental
  const doubleMoveAndStorage = 11_500;
  const sellFirstCost =
    interimMode === 'rent-back'
      ? Math.round(6_500 * 2) // 60-day rent-back (~$6.5K/mo or PITI credit), 1 single move!
      : monthlyFurnishedRent * rentalMonths + doubleMoveAndStorage;

  return (
    <section id="buy-vs-sell" className="py-16 md:py-24 bg-[#F9F7F2] border-t border-[#E6DFD2]">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#B89352] mb-2">
            EXECUTION STRATEGY · TWO PATHS TO YOUR NEXT HOME
          </p>
          <h2 className="font-serif-editorial text-3xl md:text-4xl font-semibold text-[#1A2729] leading-tight">
            Buy First vs. Sell First: <span className="italic text-[#B89352]">Solving the Transition</span>
          </h2>
          <p className="text-sm md:text-base text-[#5B6668] mt-2">
            Both paths work well on the Peninsula — the right choice comes down to balancing{' '}
            <strong>temporary financing cost</strong> against <strong>family disruption &amp; interim housing</strong>{' '}
            for you, Navita, and Aarav.
          </p>
        </div>

        {/* Toggle Switch */}
        <div className="inline-flex bg-[#ECE5D8] p-1.5 rounded-lg mb-8">
          <button
            onClick={() => setActivePath('buy-first')}
            className={`px-5 py-2.5 rounded-md text-xs md:text-sm font-semibold flex items-center gap-2 transition cursor-pointer ${
              activePath === 'buy-first'
                ? 'bg-[#1A2729] text-white shadow-sm'
                : 'text-[#4C585A] hover:text-[#1A2729]'
            }`}
          >
            <KeyRound className="w-4 h-4 text-[#D4B272]" /> Path 1: Buy First, Sell Second
          </button>
          <button
            onClick={() => setActivePath('sell-first')}
            className={`px-5 py-2.5 rounded-md text-xs md:text-sm font-semibold flex items-center gap-2 transition cursor-pointer ${
              activePath === 'sell-first'
                ? 'bg-[#1A2729] text-white shadow-sm'
                : 'text-[#4C585A] hover:text-[#1A2729]'
            }`}
          >
            <ArrowRightLeft className="w-4 h-4 text-[#D4B272]" /> Path 2: Sell First, Buy Second (Interim Housing)
          </button>
        </div>

        {/* Side-by-Side Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* PATH 1 CARD */}
          <div
            className={`rounded-lg border p-6 transition ${
              activePath === 'buy-first'
                ? 'bg-white border-[#B89352] shadow-md ring-1 ring-[#B89352]/30'
                : 'bg-white/70 border-[#E5DEC9]'
            }`}
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#2D6359]">
                  PATH 01 · ONE SINGLE MOVE
                </span>
                <h3 className="font-serif-editorial text-2xl font-bold text-[#1A2729] mt-0.5">
                  Buy First, Then Sell 728 Newport
                </h3>
              </div>
              <div className="text-right">
                <div className="text-[10.5px] uppercase text-[#7D8789]">Est. Overlap Cost</div>
                <div className="font-serif-editorial text-2xl font-bold text-[#1A2729]">
                  ~{fmtK(buyFirstTotalCarry)}
                </div>
              </div>
            </div>

            <div className="bg-[#F9F7F2] border border-[#EAE3D5] rounded-md p-4 mb-5">
              <div className="flex justify-between text-xs font-semibold text-[#1A2729] mb-2">
                <span>Estimated Bridge / Overlap Window</span>
                <span className="text-[#9A7638]">{bridgeMonths} Months</span>
              </div>
              <input
                type="range"
                min={2}
                max={5}
                step={1}
                value={bridgeMonths}
                onChange={(e) => {
                  setActivePath('buy-first');
                  setBridgeMonths(Number(e.target.value));
                }}
                className="w-full gaea-slider"
              />
              <div className="flex justify-between text-[11px] text-[#7D8789] mt-1">
                <span>2 mos (Fast Sale)</span>
                <span>3 mos (Typical)</span>
                <span>5 mos (Buffer)</span>
              </div>
              <p className="text-[11.5px] text-[#5B6668] mt-2">
                Est. monthly overlap (~${monthlyOverlapCarry.toLocaleString()}/mo incl. bridge/HELOC interest, tax &amp;
                $245 HOA) while 728 Newport is vacant, staged, and sold for maximum price.
              </p>
            </div>

            <div className="space-y-2.5 text-xs text-[#344042]">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2D6359] shrink-0 mt-0.5" />
                <span>
                  <strong>Zero interim housing stress:</strong> Move Aarav &amp; Navita once, directly into the new
                  home, with zero rush to settle for a compromise property.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2D6359] shrink-0 mt-0.5" />
                <span>
                  <strong>Higher sale price on 728 Newport Cir:</strong> Empty homes with full GAEA staging photograph
                  like model homes and give us the best shot at pushing toward <strong>$2.50M</strong>.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-[#B85A43] shrink-0 mt-0.5" />
                <span>
                  <strong>Requirement:</strong> Needs sufficient liquidity, stock/RSU margin, HELOC, or a Peninsula
                  bridge lender to qualify for the {`$${(targetBudget / 1e6).toFixed(2)}M`} purchase before 728 closes.
                </span>
              </div>
            </div>
          </div>

          {/* PATH 2 CARD */}
          <div
            className={`rounded-lg border p-6 transition ${
              activePath === 'sell-first'
                ? 'bg-white border-[#B89352] shadow-md ring-1 ring-[#B89352]/30'
                : 'bg-white/70 border-[#E5DEC9]'
            }`}
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#9A7638]">
                  PATH 02 · MAXIMUM CERTAINTY
                </span>
                <h3 className="font-serif-editorial text-2xl font-bold text-[#1A2729] mt-0.5">
                  Sell First, Then Buy (Interim Housing)
                </h3>
              </div>
              <div className="text-right">
                <div className="text-[10.5px] uppercase text-[#7D8789]">Est. Transition Cost</div>
                <div className="font-serif-editorial text-2xl font-bold text-[#1A2729]">
                  ~{fmtK(sellFirstCost)}
                </div>
              </div>
            </div>

            <div className="bg-[#F9F7F2] border border-[#EAE3D5] rounded-md p-4 mb-5">
              <div className="text-xs font-semibold text-[#1A2729] mb-2">
                Solving the Interim Housing Question (Pick a Mode):
              </div>
              <div className="grid grid-cols-2 gap-2 mb-3">
                <button
                  onClick={() => {
                    setActivePath('sell-first');
                    setInterimMode('rent-back');
                  }}
                  className={`p-2.5 rounded border text-left text-xs transition cursor-pointer ${
                    interimMode === 'rent-back'
                      ? 'bg-[#1A2729] text-white border-[#1A2729]'
                      : 'bg-white text-[#4C585A] border-[#DED7C8]'
                  }`}
                >
                  <div className="font-bold">A. 60-Day Rent-Back</div>
                  <div className="text-[10.5px] opacity-80 mt-0.5">Stay in 728 while shopping</div>
                </button>
                <button
                  onClick={() => {
                    setActivePath('sell-first');
                    setInterimMode('short-term');
                  }}
                  className={`p-2.5 rounded border text-left text-xs transition cursor-pointer ${
                    interimMode === 'short-term'
                      ? 'bg-[#1A2729] text-white border-[#1A2729]'
                      : 'bg-white text-[#4C585A] border-[#DED7C8]'
                  }`}
                >
                  <div className="font-bold">B. Short-Term Rental</div>
                  <div className="text-[10.5px] opacity-80 mt-0.5">No rush · 2–6 mo lease</div>
                </button>
              </div>

              {interimMode === 'short-term' ? (
                <div>
                  <div className="flex justify-between text-xs text-[#344042] mb-1">
                    <span>Furnished Peninsula Rental ({`$${monthlyFurnishedRent.toLocaleString()}/mo`})</span>
                    <strong>{rentalMonths} Months + 2 Moves</strong>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={6}
                    step={1}
                    value={rentalMonths}
                    onChange={(e) => {
                      setActivePath('sell-first');
                      setRentalMonths(Number(e.target.value));
                    }}
                    className="w-full gaea-slider"
                  />
                </div>
              ) : (
                <p className="text-[11.5px] text-[#5B6668]">
                  Negotiating a <strong>30–59 day Seller Rent-Back</strong> after closing gives you cash in hand AND lets
                  your family stay put in 728 Newport while writing non-contingent offers — avoiding a double move if we
                  find the right home within ~8 weeks.
                </p>
              )}
            </div>

            <div className="space-y-2.5 text-xs text-[#344042]">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2D6359] shrink-0 mt-0.5" />
                <span>
                  <strong>Exact cash clarity:</strong> You know the exact closing proceeds from 728 Newport Cir before
                  committing to San Carlos or Burlingame — zero double-mortgage anxiety.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2D6359] shrink-0 mt-0.5" />
                <span>
                  <strong>Strongest buyer posture:</strong> Non-contingent, cash-verified offers routinely beat higher
                  contingent bids in San Carlos &amp; Burlingame by $50K–$100K.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Home className="w-4 h-4 text-[#B89352] shrink-0 mt-0.5" />
                <span>
                  <strong>Interim housing watch-out:</strong> If a 60-day rent-back isn&apos;t long enough to find an
                  ideal flat 4bd, a 3–4 month Redwood Shores / San Carlos furnished lease (~$33K–$40K incl. moving) buys
                  total patience.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
