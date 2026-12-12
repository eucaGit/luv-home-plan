import { CalendarClock, RefreshCw, TrendingUp, BellRing } from 'lucide-react';
import {
  MARKET_PULSE_CITIES,
  MONTHLY_PULSE_META,
  MONTHLY_RHYTHM_STEPS,
  NEWPORT_EQUITY_HISTORY,
} from '../data/monthlyPulse';

interface Props {
  monthlyStatus: string;
  onSelectMonthlyStatus: (status: string) => void;
}

function fmtM(v: number) {
  return `$${(v / 1e6).toFixed(2)}M`;
}

export default function MonthlyPulseSection({ monthlyStatus, onSelectMonthlyStatus }: Props) {
  // SVG Mini Equity Curve for 728 Newport Cir
  const pts = NEWPORT_EQUITY_HISTORY;
  const W = 540;
  const H = 178;
  const pl = 48;
  const pr = 26;
  const pt = 24;
  const pb = 32;
  const cw = W - pl - pr;
  const ch = H - pt - pb;
  const ymin = 2.1;
  const ymax = 2.6;

  const sx = (i: number) => pl + (i / (pts.length - 1)) * cw;
  const sy = (valM: number) => pt + ch - ((valM - ymin) / (ymax - ymin)) * ch;

  const midLine = pts.map((p, i) => `${sx(i).toFixed(1)},${sy(p.midpoint / 1e6).toFixed(1)}`).join(' ');
  const bandPoly = [
    ...pts.map((p, i) => `${sx(i).toFixed(1)},${sy(p.estHigh / 1e6).toFixed(1)}`),
    ...[...pts].reverse().map((p, ri) => `${sx(pts.length - 1 - ri).toFixed(1)},${sy(p.estLow / 1e6).toFixed(1)}`),
  ].join(' ');

  return (
    <section id="monthly-pulse" className="py-16 md:py-24 bg-white border-t border-[#E6DFD2]">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-[#B89352] mb-2">
              <RefreshCw className="w-3.5 h-3.5" />
              MONTHLY EQUITY TRACKER &amp; LIVE CADENCE · EDITION #{MONTHLY_PULSE_META.editionNumber}
            </div>
            <h2 className="font-serif-editorial text-3xl md:text-4xl font-semibold text-[#1A2729] leading-tight">
              Your Living Peninsula Dashboard —{' '}
              <span className="italic text-[#B89352]">Updated Every Month</span>
            </h2>
            <p className="text-sm md:text-base text-[#5B6668] mt-2 max-w-2xl">
              This page isn&apos;t a static one-time report. On the <strong>15th of every month</strong>, I refresh
              your 728 Newport Cir valuation with fresh Beacon Shores closings and update the San Carlos, Belmont &amp;
              Burlingame market pulse so we spot the exact right timing window together.
            </p>
          </div>

          <div className="bg-[#F9F7F2] border border-[#E5DEC9] rounded-lg px-4 py-3 text-xs shrink-0">
            <div className="flex items-center gap-1.5 text-[#1A2729] font-bold">
              <CalendarClock className="w-4 h-4 text-[#B89352]" />
              Current Issue: {MONTHLY_PULSE_META.currentMonth}
            </div>
            <div className="text-[#6A7476] mt-0.5">Next Refresh: {MONTHLY_PULSE_META.nextUpdateDate}</div>
          </div>
        </div>

        {/* Top Grid: Equity Chart + 4-City Pulse */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
          {/* Equity Trajectory Card */}
          <div className="lg:col-span-6 bg-[#F9F7F2] border border-[#E5DEC9] rounded-lg p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#9A7638]">
                  728 NEWPORT CIR · MONTHLY VALUATION TRACKER
                </p>
                <h3 className="font-serif-editorial text-xl font-bold text-[#1A2729]">
                  Est. Value Range: $2.35M – $2.48M <span className="text-sm font-normal text-[#2D6359]">(Spring Goal $2.50M+)</span>
                </h3>
              </div>
            </div>

            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" aria-label="728 Newport Cir Monthly Valuation Chart">
              {[2.15, 2.25, 2.35, 2.45, 2.55].map((yv) => (
                <g key={yv}>
                  <line
                    x1={pl}
                    y1={sy(yv)}
                    x2={W - pr}
                    y2={sy(yv)}
                    stroke="#E3DCCE"
                    strokeWidth="0.8"
                  />
                  <text x={pl - 8} y={sy(yv) + 3} textAnchor="end" fill="#6E787A" fontSize="9.5">
                    ${yv.toFixed(2)}M
                  </text>
                </g>
              ))}

              {/* Target $2.50M dashed aspiration line */}
              <line
                x1={pl}
                y1={sy(2.5)}
                x2={W - pr}
                y2={sy(2.5)}
                stroke="#B89352"
                strokeWidth="1.3"
                strokeDasharray="4 3"
              />
              <text x={W - pr} y={sy(2.5) - 5} textAnchor="end" fill="#9A7638" fontSize="9" fontWeight="700">
                Your $2.50M Aspirational Target
              </text>

              {/* Confidence band */}
              <polygon points={bandPoly} fill="#2D6359" fillOpacity="0.14" />
              {/* Midpoint trajectory */}
              <polyline points={midLine} fill="none" stroke="#1A2729" strokeWidth="2.4" />

              {pts.map((p, i) => (
                <g key={p.month}>
                  <circle
                    cx={sx(i)}
                    cy={sy(p.midpoint / 1e6)}
                    r={i === pts.length - 1 ? 5 : 3.6}
                    fill={i === pts.length - 1 ? '#B89352' : '#FFFFFF'}
                    stroke="#1A2729"
                    strokeWidth="1.8"
                  />
                  <text
                    x={sx(i)}
                    y={sy(p.midpoint / 1e6) - 10}
                    textAnchor="middle"
                    fill="#1A2729"
                    fontSize="9.5"
                    fontWeight="700"
                  >
                    {fmtM(p.midpoint)}
                  </text>
                  <text x={sx(i)} y={H - 10} textAnchor="middle" fill="#5B6668" fontSize="9.5" fontWeight="600">
                    {p.month}
                  </text>
                </g>
              ))}
            </svg>

            <div className="mt-3 pt-3 border-t border-[#E5DEC9] space-y-1.5">
              {pts.slice(-2).map((p) => (
                <div key={p.month} className="text-xs text-[#4C585A] flex gap-2">
                  <span className="font-bold text-[#1A2729] shrink-0">{p.month}:</span>
                  <span>{p.catalyst}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 4-City Monthly Market Pulse */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {MARKET_PULSE_CITIES.map((c) => (
              <div
                key={c.city}
                className="bg-[#F9F7F2] border border-[#E5DEC9] rounded-lg p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#1A2729] text-[#D4B272]">
                      {c.role}
                    </span>
                    <span className="text-[11px] font-semibold text-[#2D6359] flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" /> {c.yoyTrend}
                    </span>
                  </div>
                  <h4 className="font-semibold text-sm text-[#1A2729]">{c.city}</h4>
                  <div className="font-serif-editorial text-lg font-bold text-[#1A2729] mt-1">{c.sfhRange}</div>
                  <p className="text-[11px] text-[#7D8789]">Median DOM: {c.avgDom}</p>
                </div>
                <p className="text-xs text-[#4C585A] mt-2.5 pt-2.5 border-t border-[#EAE3D5] leading-relaxed">
                  {c.read}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Interactive Cadence + Quick Pulse Selector */}
        <div className="bg-[#1A2729] text-white rounded-xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-5 border-b border-[#2F4144]">
            <div>
              <p className="text-[10.5px] font-bold tracking-[0.2em] uppercase text-[#D4B272]">
                HOW OUR MONTHLY INTERACTION WORKS
              </p>
              <h3 className="font-serif-editorial text-2xl md:text-3xl font-semibold mt-1">
                Zero Pressure. One Crisp Check-In Every 30 Days.
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#C7D2D4] bg-[#223437] border border-[#34494D] px-3.5 py-2 rounded-md">
              <BellRing className="w-4 h-4 text-[#D4B272]" />
              Next Edition Drops: <strong className="text-white">Jan 15, 2027</strong>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {MONTHLY_RHYTHM_STEPS.map((item) => (
              <div key={item.step} className="bg-[#213134] border border-[#324649] rounded-lg p-4">
                <div className="font-serif-editorial text-2xl font-bold text-[#D4B272] mb-1">{item.step}</div>
                <h4 className="font-semibold text-sm text-white mb-1.5">{item.title}</h4>
                <p className="text-xs text-[#B4C2C4] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#213134] border border-[#B89352]/40 rounded-lg p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="text-xs text-[#DDE5E6]">
              <strong className="text-[#D4B272]">December 2026 Quick Pulse:</strong> Where are you &amp; Navita right
              now? Click one to pre-fill your check-in below:
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                'Just Watching & Learning',
                'Open to Touring 2–3 Homes',
                'Exploring Spring 2027 Move',
              ].map((opt) => (
                <button
                  type="button"
                  key={opt}
                  onClick={() => onSelectMonthlyStatus(opt)}
                  className={`px-3 py-1.5 rounded text-xs font-semibold transition cursor-pointer ${
                    monthlyStatus === opt
                      ? 'bg-[#D4B272] text-[#1A2729]'
                      : 'bg-[#1A2729] text-[#D8E1E2] border border-[#3C5155] hover:border-[#D4B272]'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
