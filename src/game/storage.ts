import { createDailyMissions, HUNDI_MAX } from "./data";
import type { AdCounts, BoosterId, OutfitId, SaveData, Score, ShiftStats, Upgrades, VenueId } from "./types";

const STORAGE_KEY = "namma_veetu_dog_kitchen_v1";

export function todayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function daysBetween(prevDate: string, currDate: string): number {
  if (!prevDate || !currDate) return 999;
  const p = Date.parse(`${prevDate}T00:00:00Z`);
  const c = Date.parse(`${currDate}T00:00:00Z`);
  if (Number.isNaN(p) || Number.isNaN(c)) return 999;
  return Math.round((c - p) / 86400000);
}

export function defaultAdCounts(date = todayKey()): AdCounts {
  return {
    date,
    revive: 0,
    doubleEarnings: 0,
    freeBooster: 0,
    storeChilli: 0,
    dailyShareClaimed: false,
  };
}

export function canClaimStreak(save: SaveData): boolean {
  return save.lastStreakDate !== todayKey();
}

export function hasClaimableMission(save: SaveData): boolean {
  const anyReady = save.missions.some((m) => !m.claimed && m.progress >= m.target);
  const allClaimed = save.missions.length > 0 && save.missions.every((m) => m.claimed);
  return anyReady || (allClaimed && !save.chestClaimed);
}

export function defaultSave(): SaveData {
  const today = todayKey();
  return {
    schemaVersion: 2,
    updatedAt: Date.now(),
    wallet: 0,
    chillies: 6,
    adFree: false,
    starterPackBought: false,
    hundiChillies: 6,
    venue: "veedu",
    ownedVenues: ["veedu"],
    outfit: "classic",
    ownedOutfits: ["classic"],
    boosters: {
      noBurn: 1,
      vipBell: 0,
      doubleTips: 0,
    },
    streakDay: 1,
    lastStreakClaimedDay: 0,
    lastStreakDate: "",
    dailyDate: today,
    missions: createDailyMissions(today),
    chestClaimed: false,
    adCounts: defaultAdCounts(today),
    shiftsSinceInterstitial: 0,
    endlessBest: 0,
    upgrades: {
      fastCook: 0,
      burnGuard: 0,
      tipCharm: 0,
      extraHeart: 0,
    },
    bestStars: {},
    scores: [],
    highestDay: 1, // Fixed: proper Day 1 → Day 5 onboarding progression
    sfxMuted: false,
    musicMuted: false,
  };
}

export function loadSave(): SaveData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultSave();
    const parsed = JSON.parse(raw) as Partial<SaveData>;
    const def = defaultSave();
    const upg: Partial<Upgrades> = parsed.upgrades ?? {};
    const b: Partial<Record<BoosterId, number>> = parsed.boosters ?? {};
    const today = todayKey();
    const isNewDay = parsed.dailyDate !== today;

    const ownedVenues: VenueId[] = Array.isArray(parsed.ownedVenues)
      ? Array.from(new Set(["veedu" as VenueId, ...parsed.ownedVenues]))
      : def.ownedVenues;

    const ownedOutfits: OutfitId[] = Array.isArray(parsed.ownedOutfits)
      ? Array.from(new Set(["classic" as OutfitId, ...parsed.ownedOutfits]))
      : def.ownedOutfits;

    // Streak expiry check: if user missed more than 1 calendar day, reset to Day 1
    const lastStreakDate = typeof parsed.lastStreakDate === "string" ? parsed.lastStreakDate : "";
    const diff = daysBetween(lastStreakDate, today);
    let streakDay = typeof parsed.streakDay === "number" ? Math.min(7, Math.max(1, parsed.streakDay)) : 1;
    let lastStreakClaimedDay = typeof parsed.lastStreakClaimedDay === "number" ? parsed.lastStreakClaimedDay : 0;
    if (lastStreakDate && diff > 1) {
      streakDay = 1;
      lastStreakClaimedDay = 0;
    }

    const adCounts =
      parsed.adCounts && parsed.adCounts.date === today
        ? {
            date: today,
            revive: Math.max(0, Number(parsed.adCounts.revive) || 0),
            doubleEarnings: Math.max(0, Number(parsed.adCounts.doubleEarnings) || 0),
            freeBooster: Math.max(0, Number(parsed.adCounts.freeBooster) || 0),
            storeChilli: Math.max(0, Number(parsed.adCounts.storeChilli) || 0),
            dailyShareClaimed: Boolean(parsed.adCounts.dailyShareClaimed),
          }
        : defaultAdCounts(today);

    return {
      schemaVersion: 2,
      updatedAt: typeof parsed.updatedAt === "number" ? parsed.updatedAt : Date.now(),
      wallet: typeof parsed.wallet === "number" && Number.isFinite(parsed.wallet) ? Math.max(0, Math.floor(parsed.wallet)) : 0,
      chillies: typeof parsed.chillies === "number" && Number.isFinite(parsed.chillies) ? Math.max(0, Math.floor(parsed.chillies)) : def.chillies,
      adFree: Boolean(parsed.adFree),
      starterPackBought: Boolean(parsed.starterPackBought),
      hundiChillies: typeof parsed.hundiChillies === "number" ? Math.min(HUNDI_MAX, Math.max(0, Math.floor(parsed.hundiChillies))) : def.hundiChillies,
      venue: parsed.venue && ownedVenues.includes(parsed.venue) ? parsed.venue : "veedu",
      ownedVenues,
      outfit: parsed.outfit && ownedOutfits.includes(parsed.outfit) ? parsed.outfit : "classic",
      ownedOutfits,
      boosters: {
        noBurn: Math.max(0, Number(b.noBurn) || 0),
        vipBell: Math.max(0, Number(b.vipBell) || 0),
        doubleTips: Math.max(0, Number(b.doubleTips) || 0),
      },
      streakDay,
      lastStreakClaimedDay,
      lastStreakDate,
      dailyDate: today,
      missions:
        isNewDay || !Array.isArray(parsed.missions) || parsed.missions.length === 0
          ? createDailyMissions(today)
          : parsed.missions,
      chestClaimed: isNewDay ? false : Boolean(parsed.chestClaimed),
      adCounts,
      shiftsSinceInterstitial: Math.max(0, Number(parsed.shiftsSinceInterstitial) || 0),
      endlessBest: Math.max(0, Math.floor(Number(parsed.endlessBest) || 0)),
      upgrades: {
        fastCook: Math.min(5, Math.max(0, Number(upg.fastCook) || 0)),
        burnGuard: Math.min(5, Math.max(0, Number(upg.burnGuard) || 0)),
        tipCharm: Math.min(5, Math.max(0, Number(upg.tipCharm) || 0)),
        extraHeart: Math.min(1, Math.max(0, Number(upg.extraHeart) || 0)),
      },
      bestStars: parsed.bestStars && typeof parsed.bestStars === "object" ? parsed.bestStars : {},
      scores: Array.isArray(parsed.scores)
        ? parsed.scores.filter((s): s is Score => typeof s?.rupees === "number").slice(0, 8)
        : [],
      highestDay: typeof parsed.highestDay === "number" ? Math.max(1, parsed.highestDay) : 1,
      sfxMuted: Boolean(parsed.sfxMuted),
      musicMuted: Boolean(parsed.musicMuted),
    };
  } catch {
    return defaultSave();
  }
}

export function persistSave(save: SaveData): void {
  try {
    const stamped: SaveData = { ...save, updatedAt: Date.now() };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stamped));
  } catch {
    /* ignore quota / privacy errors */
  }
}

/**
 * Delta-safe day result recorder: passing only unbanked deltas prevents
 * revive double-banking of Rupees, Hundi chillies, and Daily Missions.
 */
export function recordDayResultDelta(
  save: SaveData,
  score: Score,
  completed: boolean,
  isEndless: boolean,
  deltaRupees: number,
  deltaHundiRaw: number,
  deltaStats: ShiftStats
): { next: SaveData; hundiAdded: number } {
  const safeRupees = Math.max(0, Math.round(deltaRupees));
  const scores = isEndless
    ? save.scores
    : [...save.scores.filter((s) => !(s.day === score.day && s.rupees === score.rupees)), score]
        .sort((a, b) => b.rupees - a.rupees)
        .slice(0, 6);

  const prevStars = save.bestStars[score.day] ?? 0;
  const bestStars = isEndless
    ? save.bestStars
    : {
        ...save.bestStars,
        [score.day]: Math.max(prevStars, score.stars),
      };

  const highestDay =
    completed && !isEndless ? Math.max(save.highestDay, score.day + 1) : save.highestDay;
  const endlessBest = isEndless ? Math.max(save.endlessBest, score.rupees) : save.endlessBest;

  const hundiChillies = Math.min(HUNDI_MAX, save.hundiChillies + Math.max(0, deltaHundiRaw));
  const hundiAdded = hundiChillies - save.hundiChillies;

  const missions = save.missions.map((m) => {
    if (m.claimed) return m;
    let delta = 0;
    if (m.kind === "serve_any") delta = deltaStats.served;
    else if (m.kind === "serve_dosa") delta = deltaStats.dosaServed;
    else if (m.kind === "serve_vip") delta = deltaStats.vipServed;
    else if (m.kind === "earn_rupees") delta = deltaStats.rupees;
    else if (m.kind === "hit_fever") delta = deltaStats.hitFever ? 1 : 0;
    return { ...m, progress: Math.min(m.target, m.progress + Math.max(0, delta)) };
  });

  const next: SaveData = {
    ...save,
    updatedAt: Date.now(),
    wallet: save.wallet + safeRupees,
    hundiChillies,
    missions,
    scores,
    bestStars,
    highestDay,
    endlessBest,
    shiftsSinceInterstitial: save.shiftsSinceInterstitial + (completed ? 1 : 0),
  };
  persistSave(next);
  return { next, hundiAdded };
}
