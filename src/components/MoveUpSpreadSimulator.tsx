import { TrendingUp, Scale, Sparkles } from 'lucide-react';
import { SUBJECT_PROPERTY } from '../data/peninsulaData';

interface Props {
  sellPrice: number;
  setSellPrice: (v: number) => void;
  targetBudget: number;
  setTargetBudget: (v: number) => void;
}

function fmtM(v: number) {
  return `$${(v / 1e6).toFixed(2)}M`;
}

function fmtK(v: number) {
  return `$${Math.round(v / 1000).toLocaleString()}K`;
}

export default function MoveUpSpreadSimulator({
  sellPrice,
  setSellPrice,
  targetBudget,
  setTargetBudget,
}: Props) {
  const sellFeeRate = 0.045;
  const sellCosts = sellPrice * sellFeeRate;
  const netSaleProceeds = sellPrice - sellCosts;
  const rawSpread = targetBudget - sellPrice;
  const netUpgradeCashNeeded = targetBudget + 28_000 - netSaleProceeds;

  // Compare: Balanced Market Today vs Hot Seller's Market (+4.5% sell side, +8.5% Peninsula prime buy side)
  const hotSellGain = Math.round(sellPrice * 0.045); // e.g. +$110K -> hits ~$2.55M
  const hotBuySurge = Math.round(targetBudget * 0.085); // e.g. +$298K on $3.5M
  const netTimingAdvantage = hotBuySurge - hotSellGain;

  // Market fit read for target budget
  const fitSummary =
    targetBudget < 3_200_000
      ? {
          badge: 'Value-Focused Carlmont Window',
          scBel: 'Strong fit for San Carlos Hills & Belmont (Cipriani / Hallmark 4bd)',
          bur: 'Mostly 3bd flats or steeper Burlingame Hills; 4bd flats very rare',
        }
      : targetBudget <= 3_650_000
      ? {
          badge: 'Carlmont Sweet Spot · Selective Burlingame',
          scBel: 'Unlocks walkable San Carlos flats (White Oaks ~$3.4M) & large Belmont 4bd',
          bur: 'Targets winter Easton Addition deals (~$3.3M–$3.65M) or Burlingame Hills',
        }
      : {
          badge: 'Full Peninsula Access (Incl. Burlingame Flats)',
          scBel: 'Top-tier turnkey 4bd+ flats in White Oaks, Howard Park & Central Belmont',
          bur: 'Directly competitive for prime Easton Addition & Ray Park flat 4bd homes',
        };

  return (
    <section id="timing-simulator" className="py-16 md:py-24 bg-[#1A2729] text-[#F4F1EA]">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#D4B272] mb-2">
              CORE QUESTION · "WHAT IS A GOOD TIME TO MAKE THE MOVE?"
            </p>
            <h2 className="font-serif-editorial text-3xl md:text-4xl font-semibold text-white leading-tight">
              The Move-Up Paradox: Why a Balanced Market{' '}
              <span className="italic text-[#D4B272]">Works in Your Favor</span>
            </h2>
            <p className="text-sm md:text-base text-[#B6C3C5] mt-2 max-w-2xl">
              You mentioned wanting closer to $2.50M rather than $2.30M–$2.40M on 728 Newport Cir — completely understandable.
              Drag the sliders below to see how your <strong>net trade-up spread</strong> behaves in today&apos;s balanced
              market versus waiting for a hotter seller&apos;s market.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Interactive Sliders */}
          <div className="lg:col-span-6 bg-[#213134] border border-[#324649] rounded-lg p-6 space-y-6">
            <div>
              <div className="flex justify-between items-baseline mb-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#C7D2D4]">
                  1. 728 Newport Cir Sale Assumption
                </label>
                <span className="font-serif-editorial text-2xl font-bold text-[#D4B272]">
                  {fmtM(sellPrice)}
                </span>
              </div>
              <input
                type="range"
                min={2_300_000}
                max={2_550_000}
                step={10_000}
                value={sellPrice}
                onChange={(e) => setSellPrice(Number(e.target.value))}
                className="w-full gaea-slider-dark"
              />
              <div className="flex justify-between text-[11px] text-[#8EA0A2] mt-1.5">
                <span>$2.30M (Conservative)</span>
                <span>$2.42M (Current Est.)</span>
                <span>$2.55M (Peak Spring)</span>
              </div>
              <p className="text-xs text-[#A9B8BA] mt-2">
                Recent same-size neighbor <strong>860 Newport Cir</strong> closed at $2.40M (Sep 2026); your larger
                4bd/1,890 sf neighbor <strong>742 Newport Cir</strong> closed at $2.80M (from $2.94M list). With GAEA
                staging, we target outperforming standard comps.
              </p>
            </div>

            <div className="pt-5 border-t border-[#324649]">
              <div className="flex justify-between items-baseline mb-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#C7D2D4]">
                  2. Target Peninsula Purchase Budget (Adjustable)
                </label>
                <span className="font-serif-editorial text-2xl font-bold text-white">
                  {fmtM(targetBudget)}
                </span>
              </div>
              <input
                type="range"
                min={2_800_000}
                max={4_500_000}
                step={50_000}
                value={targetBudget}
                onChange={(e) => setTargetBudget(Number(e.target.value))}
                className="w-full gaea-slider-dark"
              />
              <div className="flex flex-wrap gap-1.5 mt-3">
                {[
                  { label: 'San Carlos Hills · $2.95M', val: 2_950_000 },
                  { label: 'Initial Baseline · $3.50M', val: 3_500_000 },
                  { label: 'Burlingame Flat · $3.95M', val: 3_950_000 },
                ].map((preset) => (
                  <button
                    key={preset.val}
                    onClick={() => setTargetBudget(preset.val)}
                    className={`px-2.5 py-1 rounded text-[11px] font-semibold transition cursor-pointer ${
                      targetBudget === preset.val
                        ? 'bg-[#D4B272] text-[#1A2729]'
                        : 'bg-[#1A2729] text-[#B8C5C7] border border-[#364A4E] hover:border-[#D4B272]'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic Neighborhood Fit Callout */}
            <div className="bg-[#1A2729] border border-[#324649] rounded-md p-4">
              <div className="flex items-center gap-2 text-[#D4B272] text-xs font-semibold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5" /> {fitSummary.badge}
              </div>
              <ul className="text-xs text-[#C7D2D4] space-y-1.5">
                <li>
                  <strong className="text-white">San Carlos / Belmont (Carlmont):</strong> {fitSummary.scBel}
                </li>
                <li>
                  <strong className="text-white">Burlingame:</strong> {fitSummary.bur}
                </li>
              </ul>
            </div>
          </div>

          {/* Right: Live Numbers & Balanced vs Hot Market Math */}
          <div className="lg:col-span-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#213134] border border-[#324649] rounded-lg p-5">
                <p className="text-[10.5px] uppercase tracking-[0.16em] text-[#9EB0B2]">
                  Est. Net Sale Proceeds (After 4.5%)
                </p>
                <div className="font-serif-editorial text-3xl font-bold text-white mt-1.5">
                  {fmtM(netSaleProceeds)}
                </div>
                <p className="text-xs text-[#9EB0B2] mt-1">
                  +{fmtK(sellPrice - SUBJECT_PROPERTY.purchasedPrice)} vs. Apr 2023 buy ($2.25M)
                </p>
              </div>
              <div className="bg-[#213134] border border-[#324649] rounded-lg p-5">
                <p className="text-[10.5px] uppercase tracking-[0.16em] text-[#9EB0B2]">
                  Net Trade-Up Price Gap
                </p>
                <div className="font-serif-editorial text-3xl font-bold text-[#D4B272] mt-1.5">
                  {fmtM(rawSpread)}
                </div>
                <p className="text-xs text-[#9EB0B2] mt-1">
                  Total incremental funding incl. closing: ~{fmtM(netUpgradeCashNeeded)}
                </p>
              </div>
            </div>

            {/* The Core Timing Insight Box */}
            <div className="bg-[#24383B] border border-[#B89352]/55 rounded-lg p-6">
              <div className="flex items-center gap-2 text-[#D4B272] text-xs font-bold uppercase tracking-wider mb-3">
                <Scale className="w-4 h-4" /> Why Moving Up in a Balanced Market Saves Net Dollars
              </div>
              <p className="text-sm text-[#DDE5E6] leading-relaxed mb-4">
                When you are <strong>upgrading from a ~$2.4M home into a {fmtM(targetBudget)} home</strong>, you are
                buying a larger asset than you are selling. Look at what happens if the Peninsula shifts back into a
                frenzied seller&apos;s market:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
                <div className="bg-[#1A2729] rounded p-3 border border-[#324649]">
                  <div className="text-[10.5px] uppercase tracking-wider text-[#95A7A9]">Hot Market Sell Gain</div>
                  <div className="font-serif-editorial text-2xl font-bold text-[#58B09C] mt-1">
                    +{fmtK(hotSellGain)}
                  </div>
                  <div className="text-[11px] text-[#8B9D9F]">728 Newport (+4.5%)</div>
                </div>
                <div className="bg-[#1A2729] rounded p-3 border border-[#324649]">
                  <div className="text-[10.5px] uppercase tracking-wider text-[#95A7A9]">Hot Market Buy Surge</div>
                  <div className="font-serif-editorial text-2xl font-bold text-[#E07A5F] mt-1">
                    +{fmtK(hotBuySurge)}
                  </div>
                  <div className="text-[11px] text-[#8B9D9F]">Target Home (+8.5%)</div>
                </div>
                <div className="bg-[#1A2729] rounded p-3 border border-[#D4B272]/60">
                  <div className="text-[10.5px] uppercase tracking-wider text-[#D4B272]">Net Spread Widens</div>
                  <div className="font-serif-editorial text-2xl font-bold text-[#D4B272] mt-1">
                    +{fmtK(netTimingAdvantage)}
                  </div>
                  <div className="text-[11px] text-[#C8D2D4]">Extra cost to wait</div>
                </div>
              </div>

              <div className="mt-4 pt-3.5 border-t border-[#344A4E] flex items-start gap-2 text-xs text-[#C6D3D5]">
                <TrendingUp className="w-4 h-4 text-[#D4B272] shrink-0 mt-0.5" />
                <p>
                  <strong>Bottom Line:</strong> In a calmer market, you have far better selection, fewer 12-offer
                  bidding wars in San Carlos / Burlingame, and a lower locked-in Prop 13 tax base — often saving{' '}
                  <strong className="text-white">{fmtK(netTimingAdvantage)}+ net</strong> even if 728 Newport sells at
                  $2.42M–$2.48M instead of $2.55M.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
