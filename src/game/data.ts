import dosaUrl from "../assets/food_dosa.webp";
import idliUrl from "../assets/food_idli.webp";
import coffeeUrl from "../assets/food_coffee.webp";
import maggiUrl from "../assets/food_maggi.webp";
import omeletteUrl from "../assets/food_omelette.webp";
import parottaUrl from "../assets/food_parotta.webp";
import dogUrl from "../assets/dog_chef.webp";
import type {
  BoosterDef,
  BoosterId,
  DailyMission,
  DayTheme,
  Ingredient,
  NeighbourDef,
  OutfitDef,
  OutfitId,
  Recipe,
  StationId,
  StationMeta,
  StoreProduct,
  StreakReward,
  UpgradeDef,
  Upgrades,
  VenueDef,
  VenueId,
} from "./types";

export const DOG_IMG = dogUrl;

export const DISH_IMG: Record<string, string> = {
  dosa: dosaUrl,
  idli: idliUrl,
  coffee: coffeeUrl,
  maggi: maggiUrl,
  omelette: omeletteUrl,
  parotta: parottaUrl,
};

export const INGREDIENTS: Ingredient[] = [
  { id: "batter", name: "Batter", emoji: "🥣", color: "#ffe3a3", hotkey: "1" },
  { id: "decoction", name: "Coffee", emoji: "🫖", color: "#d9a066", hotkey: "2" },
  { id: "milk", name: "Milk", emoji: "🥛", color: "#ffffff", hotkey: "3" },
  { id: "noodles", name: "Noodles", emoji: "🍝", color: "#ffd166", hotkey: "4" },
  { id: "egg", name: "Egg", emoji: "🥚", color: "#fff1d6", hotkey: "5" },
  { id: "dough", name: "Dough", emoji: "🍞", color: "#f4c48a", hotkey: "6" },
];

export const RECIPES: Recipe[] = [
  {
    id: "dosa",
    name: "Dosa",
    ingredients: ["batter"],
    station: "tawa",
    cook: 4,
    price: 40,
    unlockDay: 1,
    color: "#ffb703",
    note: "Crispy roast on the hot tawa!",
  },
  {
    id: "idli",
    name: "Idli",
    ingredients: ["batter"],
    station: "steamer",
    cook: 5,
    price: 35,
    unlockDay: 1,
    color: "#ffffff",
    note: "Soft clouds with chutney!",
  },
  {
    id: "coffee",
    name: "Filter Coffee",
    ingredients: ["decoction", "milk"],
    station: "pot",
    cook: 3.5,
    price: 45,
    unlockDay: 1,
    color: "#c97b3f",
    note: "2-step brass davara special!",
  },
  {
    id: "maggi",
    name: "Maggi",
    ingredients: ["noodles"],
    station: "pot",
    cook: 4.5,
    price: 55,
    unlockDay: 2,
    color: "#ff8fab",
    note: "Evening hostel favourite!",
  },
  {
    id: "omelette",
    name: "Omelette",
    ingredients: ["egg"],
    station: "pan",
    cook: 3,
    price: 40,
    unlockDay: 2,
    color: "#ffd166",
    note: "Fastest sizzle in the house!",
  },
  {
    id: "parotta",
    name: "Parotta",
    ingredients: ["dough"],
    station: "tawa",
    cook: 5,
    price: 60,
    unlockDay: 3,
    color: "#f4a261",
    note: "Flaky layers with salna!",
  },
];

export const STATIONS: StationMeta[] = [
  { id: "tawa", name: "Tawa", emoji: "🔥", unlockDay: 1, color: "#3a3a3a", hotkey: "Q" },
  { id: "steamer", name: "Steamer", emoji: "♨️", unlockDay: 1, color: "#8ecae6", hotkey: "W" },
  { id: "pot", name: "Pot", emoji: "🍲", unlockDay: 1, color: "#e63946", hotkey: "E" },
  { id: "pan", name: "Pan", emoji: "🥘", unlockDay: 2, color: "#2a9d4a", hotkey: "R" },
];

export const NEIGHBOURS: NeighbourDef[] = [
  { name: "Aunty", face: "👩🏽", quote: "Hot-ah kodu da!" },
  { name: "Auto Anna", face: "🧔🏽", quote: "Meter off, hungry!" },
  { name: "Watchman", face: "👮🏽", quote: "Night shift mudinjadhu!" },
  { name: "College Paiyan", face: "🧑🏽‍🎓", quote: "Broke but starving!" },
  { name: "Paatti", face: "👵🏽", quote: "Nalla roast pannu kanna" },
  { name: "Mama", face: "👨🏽", quote: "Extra chutney venum!" },
  { name: "School Ponnu", face: "👧🏽", quote: "Bus varudhu, seekiram!" },
  { name: "Thatha", face: "👴🏽", quote: "Strong coffee podu!" },
  { name: "Akka", face: "👩🏽‍💼", quote: "Standup in 5 mins!" },
  { name: "Cycle Anna", face: "🚴🏽", quote: "Morning round done!" },
  { name: "Cricket Bhai", face: "🏏", quote: "Match break order!" },
  { name: "Techie Bro", face: "💻", quote: "Deploying on empty stomach" },
];

export const VIP_NEIGHBOURS: NeighbourDef[] = [
  { name: "Food Vlogger", face: "🤩", isVip: true, quote: "Reel podren, semma-va kodu!" },
  { name: "Periyamma", face: "👑", isVip: true, quote: "Double tip if tasty!" },
  { name: "Cinema Dir", face: "🎬", isVip: true, quote: "Shooting break order!" },
];

export const PRAISE = [
  "Super Makkale!",
  "Semma taste!",
  "Aiyo, super!",
  "Nandri da!",
  "Vera level!",
  "Mass cooking!",
  "Sema hot-u!",
];

export const DOG_SERVE_QUOTES = [
  "Indhaanga!",
  "Saptu sollunga!",
  "Hot & crispy!",
  "Mass service!",
  "Next yaaru?",
];

export const DAY_THEMES: DayTheme[] = [
  { day: 1, title: "Morning Tiffin", subtitle: "Dosa, Idli & Filter Coffee", emoji: "🌅", duration: 90 },
  { day: 2, title: "Evening Snacks", subtitle: "Maggi & Omelette join the pan!", emoji: "🌇", duration: 90 },
  { day: 3, title: "Madurai Parotta Night", subtitle: "Flaky Parotta unlocks on Tawa!", emoji: "🌙", duration: 90 },
  { day: 4, title: "Sunday Rush", subtitle: "Neighbours double-parked outside!", emoji: "🛵", duration: 95 },
  { day: 5, title: "Thiruvizha Festival", subtitle: "Maximum crowd, maximum tips!", emoji: "🎉", duration: 100 },
];

/* Rebalanced 5-level upgrades for richer mid/late-game progression */
export const UPGRADE_DEFS: UpgradeDef[] = [
  {
    key: "fastCook",
    name: "High-Flame Burner",
    tanglish: "Seekiram cook aagum!",
    emoji: "🔥",
    maxLevel: 5,
    costs: [180, 380, 720, 1250, 2100],
    effectLabel: (lvl) => (lvl === 0 ? "Normal speed" : `${lvl * 11}% faster cooking`),
  },
  {
    key: "burnGuard",
    name: "Brass Hotbox",
    tanglish: "Burn aagaama kaakkum!",
    emoji: "🛡️",
    maxLevel: 5,
    costs: [150, 320, 620, 1100, 1850],
    effectLabel: (lvl) => `${(7 + lvl * 1.5).toFixed(1).replace(/\.0$/, "")}s before burn`,
  },
  {
    key: "tipCharm",
    name: "Smiling Welcome",
    tanglish: "Extra tip guaranteed!",
    emoji: "🪙",
    maxLevel: 5,
    costs: [200, 420, 800, 1400, 2300],
    effectLabel: (lvl) => (lvl === 0 ? "Standard tips" : `+${lvl * 25}% tip bonus`),
  },
  {
    key: "extraHeart",
    name: "Spare Kolam Chair",
    tanglish: "Start with 4 hearts!",
    emoji: "💖",
    maxLevel: 1,
    costs: [650],
    effectLabel: (lvl) => (lvl > 0 ? "4 hearts per day" : "3 hearts per day"),
  },
];

/* ============ EMPIRE PROGRESSION: 4 COOKING VENUES (SEQUENTIAL) ============ */
export const VENUES: VenueDef[] = [
  {
    id: "veedu",
    name: "Namma Veedu",
    tier: "Tier 1 · Home Kitchen",
    emoji: "🏠",
    desc: "Cozy tiled house where it all began.",
    costRupees: 0,
    costChillies: 0,
    payBonus: 0,
    vipBonus: 0,
    accent: "#ffe3a3",
  },
  {
    id: "cart",
    name: "Anna Street Cart",
    tier: "Tier 2 · Thalluvandi",
    emoji: "🛺",
    desc: "Night market stall with fairy lights & auto crowd!",
    costRupees: 1500,
    costChillies: 18,
    payBonus: 0.15,
    vipBonus: 0.04,
    accent: "#ffd166",
  },
  {
    id: "mess",
    name: "Madurai Military Mess",
    tier: "Tier 3 · Small Restaurant",
    emoji: "🍽️",
    desc: "Iconic mess hall with ceiling fan & buzzing booths!",
    costRupees: 4500,
    costChillies: 38,
    payBonus: 0.3,
    vipBonus: 0.08,
    accent: "#b7e4c7",
  },
  {
    id: "hotel",
    name: "Grand Royal Hotel",
    tier: "Tier 4 · 5-Star Palace",
    emoji: "🏰",
    desc: "Chandeliers, velvet drapes & VIP royalty every hour!",
    costRupees: 12000,
    costChillies: 75,
    payBonus: 0.5,
    vipBonus: 0.14,
    accent: "#fecaca",
  },
];

/* ============ DOG WARDROBE OUTFITS ============ */
export const OUTFITS: OutfitDef[] = [
  {
    id: "classic",
    name: "Blue Lungi Classic",
    emoji: "🐶",
    desc: "The OG Namma Veetu legend.",
    costChillies: 0,
  },
  {
    id: "chef_hat",
    name: "Chef Toque Hat",
    emoji: "👨‍🍳",
    desc: "Crisp white star-chef toque.",
    costChillies: 12,
    unlockHint: "Also in Starter Pack!",
  },
  {
    id: "shades",
    name: "Superstar Shades",
    emoji: "😎",
    desc: "Thalaivar swagger on the tawa!",
    costChillies: 18,
  },
  {
    id: "festival",
    name: "Festival Garland",
    emoji: "🌼",
    desc: "Marigold & jasmine celebration maalai.",
    costChillies: 28,
    unlockHint: "FREE on Day-7 Streak!",
  },
  {
    id: "royal",
    name: "Grand Palace Crown",
    emoji: "👑",
    desc: "Only for true hotel moguls!",
    costChillies: 45,
  },
];

/* ============ PRE-SHIFT BOOSTERS ============ */
export const BOOSTERS: BoosterDef[] = [
  {
    id: "noBurn",
    name: "No-Burn Shield",
    shortName: "No-Burn",
    emoji: "🛡️",
    desc: "Dishes never burn this shift!",
    costRupees: 140,
    accent: "#8ecae6",
  },
  {
    id: "vipBell",
    name: "VIP Brass Bell",
    shortName: "VIP Bell",
    emoji: "👑",
    desc: "Guarantees 3 VIP 2× guests!",
    costRupees: 180,
    accent: "#ffd166",
  },
  {
    id: "doubleTips",
    name: "Double Tips Charm",
    shortName: "2× Tips",
    emoji: "🪙",
    desc: "2× tip bonus on every order!",
    costRupees: 200,
    accent: "#ff8fab",
  },
];

/* ============ 7-DAY LOGIN STREAK ============ */
export const STREAK_REWARDS: StreakReward[] = [
  { day: 1, label: "₹200", emoji: "💰", rupees: 200 },
  { day: 2, label: "2 🌶️", emoji: "🌶️", chillies: 2 },
  { day: 3, label: "No-Burn", emoji: "🛡️", booster: "noBurn" },
  { day: 4, label: "₹500", emoji: "💰", rupees: 500 },
  { day: 5, label: "5 🌶️", emoji: "🌶️", chillies: 5 },
  { day: 6, label: "VIP Bell", emoji: "👑", booster: "vipBell" },
  { day: 7, label: "Festival", emoji: "🌼", outfit: "festival", chillies: 8 },
];

/* ============ PLAY STORE PRODUCTS (REBALANCED HONEST MATH) ============ */
export const STORE_PRODUCTS: StoreProduct[] = [
  {
    id: "starter_pack",
    name: "Starter Pack + No Ads",
    priceInr: "₹79",
    emoji: "🎁",
    badge: "BEST VALUE",
    desc: "No forced ads forever + Chef Hat + 25 🌶️ + 4 boosters!",
    chillies: 25,
    grantsAdFree: true,
    grantsOutfit: "chef_hat",
    grantsBoosters: { noBurn: 2, vipBell: 2 },
  },
  {
    id: "hundi",
    name: "Veetu Hundi Piggy Bank",
    priceInr: "₹29",
    emoji: "🏺",
    badge: "SAVES 60%",
    desc: "Crack saved bonus 🌶️ earned from shifts! (₹0.97/🌶️ max)",
  },
  {
    id: "chilli_small",
    name: "Handful of Chillies",
    priceInr: "₹49",
    emoji: "🌶️",
    desc: "20 Golden Chillies for outfits, venues & revives.",
    chillies: 20,
  },
  {
    id: "chilli_med",
    name: "Masala Box of Chillies",
    priceInr: "₹149",
    emoji: "🔥",
    badge: "POPULAR",
    desc: "75 Golden Chillies + bonus value!",
    chillies: 75,
  },
  {
    id: "chilli_mega",
    name: "Royal Sack of Chillies",
    priceInr: "₹399",
    emoji: "👑",
    desc: "240 Golden Chillies for instant hotel empire!",
    chillies: 240,
  },
];

/* Balanced Daily Missions total: 1 + 1 + 2 + 3 chest = 7 🌶️/day */
export const DAILY_CHEST_REWARD = { rupees: 250, chillies: 3 };
export const DAILY_SHARE_CHILLIES = 2;
export const STORE_AD_CHILLIES = 2;
export const REVIVE_CHILLI_COST = 5;
export const HUNDI_MAX = 30;
export const HUNDI_MIN_BREAK = 10;

export const MAX_REVIVE_ADS_PER_DAY = 5;
export const MAX_DOUBLE_ADS_PER_DAY = 3;
export const MAX_BOOSTER_ADS_PER_DAY = 3;
export const MAX_STORE_CHILLI_ADS_PER_DAY = 1;

export const DAY_CUSTOMER_KEYS = ["A", "S", "D"];
export const FEVER_COMBO_THRESHOLD = 5;
export const FEVER_DURATION = 10;
export const RUSH_TRIGGER_AT = 25;
export const RUSH_DURATION = 25;
export const RUSH_BONUS = 10;

const MISSION_POOL: Omit<DailyMission, "progress" | "claimed">[] = [
  { id: "m_serve_8", kind: "serve_any", title: "Serve 8 hungry neighbours", target: 8, rewardRupees: 160, rewardChillies: 1 },
  { id: "m_serve_14", kind: "serve_any", title: "Serve 14 hungry neighbours", target: 14, rewardRupees: 240, rewardChillies: 2 },
  { id: "m_dosa_4", kind: "serve_dosa", title: "Serve 4 crispy Dosas", target: 4, rewardRupees: 150, rewardChillies: 1 },
  { id: "m_dosa_7", kind: "serve_dosa", title: "Serve 7 crispy Dosas", target: 7, rewardRupees: 220, rewardChillies: 1 },
  { id: "m_vip_1", kind: "serve_vip", title: "Impress 1 VIP 2× Guest", target: 1, rewardRupees: 180, rewardChillies: 1 },
  { id: "m_vip_3", kind: "serve_vip", title: "Impress 3 VIP 2× Guests", target: 3, rewardRupees: 300, rewardChillies: 2 },
  { id: "m_earn_900", kind: "earn_rupees", title: "Earn ₹900 across shifts", target: 900, rewardRupees: 180, rewardChillies: 1 },
  { id: "m_earn_1800", kind: "earn_rupees", title: "Earn ₹1,800 across shifts", target: 1800, rewardRupees: 280, rewardChillies: 2 },
  { id: "m_fever_1", kind: "hit_fever", title: "Trigger Fever Mode (x5 combo)", target: 1, rewardRupees: 220, rewardChillies: 2 },
];

export function createDailyMissions(dateKey = "2026-01-01"): DailyMission[] {
  // Deterministic daily rotation by hashing dateKey so every day feels fresh
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) hash = (hash * 31 + dateKey.charCodeAt(i)) >>> 0;
  const picks = [
    MISSION_POOL[hash % 2],                     // serve_any
    MISSION_POOL[2 + ((hash >> 2) % 4)],        // dosa or vip
    MISSION_POOL[6 + ((hash >> 4) % 3)],        // earn or fever
  ];
  return picks.map((p) => ({ ...p, progress: 0, claimed: false }));
}

export const recipeById = (id?: string) => RECIPES.find((r) => r.id === id);
export const ingById = (id?: string) => INGREDIENTS.find((i) => i.id === id);
export const stationById = (id: StationId) => STATIONS.find((s) => s.id === id)!;
export const venueById = (id: VenueId) => VENUES.find((v) => v.id === id) ?? VENUES[0];
export const outfitById = (id: OutfitId) => OUTFITS.find((o) => o.id === id) ?? OUTFITS[0];
export const boosterById = (id: BoosterId) => BOOSTERS.find((b) => b.id === id)!;
export const unlockedRecipes = (day: number) => RECIPES.filter((r) => r.unlockDay <= day);
export const dayTheme = (day: number): DayTheme =>
  DAY_THEMES[day - 1] ?? {
    day,
    title: `Day ${day} Rush`,
    subtitle: "Full house menu!",
    emoji: "🔥",
    duration: 100,
  };

export const rand = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

/* Rebalanced star thresholds so 3★ feels rewarding and earned */
export function starsFor(day: number, rupees: number): number {
  const base = 300 + day * 120;
  if (rupees >= base + 650) return 3;
  if (rupees >= base + 300) return 2;
  if (rupees >= base) return 1;
  return 0;
}

export function starThresholds(day: number): [number, number, number] {
  const base = 300 + day * 120;
  return [base, base + 300, base + 650];
}

export function cookMultiplier(upgrades: Upgrades, feverActive: boolean): number {
  const upgMult = 1 - upgrades.fastCook * 0.11;
  const feverMult = feverActive ? 0.75 : 1;
  return Math.max(0.4, upgMult * feverMult);
}

export function burnGraceSeconds(upgrades: Upgrades, stationId?: StationId): number {
  if (stationId === "tawa") {
    return 4 + upgrades.burnGuard * 1.2;
  }
  return 7 + upgrades.burnGuard * 1.5;
}

export function tipMultiplier(upgrades: Upgrades, doubleTips: boolean): number {
  return (1 + upgrades.tipCharm * 0.25) * (doubleTips ? 2 : 1);
}
