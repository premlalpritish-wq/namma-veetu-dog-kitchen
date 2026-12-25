export type StationId = "tawa" | "steamer" | "pot" | "pan";
export type Screen = "start" | "playing" | "complete" | "gameover";
export type DogMood =
  | "idle"
  | "cooking"
  | "serve"
  | "fever"
  | "sad"
  | "heartbroken"
  | "victory";

export type VenueId = "veedu" | "cart" | "mess" | "hotel";
export type OutfitId = "classic" | "chef_hat" | "shades" | "festival" | "royal";
export type BoosterId = "noBurn" | "vipBell" | "doubleTips";
export type AdPlacement =
  | "revive"
  | "double_earnings"
  | "free_booster"
  | "streak_bonus"
  | "store_chilli";
export type MissionKind = "serve_any" | "serve_dosa" | "serve_vip" | "earn_rupees" | "hit_fever";

export interface Recipe {
  id: string;
  name: string;
  ingredients: string[];
  station: StationId;
  cook: number;
  price: number;
  unlockDay: number;
  color: string;
  note: string;
}

export interface Ingredient {
  id: string;
  name: string;
  emoji: string;
  color: string;
  hotkey: string;
}

export interface StationMeta {
  id: StationId;
  name: string;
  emoji: string;
  unlockDay: number;
  color: string;
  hotkey: string;
}

export interface NeighbourDef {
  name: string;
  face: string;
  isVip?: boolean;
  quote?: string;
}

export interface Customer {
  id: number;
  name: string;
  face: string;
  recipeId: string;
  patience: number;
  maxPatience: number;
  status: "waiting" | "happy" | "angry";
  leaveLeft: number;
  isVip?: boolean;
  quote?: string;
  wrongUntil?: number;
}

export interface StationState {
  id: StationId;
  status: "empty" | "needs" | "cooking" | "done" | "burnt";
  recipeId?: string;
  added: string[];
  timeLeft: number;
  total: number;
  burnLeft: number;
  burnTotal: number;
}

export interface Popup {
  id: number;
  text: string;
  x: number;
  y: number;
  ttl: number;
  big?: boolean;
  recipeId?: string;
  gold?: boolean;
}

export interface Confetti {
  id: number;
  x: number;
  color: string;
  delay: number;
  ttl: number;
}

export type Holding = { kind: "ingredient" | "dish"; id: string } | null;

export interface Score {
  day: number;
  rupees: number;
  served: number;
  stars: number;
  bestCombo: number;
}

export interface Upgrades {
  fastCook: number;   // 0..5: faster cooking
  burnGuard: number;  // 0..5: longer burn grace window
  tipCharm: number;   // 0..5: bigger tips
  extraHeart: number; // 0..1: start with 4 hearts instead of 3
}

export interface VenueDef {
  id: VenueId;
  name: string;
  tier: string;
  emoji: string;
  desc: string;
  costRupees: number;
  costChillies: number;
  payBonus: number;
  vipBonus: number;
  accent: string;
}

export interface OutfitDef {
  id: OutfitId;
  name: string;
  emoji: string;
  desc: string;
  costChillies: number;
  unlockHint?: string;
}

export interface BoosterDef {
  id: BoosterId;
  name: string;
  shortName: string;
  emoji: string;
  desc: string;
  costRupees: number;
  accent: string;
}

export interface DailyMission {
  id: string;
  kind: MissionKind;
  title: string;
  target: number;
  progress: number;
  rewardRupees: number;
  rewardChillies: number;
  claimed: boolean;
}

export interface StreakReward {
  day: number;
  label: string;
  emoji: string;
  rupees?: number;
  chillies?: number;
  booster?: BoosterId;
  outfit?: OutfitId;
}

export interface StoreProduct {
  id: "starter_pack" | "hundi" | "chilli_small" | "chilli_med" | "chilli_mega";
  name: string;
  priceInr: string;
  emoji: string;
  badge?: string;
  desc: string;
  chillies?: number;
  rupees?: number;
  grantsAdFree?: boolean;
  grantsOutfit?: OutfitId;
  grantsBoosters?: Partial<Record<BoosterId, number>>;
}

export interface AdCounts {
  date: string;
  revive: number;
  doubleEarnings: number;
  freeBooster: number;
  storeChilli: number;
  dailyShareClaimed: boolean;
}

export interface SaveData {
  schemaVersion: number;
  updatedAt: number;
  wallet: number;
  chillies: number;
  adFree: boolean;
  starterPackBought: boolean;
  hundiChillies: number;
  venue: VenueId;
  ownedVenues: VenueId[];
  outfit: OutfitId;
  ownedOutfits: OutfitId[];
  boosters: Record<BoosterId, number>;
  streakDay: number;             // 1..7 (next day to claim)
  lastStreakClaimedDay: number;  // 0..7 (last claimed day shown with checkmark)
  lastStreakDate: string;        // YYYY-MM-DD
  dailyDate: string;             // YYYY-MM-DD
  missions: DailyMission[];
  chestClaimed: boolean;
  adCounts: AdCounts;
  shiftsSinceInterstitial: number;
  endlessBest: number;
  upgrades: Upgrades;
  bestStars: Record<number, number>;
  scores: Score[];
  highestDay: number;
  sfxMuted: boolean;
  musicMuted: boolean;
}

export interface UpgradeDef {
  key: keyof Upgrades;
  name: string;
  tanglish: string;
  emoji: string;
  maxLevel: number;
  costs: number[];
  effectLabel: (level: number) => string;
}

export interface DayTheme {
  day: number;
  title: string;
  subtitle: string;
  emoji: string;
  duration: number;
}

export interface ShiftStats {
  served: number;
  dosaServed: number;
  vipServed: number;
  rupees: number;
  hitFever: boolean;
}

export interface Game {
  screen: Screen;
  day: number;
  startDay: number;
  isEndless: boolean;
  elapsed: number;
  timeLeft: number;
  duration: number;
  rupees: number;
  hearts: number;
  maxHearts: number;
  combo: number;
  bestCombo: number;
  served: number;
  dosaServed: number;
  vipServed: number;
  lost: number;
  burnt: number;
  hitFever: boolean;
  customers: (Customer | null)[];
  stations: StationState[];
  counter: (string | null)[];
  holding: Holding;
  spawnTimer: number;
  paused: boolean;
  popups: Popup[];
  confetti: Confetti[];
  dogX: number;
  dogFlip: boolean;
  dogMood: DogMood;
  dogMoodUntil: number;
  dogSpeech: string;
  dogSpeechUntil: number;
  shakeUntil: number;
  // Delta-banking trackers so revive NEVER double-credits Rupees, Hundi, or Missions
  bankedRupees: number;
  bankedServed: number;
  bankedDosa: number;
  bankedVip: number;
  bankedFever: boolean;
  bankedHundi: number;
  walletAdded: number;
  hundiAdded: number;
  nextId: number;
  emptyFor: number;
  feverLeft: number;
  feverZoomUntil: number;
  heartShakeUntil: number;
  rushTriggered: boolean;
  rushLeft: number;
  rushBannerUntil: number;
  feverBannerUntil: number;
  revivedOnce: boolean;
  doubleClaimed: boolean;
  activeBoosters: Record<BoosterId, boolean>;
  vipBellRemaining: number;
}
