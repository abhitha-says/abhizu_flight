export interface Airport {
  code: string;
  city: string;
  name: string;
  state: string;
}

export const INDIAN_AIRPORTS: Airport[] = [
  { code: "BLR", city: "Bengaluru",    name: "Kempegowda International",      state: "Karnataka" },
  { code: "DEL", city: "Delhi",        name: "Indira Gandhi International",   state: "Delhi" },
  { code: "BOM", city: "Mumbai",       name: "Chhatrapati Shivaji Maharaj",   state: "Maharashtra" },
  { code: "MAA", city: "Chennai",      name: "Chennai International",         state: "Tamil Nadu" },
  { code: "CCU", city: "Kolkata",      name: "Netaji Subhas Chandra Bose",    state: "West Bengal" },
  { code: "HYD", city: "Hyderabad",    name: "Rajiv Gandhi International",    state: "Telangana" },
  { code: "AMD", city: "Ahmedabad",    name: "Sardar Vallabhbhai Patel",      state: "Gujarat" },
  { code: "PNQ", city: "Pune",         name: "Pune International",            state: "Maharashtra" },
  { code: "COK", city: "Kochi",        name: "Cochin International",          state: "Kerala" },
  { code: "GOI", city: "Goa",          name: "Goa International (Dabolim)",   state: "Goa" },
  { code: "JAI", city: "Jaipur",       name: "Jaipur International",          state: "Rajasthan" },
  { code: "LKO", city: "Lucknow",      name: "Chaudhary Charan Singh",        state: "Uttar Pradesh" },
  { code: "PAT", city: "Patna",        name: "Jay Prakash Narayan",           state: "Bihar" },
  { code: "BBI", city: "Bhubaneswar",  name: "Biju Patnaik International",    state: "Odisha" },
  { code: "VNS", city: "Varanasi",     name: "Lal Bahadur Shastri",           state: "Uttar Pradesh" },
  { code: "DED", city: "Dehradun",     name: "Jolly Grant Airport",           state: "Uttarakhand" },
  { code: "TRV", city: "Thiruvananthapuram", name: "Trivandrum International",state: "Kerala" },
  { code: "IXC", city: "Chandigarh",   name: "Chandigarh Airport",            state: "Punjab" },
  { code: "GAU", city: "Guwahati",     name: "Lokpriya Gopinath Bordoloi",    state: "Assam" },
  { code: "SXR", city: "Srinagar",     name: "Sheikh ul-Alam Airport",        state: "J&K" },
  { code: "NAG", city: "Nagpur",       name: "Dr Babasaheb Ambedkar",         state: "Maharashtra" },
  { code: "IDR", city: "Indore",       name: "Devi Ahilya Bai Holkar",        state: "Madhya Pradesh" },
  { code: "IXM", city: "Madurai",      name: "Madurai Airport",               state: "Tamil Nadu" },
  { code: "TIR", city: "Tirupati",     name: "Tirupati Airport",              state: "Andhra Pradesh" },
  { code: "RAJ", city: "Rajkot",       name: "Rajkot Airport",                state: "Gujarat" },
  { code: "SAG", city: "Shirdi",       name: "Shirdi Airport",                state: "Maharashtra" },
  { code: "AGR", city: "Agra",         name: "Agra Airport (Kheria)",         state: "Uttar Pradesh" },
  { code: "KQH", city: "Kishangarh",   name: "Kishangarh Airport (Ajmer)",    state: "Rajasthan" },
  { code: "AYJ", city: "Ayodhya",      name: "Maharishi Valmiki Airport",     state: "Uttar Pradesh" },
  { code: "IXU", city: "Aurangabad",   name: "Aurangabad Airport",            state: "Maharashtra" },
  { code: "JGA", city: "Jamnagar",     name: "Jamnagar Airport",              state: "Gujarat" },
];

/** Distance matrix (km) between key airport pairs — used for cost scaling */
const DISTANCES: Record<string, number> = {
  "BLR-VNS": 1750, "BLR-DEL": 1740, "BLR-BOM": 980,  "BLR-MAA": 330,
  "BLR-HYD": 570,  "BLR-DED": 2060, "BLR-AYJ": 1900, "BLR-TIR": 290,
  "BLR-SAG": 1050, "BLR-AGR": 1700, "BLR-KQH": 1600,
  "DEL-VNS": 820,  "DEL-BOM": 1420, "DEL-DED": 300,  "DEL-AYJ": 670,
  "DEL-TIR": 2100, "DEL-SAG": 1370, "DEL-AGR": 200,  "DEL-KQH": 390,
  "BOM-VNS": 1400, "BOM-DED": 1450, "BOM-SAG": 240,  "BOM-KQH": 1020,
  "BOM-TIR": 1600, "BOM-AGR": 1170,
  "MAA-VNS": 1770, "MAA-TIR": 140,
  "CCU-VNS": 680,  "CCU-DED": 1260,
};

/**
 * Returns distance in km between two airport codes.
 * Falls back to a reasonable default if the pair is unknown.
 */
export function getDistance(from: string, to: string): number {
  const key = `${from}-${to}`;
  const reverseKey = `${to}-${from}`;
  return DISTANCES[key] ?? DISTANCES[reverseKey] ?? 1200;
}

/**
 * Returns a per-km base cost factor (₹/km).
 * Shorter routes are proportionally more expensive per km.
 */
export function distanceBasedPrice(from: string, to: string): number {
  const km = getDistance(from, to);
  // Base fare formula: ₹3.5/km + ₹800 taxes/fees, minimum ₹1800
  return Math.max(1800, Math.round(km * 3.5 + 800));
}
