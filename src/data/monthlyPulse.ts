export interface MonthlySnapshot {
  month: string;
  estLow: number;
  estHigh: number;
  midpoint: number;
  catalyst: string;
}

export const MONTHLY_PULSE_META = {
  editionNumber: '01',
  currentMonth: 'December 2026',
  nextUpdateDate: 'January 15, 2027',
  cadence: 'Updated on the 15th of every month',
  statusLabel: 'Balanced Market · Buyer Leverage Window',
};

export const NEWPORT_EQUITY_HISTORY: MonthlySnapshot[] = [
  {
    month: 'Apr 2023',
    estLow: 2_250_000,
    estHigh: 2_250_000,
    midpoint: 2_250_000,
    catalyst: 'Original purchase price at 728 Newport Cir ($1,490/sf)',
  },
  {
    month: 'May 2026',
    estLow: 2_180_000,
    estHigh: 2_280_000,
    midpoint: 2_230_000,
    catalyst: '716 Newport Cir (1,510 sf lagoon) closed at $2.20M',
  },
  {
    month: 'Sep 2026',
    estLow: 2_320_000,
    estHigh: 2_440_000,
    midpoint: 2_380_000,
    catalyst: '860 Newport Cir (same 1,510 sf plan) jumped to $2.40M',
  },
  {
    month: 'Dec 2026',
    estLow: 2_350_000,
    estHigh: 2_480_000,
    midpoint: 2_420_000,
    catalyst: 'Neighbor 742 Newport Cir (4bd/1,890 sf) closed $2.80M; strong spring setup',
  },
];

export const MARKET_PULSE_CITIES = [
  {
    city: 'Redwood Shores (94065)',
    role: 'Sell Side',
    sfhRange: '$2.20M – $2.80M',
    avgDom: '14–17 days',
    yoyTrend: '+6.0% YoY',
    read: 'Steady demand; top presentation beats plain comps by $100K–$150K.',
  },
  {
    city: 'San Carlos (Carlmont)',
    role: 'Target Buy',
    sfhRange: '$2.6M Hills · $3.3M–$4.0M Flats',
    avgDom: '12 days',
    yoyTrend: '+8.6% YoY',
    read: 'White Oaks flats command a sharp premium; hills open strong 4bd value.',
  },
  {
    city: 'Belmont (Carlmont)',
    role: 'Target Buy',
    sfhRange: '$2.9M–$3.65M (4bd)',
    avgDom: '14 days',
    yoyTrend: '+4.3% YoY',
    read: 'Best square-footage-per-dollar inside the Carlmont High boundary.',
  },
  {
    city: 'Burlingame (94010)',
    role: 'Stretch Target',
    sfhRange: '$3.3M–$4.2M+ (4bd)',
    avgDom: '14 days',
    yoyTrend: '+15.0% YoY',
    read: 'Easton flats occasionally dip near $3.3M–$3.65M in winter; prime turnkey runs $3.8M–$4.2M+.',
  },
];

export const MONTHLY_RHYTHM_STEPS = [
  {
    step: '01',
    title: 'Monthly 728 Newport Cir Valuation Refresh',
    desc: 'Every 15th of the month, I update your live equity range with any new Beacon Shores / Newport Cir sales, pending listings, and active competition.',
  },
  {
    step: '02',
    title: '3–5 Curated Target Comps & Off-Market Previews',
    desc: 'Hand-picked 4bd (1,800+ sf) closings and quiet pocket listings in San Carlos, Belmont (Carlmont), and Burlingame — tagged Flat vs. Hills so you build market instinct effortlessly.',
  },
  {
    step: '03',
    title: 'Move-Up Spread & Rate Recalibration',
    desc: 'We track the real dollar gap between your likely Redwood Shores sale price and your target home — alerting you the moment the spread compresses in your favor.',
  },
  {
    step: '04',
    title: '2-Minute Monthly Pulse Check-In',
    desc: 'One quick reply each month — "Still Watching", "Let’s Tour 2 Homes", or "Ready to Prep" — keeps your roadmap live with zero pressure.',
  },
];
