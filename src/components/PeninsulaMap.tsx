import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import { MapPin, Mountain, Home, Filter, CheckCircle2 } from 'lucide-react';
import {
  CityKey,
  CompProperty,
  FLAT_VS_HILLS_FACTORS,
  PENINSULA_COMPS,
  TerrainType,
} from '../data/peninsulaData';

interface Props {
  targetBudget: number;
  terrainFilter: 'all' | TerrainType;
  setTerrainFilter: (v: 'all' | TerrainType) => void;
  onAskSean: (question: string) => void;
}

const CITY_COLORS: Record<CityKey, string> = {
  'redwood-shores': '#B85A43',
  'san-carlos': '#2D6359',
  belmont: '#B89352',
  burlingame: '#1A2729',
};

const CITY_TABS: { key: 'all' | CityKey; label: string }[] = [
  { key: 'all', label: 'All Peninsula (22)' },
  { key: 'redwood-shores', label: 'Redwood Shores' },
  { key: 'san-carlos', label: 'San Carlos' },
  { key: 'belmont', label: 'Belmont (Carlmont)' },
  { key: 'burlingame', label: 'Burlingame' },
];

function fmtM(v: number) {
  return `$${(v / 1e6).toFixed(2)}M`;
}

export default function PeninsulaMap({
  targetBudget,
  terrainFilter,
  setTerrainFilter,
  onAskSean,
}: Props) {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const leafletMapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const [cityFilter, setCityFilter] = useState<'all' | CityKey>('all');
  const [onlyWithinBudget, setOnlyWithinBudget] = useState(false);
  const [selectedId, setSelectedId] = useState<string>('sc-74cedar');

  const filtered = useMemo(() => {
    return PENINSULA_COMPS.filter((c) => {
      if (cityFilter !== 'all' && c.city !== cityFilter) return false;
      if (terrainFilter !== 'all' && c.terrain !== terrainFilter) return false;
      if (onlyWithinBudget && c.city !== 'redwood-shores' && c.price > targetBudget + 150_000) {
        return false;
      }
      return true;
    });
  }, [cityFilter, terrainFilter, onlyWithinBudget, targetBudget]);

  // Curated visual showcase homes (3 Flats vs 3 Hills)
  const flatShowcase = useMemo(
    () => PENINSULA_COMPS.filter((c) => ['sc-74cedar', 'bel-2304casabona', 'bur-1324cortez', 'bur-1813ray'].includes(c.id)),
    []
  );
  const hillsShowcase = useMemo(
    () => PENINSULA_COMPS.filter((c) => ['sc-76coronado', 'bel-2547somerset', 'bur-2920hillside', 'bel-1505solana'].includes(c.id)),
    []
  );

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapRef.current || leafletMapRef.current) return;

    const map = L.map(mapRef.current, {
      center: [37.538, -122.305],
      zoom: 12,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles &copy; Esri · Peninsula Market Data &copy; GAEA Realty',
      maxZoom: 18,
    }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    leafletMapRef.current = map;

    return () => {
      map.remove();
      leafletMapRef.current = null;
    };
  }, []);

  // Update pins when filters or selection change
  useEffect(() => {
    const map = leafletMapRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();

    filtered.forEach((comp) => {
      const isSubject = comp.tag === 'subject';
      const isNeighbor = comp.tag === 'neighbor-sale';
      const isSelected = comp.id === selectedId;
      const bg = isSubject ? '#B89352' : isNeighbor ? '#2D6359' : CITY_COLORS[comp.city];
      const border = isSelected ? '#FFFFFF' : comp.terrain === 'hills' ? '#E07A5F' : '#FFFFFF';
      const label = isSubject ? '728' : fmtM(comp.price).replace('$', '');

      const icon = L.divIcon({
        className: 'custom-gaea-pin',
        html: `<div style="
          display:inline-flex;
          align-items:center;
          justify-content:center;
          width:max-content;
          background:${bg};
          color:#FFFFFF;
          border:2px solid ${border};
          border-radius:999px;
          padding:${isSelected ? '4px 10px' : '3px 8px'};
          font-size:${isSelected ? '11.5px' : '10.5px'};
          font-weight:700;
          line-height:1.1;
          white-space:nowrap;
          box-shadow:${isSelected ? '0 0 0 4px rgba(184,147,82,0.45), 0 4px 12px rgba(0,0,0,0.28)' : '0 2px 8px rgba(26,39,41,0.32)'};
          transform:translate(-50%,-50%);
          cursor:pointer;
        ">${isSubject ? '★ 728' : '$' + label}</div>`,
      });

      const marker = L.marker([comp.lat, comp.lng], { icon, zIndexOffset: isSelected ? 1000 : isSubject ? 800 : 100 });
      const ppsf = Math.round(comp.price / comp.sqft).toLocaleString();
      const terrainBadge =
        comp.terrain === 'flat'
          ? '<span style="background:#E6F2EE;color:#1F4D44;padding:2px 6px;border-radius:3px;font-size:10px;font-weight:700;">FLAT LOT</span>'
          : comp.terrain === 'hills'
          ? '<span style="background:#F7EBE7;color:#9A412C;padding:2px 6px;border-radius:3px;font-size:10px;font-weight:700;">HILLS</span>'
          : '<span style="background:#EFE9DC;color:#7C5E2A;padding:2px 6px;border-radius:3px;font-size:10px;font-weight:700;">WATERFRONT</span>';

      marker.bindPopup(`
        <div style="width:265px;background:#FFFFFF;color:#1A2729;overflow:hidden;">
          <div style="position:relative;height:132px;background:#1A2729;overflow:hidden;">
            <img src="${comp.photo}" alt="${comp.address}" style="width:100%;height:100%;object-fit:cover;display:block;" />
            <div style="position:absolute;top:8px;left:8px;">${terrainBadge}</div>
            <div style="position:absolute;bottom:8px;right:8px;background:rgba(26,39,41,0.88);color:#D4B272;padding:2px 7px;border-radius:3px;font-size:11px;font-weight:700;">${fmtM(comp.price)}</div>
          </div>
          <div style="padding:10px 12px;">
            <div style="font-size:10px;letter-spacing:0.12em;text-transform:uppercase;color:#B89352;font-weight:700;">${comp.cityLabel} · ${comp.date}</div>
            <div style="font-weight:700;font-size:13.5px;margin:2px 0;">${comp.address}</div>
            <div style="font-size:11px;color:#6A7476;margin-bottom:6px;">${comp.neighborhood} · ${comp.highSchool}</div>
            <div style="display:flex;justify-content:space-between;border-top:1px solid #EFEAE0;border-bottom:1px solid #EFEAE0;padding:5px 0;margin-bottom:6px;font-size:11px;">
              <span>${comp.beds} bd · ${comp.baths} ba · ${comp.sqft.toLocaleString()} sf</span>
              <span style="color:#9A7638;font-weight:700;">$${ppsf}/sf</span>
            </div>
            <div style="font-size:11px;color:#334042;line-height:1.45;">${comp.note}</div>
          </div>
        </div>
      `);

      marker.on('click', () => {
        setSelectedId(comp.id);
      });

      marker.addTo(layer);
    });
  }, [filtered, selectedId]);

  const handleSelectComp = (comp: CompProperty) => {
    setSelectedId(comp.id);
    if (leafletMapRef.current) {
      leafletMapRef.current.flyTo([comp.lat, comp.lng], 13.5, { duration: 0.6 });
    }
  };

  return (
    <section id="map-explorer" className="py-16 md:py-24 bg-[#F9F7F2] border-t border-[#E6DFD2]">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#B89352] mb-2">
              INTERACTIVE PENINSULA MAP · 22 VERIFIED 2026 CLOSED COMPS WITH PHOTOS
            </p>
            <h2 className="font-serif-editorial text-3xl md:text-4xl font-semibold text-[#1A2729] leading-tight">
              Explore What Your Budget Buys: <span className="italic text-[#B89352]">Flats vs. Hills</span>
            </h2>
            <p className="text-sm md:text-base text-[#5B6668] mt-2 max-w-2xl">
              Click any pin or photo card below to compare real 2026 closings across Redwood Shores, San Carlos,
              Belmont (Carlmont High), and Burlingame — synced live to your budget slider.
            </p>
          </div>
          <div className="text-xs text-[#6B7577] bg-white border border-[#E5DEC9] px-3.5 py-2 rounded-md shrink-0">
            Active Budget Lens: <strong className="text-[#1A2729]">{fmtM(targetBudget)}</strong>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 bg-white border border-[#E5DEC9] p-3.5 rounded-lg">
          <div className="flex flex-wrap gap-1.5">
            {CITY_TABS.map((t) => (
              <button
                key={t.key}
                onClick={() => setCityFilter(t.key)}
                className={`px-3 py-1.5 rounded text-xs font-semibold transition cursor-pointer ${
                  cityFilter === t.key
                    ? 'bg-[#1A2729] text-[#F9F7F2]'
                    : 'bg-[#F3EFE6] text-[#4C585A] hover:bg-[#E7E0D2]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-[#F3EFE6] p-1 rounded">
              <button
                onClick={() => setTerrainFilter('all')}
                className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer ${
                  terrainFilter === 'all' ? 'bg-white text-[#1A2729] shadow-xs' : 'text-[#5B6668]'
                }`}
              >
                All Terrain
              </button>
              <button
                onClick={() => setTerrainFilter('flat')}
                className={`px-2.5 py-1 rounded text-xs font-semibold flex items-center gap-1 cursor-pointer ${
                  terrainFilter === 'flat' ? 'bg-[#2D6359] text-white' : 'text-[#5B6668]'
                }`}
              >
                <Home className="w-3 h-3" /> Flat
              </button>
              <button
                onClick={() => setTerrainFilter('hills')}
                className={`px-2.5 py-1 rounded text-xs font-semibold flex items-center gap-1 cursor-pointer ${
                  terrainFilter === 'hills' ? 'bg-[#B85A43] text-white' : 'text-[#5B6668]'
                }`}
              >
                <Mountain className="w-3 h-3" /> Hills
              </button>
            </div>

            <button
              onClick={() => setOnlyWithinBudget((v) => !v)}
              className={`px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 border transition cursor-pointer ${
                onlyWithinBudget
                  ? 'bg-[#EEF5F3] border-[#2D6359] text-[#1E4A41]'
                  : 'bg-white border-[#DDD5C7] text-[#5B6668] hover:border-[#B89352]'
              }`}
            >
              <Filter className="w-3.5 h-3.5" />
              Within ~{fmtM(targetBudget)}
            </button>
          </div>
        </div>

        {/* Map + Interactive Photo Comp List Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7 bg-white border border-[#E5DEC9] rounded-xl overflow-hidden shadow-xs flex flex-col">
            <div ref={mapRef} className="w-full h-[440px] lg:h-[560px]" />
            <div className="px-4 py-2.5 bg-[#1A2729] text-[#C8D2D4] text-[11px] flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#B89352] inline-block" /> Your Home (728)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2D6359] inline-block" /> San Carlos
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#B89352]/80 border border-white inline-block" /> Belmont
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1A2729] border border-white inline-block" /> Burlingame
                </span>
              </div>
              <span className="text-[#D4B272]">Click any pin for photo &amp; breakdown</span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#E5DEC9] rounded-xl flex flex-col max-h-[600px] overflow-hidden">
            <div className="px-4 py-3 border-b border-[#EFEAE0] flex items-center justify-between bg-[#FAF8F4]">
              <span className="text-xs font-bold tracking-wider uppercase text-[#1A2729]">
                {filtered.length} Verified Properties
              </span>
              <span className="text-[11px] text-[#7A8486]">Click card to fly on map</span>
            </div>
            <div className="overflow-y-auto divide-y divide-[#F1ECE2] flex-1">
              {filtered.map((comp) => {
                const isSel = comp.id === selectedId;
                const ppsf = Math.round(comp.price / comp.sqft);
                const overBudget = comp.city !== 'redwood-shores' && comp.price > targetBudget;
                return (
                  <button
                    key={comp.id}
                    onClick={() => handleSelectComp(comp)}
                    className={`w-full text-left p-3.5 transition cursor-pointer flex gap-3.5 items-start ${
                      isSel ? 'bg-[#F7F2E8] border-l-3 border-l-[#B89352]' : 'hover:bg-[#FAF8F4]'
                    }`}
                  >
                    {/* Real Property Thumbnail */}
                    <div className="w-24 h-20 rounded-md overflow-hidden bg-[#1A2729] shrink-0 relative border border-[#E5DEC9]">
                      <img
                        src={comp.photo}
                        alt={comp.address}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <span
                        className={`absolute bottom-1 left-1 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase ${
                          comp.terrain === 'flat'
                            ? 'bg-[#2D6359]/90 text-white'
                            : comp.terrain === 'hills'
                            ? 'bg-[#B85A43]/90 text-white'
                            : 'bg-[#1A2729]/85 text-[#D4B272]'
                        }`}
                      >
                        {comp.terrain}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-[#B89352] shrink-0" />
                            <span className="font-semibold text-sm text-[#1A2729] truncate">{comp.address}</span>
                          </div>
                          <p className="text-[11px] text-[#6A7476] truncate">
                            {comp.cityLabel} · {comp.neighborhood} · {comp.date}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="font-serif-editorial text-lg font-bold text-[#1A2729] leading-none">
                            {fmtM(comp.price)}
                          </div>
                          <div className="text-[10.5px] font-semibold text-[#9A7638] mt-0.5">
                            ${ppsf.toLocaleString()}/sf
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                        <span className="text-[10.5px] text-[#4C585A] bg-[#F3EFE6] px-1.5 py-0.5 rounded">
                          {comp.beds}bd / {comp.baths}ba · {comp.sqft.toLocaleString()} sf
                        </span>
                        {overBudget && (
                          <span className="text-[10px] text-[#8E5B32] bg-[#FAF0E4] px-1.5 py-0.5 rounded">
                            +{fmtM(comp.price - targetBudget)} above slider
                          </span>
                        )}
                      </div>
                      <p className="text-[11.5px] text-[#556264] mt-1 line-clamp-2 leading-snug">{comp.note}</p>
                      {comp.city !== 'redwood-shores' && (
                        <span
                          role="button"
                          tabIndex={0}
                          onClick={(e) => {
                            e.stopPropagation();
                            onAskSean(
                              `Hi Sean, I like ${comp.address} in ${comp.cityLabel} (${fmtM(comp.price)}, ${comp.terrain}). How often do homes like this come up?`
                            );
                          }}
                          className="inline-block mt-1.5 text-[11px] font-bold text-[#9A7638] hover:text-[#1A2729] underline underline-offset-2"
                        >
                          Ask Sean about this home →
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* VISUAL FLAT VS. HILLS PHOTO GALLERY SHOWCASE */}
        <div className="mt-12">
          <div className="mb-6">
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#B89352] mb-1.5">
              VISUAL REALITY CHECK · WHAT $2.55M – $4.04M ACTUALLY LOOKS LIKE
            </p>
            <h3 className="font-serif-editorial text-2xl md:text-3xl font-semibold text-[#1A2729]">
              Walkable Flats vs. Scenic Hills — Side by Side
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Flats Visual Column */}
            <div className="bg-white border border-[#E5DEC9] rounded-xl p-5">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#EFEAE0]">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] px-2 py-0.5 rounded bg-[#E6F2EE] text-[#1E4B42]">
                    WALKABLE FLATS · LEVEL YARD
                  </span>
                  <h4 className="font-serif-editorial text-xl font-bold text-[#1A2729] mt-1">
                    San Carlos, Belmont &amp; Burlingame Flats
                  </h4>
                </div>
                <span className="text-xs font-semibold text-[#2D6359]">$3.31M – $4.04M</span>
              </div>
              <div className="grid grid-cols-2 gap-3.5">
                {flatShowcase.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectComp(c)}
                    className="text-left rounded-lg overflow-hidden border border-[#E6DFD2] bg-[#F9F7F2] hover:border-[#B89352] transition group cursor-pointer"
                  >
                    <div className="relative h-32 overflow-hidden bg-[#1A2729]">
                      <img
                        src={c.photo}
                        alt={c.address}
                        className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <span className="absolute bottom-2 right-2 bg-[#1A2729]/88 text-[#D4B272] text-[11px] font-bold px-2 py-0.5 rounded">
                        {fmtM(c.price)}
                      </span>
                    </div>
                    <div className="p-2.5">
                      <div className="font-semibold text-xs text-[#1A2729] truncate">{c.address}</div>
                      <div className="text-[10.5px] text-[#6A7476] truncate">{c.cityLabel} · {c.neighborhood}</div>
                      <div className="text-[10.5px] font-semibold text-[#2D6359] mt-1">
                        {c.beds}bd · {c.sqft.toLocaleString()} sf · ${Math.round(c.price / c.sqft).toLocaleString()}/sf
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Hills Visual Column */}
            <div className="bg-white border border-[#E5DEC9] rounded-xl p-5">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#EFEAE0]">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] px-2 py-0.5 rounded bg-[#F7EBE7] text-[#9A412C]">
                    HILLSIDE VALUE · VIEWS &amp; SPACE
                  </span>
                  <h4 className="font-serif-editorial text-xl font-bold text-[#1A2729] mt-1">
                    San Carlos, Belmont &amp; Burlingame Hills
                  </h4>
                </div>
                <span className="text-xs font-semibold text-[#B85A43]">$2.55M – $3.75M</span>
              </div>
              <div className="grid grid-cols-2 gap-3.5">
                {hillsShowcase.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectComp(c)}
                    className="text-left rounded-lg overflow-hidden border border-[#E6DFD2] bg-[#F9F7F2] hover:border-[#B89352] transition group cursor-pointer"
                  >
                    <div className="relative h-32 overflow-hidden bg-[#1A2729]">
                      <img
                        src={c.photo}
                        alt={c.address}
                        className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <span className="absolute bottom-2 right-2 bg-[#1A2729]/88 text-[#D4B272] text-[11px] font-bold px-2 py-0.5 rounded">
                        {fmtM(c.price)}
                      </span>
                    </div>
                    <div className="p-2.5">
                      <div className="font-semibold text-xs text-[#1A2729] truncate">{c.address}</div>
                      <div className="text-[10.5px] text-[#6A7476] truncate">{c.cityLabel} · {c.neighborhood}</div>
                      <div className="text-[10.5px] font-semibold text-[#9A412C] mt-1">
                        {c.beds}bd · {c.sqft.toLocaleString()} sf · ${Math.round(c.price / c.sqft).toLocaleString()}/sf
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Flat vs. Hills Trade-Off Matrix */}
          <div className="bg-white border border-[#E5DEC9] rounded-xl overflow-hidden">
            <div className="px-6 py-4 bg-[#1A2729] text-white flex flex-col md:flex-row md:items-center justify-between gap-2">
              <div>
                <p className="text-[10.5px] tracking-[0.2em] uppercase text-[#D4B272] font-semibold">
                  PENINSULA HILLSIDE DISCOUNT · STRUCTURAL FACTORS
                </p>
                <h3 className="font-serif-editorial text-2xl font-semibold mt-0.5">
                  Why Hillside Homes Trade 12%–22% Below Comparable Flats
                </h3>
              </div>
              <span className="text-xs text-[#C7D2D4] max-w-sm">
                In San Carlos, Belmont &amp; Burlingame, terrain is the #1 price lever alongside school boundaries.
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#F2EDE3] text-[#4C585A] text-[11px] uppercase tracking-wider">
                    <th className="py-3 px-5 font-semibold w-1/4">Factor</th>
                    <th className="py-3 px-5 font-semibold w-[37.5%] text-[#1F4E45]">
                      Flat Neighborhoods (White Oaks, Easton, Ray Park)
                    </th>
                    <th className="py-3 px-5 font-semibold w-[37.5%] text-[#9A412C]">
                      Hillsides (San Carlos Hills, Hallmark, Burlingame Hills)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEAE0]">
                  {FLAT_VS_HILLS_FACTORS.map((row) => (
                    <tr key={row.dimension} className="hover:bg-[#FAF8F4]">
                      <td className="py-3.5 px-5 font-semibold text-[#1A2729]">{row.dimension}</td>
                      <td className="py-3.5 px-5 text-[#364244]">{row.flat}</td>
                      <td className="py-3.5 px-5 text-[#364244]">{row.hills}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-3.5 bg-[#EEF4F2] border-t border-[#D6E5E0] flex items-start gap-2.5 text-xs text-[#1E453D]">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#2D6359]" />
              <p>
                <strong>Burlingame Budget Reality:</strong> At ~$3.5M, San Carlos &amp; Belmont (Carlmont High) offer
                strong 4-bedroom options in both gentle flats and hills. In <strong>Burlingame</strong>, while occasional
                winter deals like 1324 Cortez Ave ($3.31M, Dec 2026) appear, most turnkey flat 4-bedroom homes
                (2,100–2,600 sf) trade in the <strong>$3.65M–$4.20M+</strong> band — knowing your comfort ceiling helps us
                curate the sharpest tours right away.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
