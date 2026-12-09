import citiesRaw from "@/data/cities.json";

export interface CityHealthData {
  slug: string;
  name: string;
  aliases: string[];
  state: string;
  samplePincode: string;
  pincodePrefixes: string[];
  tdsPpm: number;
  waterSource: string;
  monthlyAqi: number[];
  verdict: string;
  waterNote: string;
  airNote: string;
}

export type TdsBandKey = "good" | "hard" | "unsafe";

export interface TdsBandInfo {
  key: TdsBandKey;
  label: string;
  rangeText: string;
  badgeBg: string;
  badgeText: string;
  ringColor: string;
  barColor: string;
  hex: string;
  shortExplain: string;
}

export interface ProductRecommendation {
  band: TdsBandKey;
  reason: string;
  smartPlan: {
    name: string;
    pricePerMonth: string;
    highlight: string;
    specs: string[];
  };
  buyOption: {
    name: string;
    price: string;
    tech: string;
    specs: string[];
  };
  airAddon?: {
    name: string;
    reason: string;
    badge: string;
  };
}

export interface PinLookupResult {
  pincode: string;
  locality: string;
  cityName: string;
  state: string;
  matchedCitySlug: string | null;
  tdsPpm: number;
  waterSource: string;
  monthlyAqi: number[];
  currentAqi: number;
  aqiSource: "live-waqi" | "indicative-json";
  verdict: string;
  waterNote: string;
  airNote: string;
  isRegionalEstimate: boolean;
}

export const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export const CITIES: CityHealthData[] = citiesRaw as CityHealthData[];

export function getCityBySlug(slug: string): CityHealthData | undefined {
  return CITIES.find((c) => c.slug === slug.toLowerCase());
}

export function getTdsBand(tds: number): TdsBandInfo {
  if (tds < 300) {
    return {
      key: "good",
      label: "Good",
      rangeText: "Under 300 ppm",
      badgeBg: "bg-emerald-50 border-emerald-200",
      badgeText: "text-emerald-700",
      ringColor: "ring-emerald-200",
      barColor: "bg-emerald-500",
      hex: "#10B981",
      shortExplain: "Low dissolved solids — pleasant taste, preserves natural minerals.",
    };
  }
  if (tds <= 600) {
    return {
      key: "hard",
      label: "Hard",
      rangeText: "300–600 ppm",
      badgeBg: "bg-amber-50 border-amber-200",
      badgeText: "text-amber-700",
      ringColor: "ring-amber-200",
      barColor: "bg-amber-500",
      hex: "#F59E0B",
      shortExplain: "Moderately hard water — causes kettle scaling & flat taste without RO.",
    };
  }
  return {
    key: "unsafe",
    label: "Unsafe",
    rangeText: "600+ ppm",
    badgeBg: "bg-rose-50 border-rose-200",
    badgeText: "text-rose-700",
    ringColor: "ring-rose-200",
    barColor: "bg-rose-500",
    hex: "#EF4444",
    shortExplain: "High dissolved salts & hardness — unsafe for direct drinking without RO.",
  };
}

export function getAqiCategory(aqi: number): {
  label: string;
  colorClass: string;
  bgClass: string;
  hex: string;
} {
  if (aqi <= 50) {
    return { label: "Good", colorClass: "text-emerald-700", bgClass: "bg-emerald-50", hex: "#10B981" };
  }
  if (aqi <= 100) {
    return { label: "Satisfactory", colorClass: "text-teal-700", bgClass: "bg-teal-50", hex: "#14B8A6" };
  }
  if (aqi <= 200) {
    return { label: "Moderate", colorClass: "text-amber-700", bgClass: "bg-amber-50", hex: "#F59E0B" };
  }
  if (aqi <= 300) {
    return { label: "Poor", colorClass: "text-orange-700", bgClass: "bg-orange-50", hex: "#F97316" };
  }
  if (aqi <= 400) {
    return { label: "Very Poor", colorClass: "text-rose-700", bgClass: "bg-rose-50", hex: "#EF4444" };
  }
  return { label: "Severe", colorClass: "text-red-800", bgClass: "bg-red-100", hex: "#B91C1C" };
}

export function getRecommendation(tds: number, peakAqi: number): ProductRecommendation {
  const airAddon =
    peakAqi >= 200
      ? {
          name: "Livpure Fresh O2 True HEPA Air Purifier",
          reason: `Seasonal AQI peaks at ${peakAqi} in your area — True HEPA H13 filtration removes 99.97% of PM2.5 indoors.`,
          badge: "High-AQI Add-On",
        }
      : undefined;

  if (tds < 300) {
    return {
      band: "good",
      reason:
        "Under 300 ppm TDS doesn't need heavy RO stripping — UV+UF eliminates 99.9% of microbes while keeping natural minerals intact.",
      smartPlan: {
        name: "Livpure Smart Zinger Lite",
        pricePerMonth: "₹399/mo",
        highlight: "Zero maintenance & free filter changes",
        specs: ["UV + UF + Taste Enhancer", "Smart App Usage Tracking", "Free Installation & Relocation"],
      },
      buyOption: {
        name: "Livpure Glo Star UV+UF",
        price: "₹8,999",
        tech: "UV + UF + Ultrafiltration",
        specs: ["Zero water wastage", "7L Storage Tank", "Ideal for municipal water (<300 ppm)"],
      },
      airAddon,
    };
  }

  if (tds <= 600) {
    return {
      band: "hard",
      reason:
        "Hard water (300–600 ppm) needs balanced RO + Mineraliser to remove excess salts without stripping healthy calcium and magnesium.",
      smartPlan: {
        name: "Livpure Smart Bolt+ Copper",
        pricePerMonth: "₹449/mo",
        highlight: "Most popular for urban apartments",
        specs: ["RO + UV + Copper + Mineraliser", "Free Periodic Filter Replacements", "Zero AMC Worries"],
      },
      buyOption: {
        name: "Livpure Zinger Copper Hot",
        price: "₹16,499",
        tech: "RO + UV + UF + Copper",
        specs: ["Up to 70% water recovery", "In-tank UV sterilisation", "Hot & ambient dispensing"],
      },
      airAddon,
    };
  }

  return {
    band: "unsafe",
    reason:
      "600+ ppm groundwater requires high-rejection multi-stage RO and frequent membrane care — Livpure Smart covers every filter change free.",
    smartPlan: {
      name: "Livpure Smart Envy+ High-TDS",
      pricePerMonth: "₹549/mo",
      highlight: "Best value for 600+ ppm borewell water",
      specs: ["High-TDS RO + UV + UF + Alkaline", "Unlimited Free Membrane & Filter Changes", "IoT Water Quality Alerts"],
    },
    buyOption: {
      name: "Livpure Allura Premia",
      price: "₹21,999",
      tech: "High-Recovery RO + UV + Alkaline",
      specs: ["Handles up to 2,000 ppm TDS", "Alkaline pH + Copper infusion", "30-month free service shield"],
    },
    airAddon,
  };
}

function normalize(str: string): string {
  return str.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

function findCityByText(candidates: string[]): CityHealthData | undefined {
  const normalizedCandidates = candidates.map(normalize).filter(Boolean);
  for (const city of CITIES) {
    const names = [normalize(city.name), ...city.aliases.map(normalize)];
    for (const candidate of normalizedCandidates) {
      if (names.some((n) => candidate === n || candidate.includes(n) || n.includes(candidate))) {
        return city;
      }
    }
  }
  return undefined;
}

function findCityByPincodePrefix(pincode: string): CityHealthData | undefined {
  // Prefer longer prefix match first (e.g. 2013 for Noida before 2010 for Ghaziabad)
  let bestMatch: { city: CityHealthData; length: number } | undefined;
  for (const city of CITIES) {
    for (const prefix of city.pincodePrefixes) {
      if (pincode.startsWith(prefix)) {
        if (!bestMatch || prefix.length > bestMatch.length) {
          bestMatch = { city, length: prefix.length };
        }
      }
    }
  }
  return bestMatch?.city;
}

function getDeterministicOffset(pincode: string): number {
  const tail = parseInt(pincode.slice(-2), 10) || 0;
  // Subtle +/- 28 ppm pin-code micro-variation so adjacent pin codes feel realistic
  return ((tail % 15) - 7) * 4;
}

function buildFallbackRegionalProfile(
  pincode: string,
  locality: string,
  district: string,
  state: string
): PinLookupResult {
  // Deterministic plausible regional profile for Indian pin codes outside the 30 major cities
  const firstDigit = parseInt(pincode[0], 10) || 4;
  const baseTdsByZone: Record<number, number> = {
    1: 640, // North (Delhi/HR/PB/HP/JK)
    2: 580, // UP / UK
    3: 690, // RJ / GJ
    4: 330, // MH / MP / CG
    5: 470, // AP / TS / KA
    6: 390, // TN / KL
    7: 420, // WB / OD / NE
    8: 510, // BR / JH
  };
  const baseAqiByZone: Record<number, number[]> = {
    1: [245, 190, 148, 138, 146, 122, 82, 78, 98, 195, 275, 260],
    2: [255, 198, 152, 142, 150, 120, 80, 76, 96, 198, 282, 270],
    3: [182, 158, 140, 138, 146, 114, 78, 74, 90, 148, 192, 194],
    4: [146, 132, 118, 110, 100, 74, 58, 60, 72, 114, 144, 150],
    5: [124, 116, 110, 102, 90, 68, 60, 62, 70, 96, 118, 126],
    6: [102, 96, 90, 84, 76, 62, 56, 58, 64, 80, 96, 104],
    7: [194, 162, 132, 106, 88, 68, 58, 60, 72, 128, 178, 202],
    8: [238, 188, 148, 136, 130, 102, 72, 70, 88, 182, 252, 246],
  };

  const tdsPpm = Math.max(90, (baseTdsByZone[firstDigit] ?? 450) + getDeterministicOffset(pincode));
  const monthlyAqi = baseAqiByZone[firstDigit] ?? baseAqiByZone[4];
  const currentMonth = new Date().getMonth();
  const band = getTdsBand(tdsPpm);

  return {
    pincode,
    locality,
    cityName: district,
    state,
    matchedCitySlug: null,
    tdsPpm,
    waterSource: "Regional municipal & groundwater blend",
    monthlyAqi,
    currentAqi: monthlyAqi[currentMonth],
    aqiSource: "indicative-json",
    verdict: `Indicative regional water TDS around ${district} is ~${tdsPpm} ppm (${band.label.toLowerCase()}). Book a free doorstep TDS test for an exact reading at your tap.`,
    waterNote: band.shortExplain,
    airNote: "Seasonal AQI follows regional monsoon and winter trends.",
    isRegionalEstimate: true,
  };
}

async function fetchLiveWaqi(cityName: string): Promise<number | null> {
  const token = process.env.NEXT_PUBLIC_WAQI_TOKEN?.trim();
  if (!token) return null;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(
      `https://api.waqi.info/feed/${encodeURIComponent(cityName)}/?token=${encodeURIComponent(token)}`,
      { signal: controller.signal }
    );
    clearTimeout(timer);
    if (!res.ok) return null;
    const json = await res.json();
    if (json?.status === "ok" && typeof json?.data?.aqi === "number" && Number.isFinite(json.data.aqi)) {
      return Math.round(json.data.aqi);
    }
  } catch {
    return null;
  }
  return null;
}

export async function lookupPincode(rawPincode: string): Promise<{
  result?: PinLookupResult;
  error?: string;
}> {
  const pincode = rawPincode.replace(/\D/g, "").slice(0, 6);
  if (!/^[1-9][0-9]{5}$/.test(pincode)) {
    return { error: "Please enter a valid 6-digit Indian pin code (e.g. 122001)." };
  }

  let locality = "";
  let district = "";
  let state = "";
  let region = "";
  let indiaPostMatched = false;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(`https://api.postalpincode.in/pincode/${pincode}`, {
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (res.ok) {
      const payload = await res.json();
      const first = Array.isArray(payload) ? payload[0] : null;
      if (first?.Status === "Success" && Array.isArray(first.PostOffice) && first.PostOffice.length > 0) {
        const po = first.PostOffice[0];
        locality = po.Name || po.Block || "";
        district = po.District || po.Division || "";
        state = po.State || "";
        region = po.Region || "";
        indiaPostMatched = true;
      } else if (first?.Status === "Error") {
        // Check if our local prefix map knows it before returning not found
        const localFallback = findCityByPincodePrefix(pincode);
        if (!localFallback) {
          return { error: `Pin code ${pincode} was not found in India Post records. Double-check the 6 digits.` };
        }
      }
    }
  } catch {
    // Graceful fallback if India Post API is slow or unreachable
  }

  const matchedCity =
    findCityByText([district, locality, region]) || findCityByPincodePrefix(pincode);

  if (matchedCity) {
    const currentMonth = new Date().getMonth();
    const monthlyAqi = [...matchedCity.monthlyAqi];
    const liveAqi = await fetchLiveWaqi(matchedCity.name);
    let aqiSource: "live-waqi" | "indicative-json" = "indicative-json";
    if (liveAqi !== null) {
      monthlyAqi[currentMonth] = liveAqi;
      aqiSource = "live-waqi";
    }

    const adjustedTds = Math.max(60, matchedCity.tdsPpm + getDeterministicOffset(pincode));

    return {
      result: {
        pincode,
        locality: locality || matchedCity.name,
        cityName: matchedCity.name,
        state: state || matchedCity.state,
        matchedCitySlug: matchedCity.slug,
        tdsPpm: adjustedTds,
        waterSource: matchedCity.waterSource,
        monthlyAqi,
        currentAqi: monthlyAqi[currentMonth],
        aqiSource,
        verdict: matchedCity.verdict,
        waterNote: matchedCity.waterNote,
        airNote: matchedCity.airNote,
        isRegionalEstimate: false,
      },
    };
  }

  if (indiaPostMatched) {
    const regional = buildFallbackRegionalProfile(
      pincode,
      locality || district,
      district || "Your Area",
      state || "India"
    );
    const liveAqi = await fetchLiveWaqi(regional.cityName);
    if (liveAqi !== null) {
      const m = new Date().getMonth();
      regional.monthlyAqi = [...regional.monthlyAqi];
      regional.monthlyAqi[m] = liveAqi;
      regional.currentAqi = liveAqi;
      regional.aqiSource = "live-waqi";
    }
    return { result: regional };
  }

  return {
    error: "Couldn't reach India Post right now. Try a major city pin code like 122001 (Gurgaon) or 560001 (Bengaluru).",
  };
}

export function cityToPinResult(city: CityHealthData): PinLookupResult {
  const currentMonth = new Date().getMonth();
  return {
    pincode: city.samplePincode,
    locality: city.name,
    cityName: city.name,
    state: city.state,
    matchedCitySlug: city.slug,
    tdsPpm: city.tdsPpm,
    waterSource: city.waterSource,
    monthlyAqi: [...city.monthlyAqi],
    currentAqi: city.monthlyAqi[currentMonth],
    aqiSource: "indicative-json",
    verdict: city.verdict,
    waterNote: city.waterNote,
    airNote: city.airNote,
    isRegionalEstimate: false,
  };
}
