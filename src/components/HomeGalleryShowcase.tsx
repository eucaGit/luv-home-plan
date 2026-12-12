import { useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X, Sparkles } from 'lucide-react';
import { PENINSULA_COMPS, SUBJECT_GALLERY } from '../data/peninsulaData';

function fmtM(v: number) {
  return `$${(v / 1e6).toFixed(2)}M`;
}

export default function HomeGalleryShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const current = SUBJECT_GALLERY[activeIdx];
  const neighborComps = PENINSULA_COMPS.filter((c) =>
    ['rws-742', 'rws-860', 'rws-716'].includes(c.id)
  );

  const prev = () => setActiveIdx((i) => (i === 0 ? SUBJECT_GALLERY.length - 1 : i - 1));
  const next = () => setActiveIdx((i) => (i === SUBJECT_GALLERY.length - 1 ? 0 : i + 1));

  return (
    <section id="home-showcase" className="py-16 md:py-22 bg-white border-t border-[#E6DFD2]">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#B89352] mb-2">
              YOUR HOME IN FOCUS · 728 NEWPORT CIR INTERIOR &amp; WATERFRONT GALLERY
            </p>
            <h2 className="font-serif-editorial text-3xl md:text-4xl font-semibold text-[#1A2729] leading-tight">
              Why 728 Newport Cir Has <span className="italic text-[#B89352]">Standout Market Appeal</span>
            </h2>
            <p className="text-sm md:text-base text-[#5B6668] mt-2 max-w-2xl">
              From the blossoming twilight facade to soaring vaulted ceilings and your private lagoon-front deck,
              728 Newport Cir has the exact architectural emotion buyers pay a premium for in Beacon Shores.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#2D6359] bg-[#EEF4F2] border border-[#CFE2DC] px-3.5 py-2 rounded-md shrink-0">
            <Sparkles className="w-3.5 h-3.5" /> 6 Curated Views · Click to Expand
          </div>
        </div>

        {/* Interactive Main Stage + Filmstrip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch mb-12">
          {/* Primary Featured Image */}
          <div className="lg:col-span-8 relative group rounded-xl overflow-hidden bg-[#1A2729] border border-[#E5DEC9] shadow-sm">
            <img
              src={current.src}
              alt={current.title}
              onClick={() => setLightboxOpen(true)}
              className="w-full h-[320px] sm:h-[420px] object-cover cursor-zoom-in transition duration-500 group-hover:scale-[1.015]"
            />
            {/* Top Category Pill & Lightbox Button */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
              <span className="px-3 py-1 rounded-full bg-[#1A2729]/85 backdrop-blur-xs text-[#D4B272] text-[10.5px] font-bold tracking-[0.16em] uppercase border border-[#B89352]/40">
                0{activeIdx + 1} / 0{SUBJECT_GALLERY.length} · {current.category}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="pointer-events-auto p-2 rounded-full bg-[#1A2729]/80 text-white hover:bg-[#B89352] hover:text-[#1A2729] transition cursor-pointer"
                aria-label="Open full-screen photo"
              >
                <Expand className="w-4 h-4" />
              </button>
            </div>

            {/* Prev / Next Arrows */}
            <button
              type="button"
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#1A2729]/75 text-white flex items-center justify-center hover:bg-[#D4B272] hover:text-[#1A2729] transition cursor-pointer"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#1A2729]/75 text-white flex items-center justify-center hover:bg-[#D4B272] hover:text-[#1A2729] transition cursor-pointer"
              aria-label="Next photo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Bottom Caption Overlay */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A2729]/95 via-[#1A2729]/65 to-transparent pt-12 pb-4 px-5 text-white">
              <h3 className="font-serif-editorial text-2xl font-semibold text-white">{current.title}</h3>
              <p className="text-xs sm:text-sm text-[#D5DFDF] mt-0.5">{current.caption}</p>
            </div>
          </div>

          {/* Right: 2x3 Interactive Thumbnail Grid */}
          <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-2 gap-3 content-start">
            {SUBJECT_GALLERY.map((photo, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`relative rounded-lg overflow-hidden border-2 transition text-left cursor-pointer group ${
                    active
                      ? 'border-[#B89352] shadow-md ring-2 ring-[#B89352]/25'
                      : 'border-[#E5DEC9] opacity-80 hover:opacity-100 hover:border-[#B89352]/60'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-24 lg:h-[132px] object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A2729]/90 to-transparent px-2.5 py-2">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#D4B272]">
                      {photo.category}
                    </div>
                    <div className="text-[11px] font-semibold text-white truncate">{photo.title}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Neighbor Benchmarks Strip (Just like 1953 Wave Place p.4!) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
            <div>
              <p className="text-[10.5px] font-bold tracking-[0.2em] uppercase text-[#B89352]">
                SAME-STREET VISUAL BENCHMARKS · NEWPORT CIRCLE
              </p>
              <h3 className="font-serif-editorial text-2xl font-semibold text-[#1A2729]">
                Your Circle&apos;s Recent Closed Comps Side by Side
              </h3>
            </div>
            <span className="text-xs text-[#6A7476]">
              Why 742 Newport cleared $2.80M (+380 sf 4bd) while 1,510 sf plans cleared $2.20M–$2.40M
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {neighborComps.map((c) => {
              const ppsf = Math.round(c.price / c.sqft);
              const isNeighborHero = c.id === 'rws-742';
              return (
                <div
                  key={c.id}
                  className={`rounded-xl overflow-hidden border bg-[#F9F7F2] flex flex-col ${
                    isNeighborHero ? 'border-[#B89352] shadow-sm' : 'border-[#E5DEC9]'
                  }`}
                >
                  <div className="relative h-48 overflow-hidden bg-[#1A2729]">
                    <img
                      src={c.photo}
                      alt={c.address}
                      className="w-full h-full object-cover transition duration-500 hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 flex gap-1.5">
                      <span
                        className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                          isNeighborHero
                            ? 'bg-[#1A2729]/90 text-[#D4B272] border border-[#D4B272]/50'
                            : 'bg-[#1A2729]/80 text-white'
                        }`}
                      >
                        {isNeighborHero ? 'Neighbor · Listed $2.94M' : `Closed ${c.date}`}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="font-semibold text-sm text-[#1A2729]">{c.address.replace(' (Neighbor · Sold)', '')}</h4>
                        <span className="font-serif-editorial text-xl font-bold text-[#9A7638]">{fmtM(c.price)}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-[#6A7476] mt-1 pb-2.5 border-b border-[#E7E0D3]">
                        <span>
                          {c.beds} bd / {c.baths} ba · <strong>{c.sqft.toLocaleString()} sf</strong>
                        </span>
                        <span className="font-semibold text-[#1A2729]">${ppsf.toLocaleString()}/sf</span>
                      </div>
                      <p className="text-xs text-[#4C585A] mt-2.5 leading-relaxed">{c.note}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] bg-[#10181A]/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div className="relative max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute -top-11 right-0 text-white/80 hover:text-[#D4B272] flex items-center gap-1.5 text-xs uppercase tracking-widest cursor-pointer"
            >
              Close <X className="w-5 h-5" />
            </button>
            <img
              src={current.src}
              alt={current.title}
              className="w-full max-h-[78vh] object-contain rounded-lg border border-[#324649]"
            />
            <div className="mt-3 flex items-center justify-between text-white">
              <div>
                <h4 className="font-serif-editorial text-2xl font-semibold text-[#D4B272]">{current.title}</h4>
                <p className="text-xs text-[#C8D3D5]">{current.caption}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={prev}
                  className="p-2 rounded-full bg-[#223336] hover:bg-[#D4B272] hover:text-[#1A2729] transition cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="p-2 rounded-full bg-[#223336] hover:bg-[#D4B272] hover:text-[#1A2729] transition cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
