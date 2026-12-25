import { useEffect, useReducer, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  Volume2,
  VolumeX,
  Music,
  Pause,
  Play,
  Heart,
  Trash2,
  Star,
  RotateCcw,
  ArrowRight,
  Flame,
  Home,
  ShoppingBag,
  BookOpen,
  Crown,
  Zap,
  Lock,
  Target,
  Calendar,
  Share2,
  Infinity as InfinityIcon,
} from "lucide-react";
import {
  BOOSTERS,
  burnGraceSeconds,
  cookMultiplier,
  DAILY_CHEST_REWARD,
  DAILY_SHARE_CHILLIES,
  DAY_CUSTOMER_KEYS,
  DAY_THEMES,
  dayTheme,
  DISH_IMG,
  DOG_SERVE_QUOTES,
  FEVER_COMBO_THRESHOLD,
  FEVER_DURATION,
  ingById,
  INGREDIENTS,
  MAX_BOOSTER_ADS_PER_DAY,
  MAX_DOUBLE_ADS_PER_DAY,
  MAX_REVIVE_ADS_PER_DAY,
  NEIGHBOURS,
  outfitById,
  PRAISE,
  rand,
  recipeById,
  RECIPES,
  REVIVE_CHILLI_COST,
  RUSH_BONUS,
  RUSH_DURATION,
  RUSH_TRIGGER_AT,
  starsFor,
  starThresholds,
  stationById,
  STATIONS,
  STORE_AD_CHILLIES,
  STREAK_REWARDS,
  tipMultiplier,
  unlockedRecipes,
  UPGRADE_DEFS,
  venueById,
  VENUES,
  VIP_NEIGHBOURS,
} from "./game/data";
import { audio } from "./game/audio";
import { initAnalytics, track } from "./game/analytics";
import { purchaseProduct, shouldShowInterstitial } from "./game/monetization";
import {
  canClaimStreak,
  hasClaimableMission,
  loadSave,
  persistSave,
  recordDayResultDelta,
  todayKey,
} from "./game/storage";
import type {
  AdPlacement,
  BoosterId,
  Customer,
  Game,
  OutfitId,
  SaveData,
  StationState,
  StoreProduct,
  Upgrades,
  VenueId,
} from "./game/types";
import { EmpireHubModal, type HubTab } from "./components/EmpireHubModal";
import { RecipeBookModal } from "./components/RecipeBookModal";
import { DailyStreakModal } from "./components/DailyStreakModal";
import { MissionsModal } from "./components/MissionsModal";
import { RewardedAdModal } from "./components/RewardedAdModal";
import { ShareScorecardModal } from "./components/ShareScorecardModal";
import { AndroidBetaModal } from "./components/AndroidBetaModal";
import { KitchenScene } from "./components/KitchenScene";
import { DogChef } from "./components/DogChef";
import { IngredientIcon, NeighbourAvatar, type AvatarState } from "./components/GameIcons";

function DishImg({ id, className = "", burnt = false }: { id?: string; className?: string; burnt?: boolean }) {
  if (!id) return null;
  const src = DISH_IMG[id];
  const name = recipeById(id)?.name ?? id;
  if (!src) return null;
  return (
    <img
      src={src}
      alt={name}
      draggable={false}
      className={`shrink-0 object-contain ${className}`}
      style={burnt ? { filter: "grayscale(1) brightness(0.42) contrast(1.15)" } : undefined}
    />
  );
}

const SAD_QUOTES = [
  "Sorry da… 🥺",
  "Aiyo, missed one…",
  "I'll be faster! 🥺",
];

function freshStations(): StationState[] {
  return STATIONS.map((s) => ({
    id: s.id,
    status: "empty",
    added: [],
    timeLeft: 0,
    total: 1,
    burnLeft: 0,
    burnTotal: 7,
  }));
}

function initialGame(maxHearts = 3): Game {
  const theme = dayTheme(1);
  return {
    screen: "start",
    day: 1,
    startDay: 1,
    isEndless: false,
    elapsed: 0,
    timeLeft: theme.duration,
    duration: theme.duration,
    rupees: 0,
    hearts: maxHearts,
    maxHearts,
    combo: 0,
    bestCombo: 0,
    served: 0,
    dosaServed: 0,
    vipServed: 0,
    lost: 0,
    burnt: 0,
    hitFever: false,
    customers: [null, null, null],
    stations: freshStations(),
    counter: [null, null, null],
    holding: null,
    spawnTimer: 4,
    paused: false,
    popups: [],
    confetti: [],
    dogX: 30,
    dogFlip: false,
    dogMood: "idle",
    dogMoodUntil: 0,
    dogSpeech: "",
    dogSpeechUntil: 0,
    shakeUntil: 0,
    bankedRupees: 0,
    bankedServed: 0,
    bankedDosa: 0,
    bankedVip: 0,
    bankedFever: false,
    bankedHundi: 0,
    walletAdded: 0,
    hundiAdded: 0,
    nextId: 1,
    emptyFor: 0,
    feverLeft: 0,
    feverZoomUntil: 0,
    heartShakeUntil: 0,
    rushTriggered: false,
    rushLeft: 0,
    rushBannerUntil: 0,
    feverBannerUntil: 0,
    revivedOnce: false,
    doubleClaimed: false,
    activeBoosters: { noBurn: false, vipBell: false, doubleTips: false },
    vipBellRemaining: 0,
  };
}

export default function App() {
  const [save, setSave] = useState<SaveData>(() => loadSave());
  const saveRef = useRef<SaveData>(save);
  saveRef.current = save;

  const G = useRef<Game>(initialGame(3 + save.upgrades.extraHeart));
  const [, force] = useReducer((x: number) => x + 1, 0);

  const [hubOpen, setHubOpen] = useState(false);
  const [hubTab, setHubTab] = useState<HubTab>("upgrades");
  const [bookOpen, setBookOpen] = useState(false);
  const [streakOpen, setStreakOpen] = useState(false);
  const [missionsOpen, setMissionsOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [betaOpen, setBetaOpen] = useState(false);
  const [activeAd, setActiveAd] = useState<AdPlacement | null>(null);
  const pendingAdBoosterRef = useRef<BoosterId | null>(null);

  const [armedBoosters, setArmedBoosters] = useState<Record<BoosterId, boolean>>({
    noBurn: false,
    vipBell: false,
    doubleTips: false,
  });

  const [tapRipples, setTapRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const rippleIdRef = useRef(1);
  const gameShellRef = useRef<HTMLDivElement | null>(null);

  function spawnTapRipple(clientX: number, clientY: number) {
    const el = gameShellRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const id = rippleIdRef.current++;
    setTapRipples((prev) => [...prev.slice(-5), { id, x, y }]);
    window.setTimeout(() => {
      setTapRipples((prev) => prev.filter((r) => r.id !== id));
    }, 440);
  }

  const modalOpenRef = useRef(false);
  modalOpenRef.current = hubOpen || bookOpen || streakOpen || missionsOpen || shareOpen || betaOpen || activeAd !== null;

  const g = G.current;
  const activeVenue = venueById(save.venue);

  useEffect(() => {
    audio.setSfxMuted(save.sfxMuted);
    audio.setMusicMuted(save.musicMuted);
  }, [save.sfxMuted, save.musicMuted]);

  useEffect(() => {
    audio.setVenue(save.venue);
  }, [save.venue]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("reel_mode") !== "1") return;
    const allPool = [...NEIGHBOURS, ...VIP_NEIGHBOURS];
    (window as unknown as Record<string, unknown>).__REEL_DIRECTOR__ = {
      setEmptyStall: () => {
        const gg = G.current;
        gg.customers = [null, null, null];
        gg.stations = freshStations();
        gg.counter = [null, null, null];
        gg.holding = null;
        gg.popups = [];
        gg.confetti = [];
        gg.spawnTimer = 999;
        gg.emptyFor = -999;
        gg.dogX = 28;
        gg.dogFlip = false;
        gg.dogMood = "idle";
        gg.dogSpeech = "";
        gg.dogSpeechUntil = 0;
        gg.feverLeft = 0;
        gg.feverZoomUntil = 0;
        gg.feverBannerUntil = 0;
        gg.rushBannerUntil = 0;
        gg.heartShakeUntil = 0;
        gg.combo = 0;
        gg.rupees = 0;
        gg.hearts = gg.maxHearts;
        gg.timeLeft = gg.duration;
        force();
      },
      spawnCustomer: (slotIdx: number, name: string, recipeId: string, patienceSec = 30) => {
        const gg = G.current;
        if (slotIdx < 0 || slotIdx > 2) return;
        const found = allPool.find((n) => n.name === name) ?? NEIGHBOURS[0];
        gg.customers[slotIdx] = {
          id: gg.nextId++,
          name: found.name,
          face: found.face,
          recipeId,
          patience: patienceSec,
          maxPatience: patienceSec,
          status: "waiting",
          leaveLeft: 0,
          isVip: found.isVip,
          quote: found.quote,
        };
        gg.spawnTimer = 999;
        gg.emptyFor = -999;
        force();
      },
      setCustomerPatience: (slotIdx: number, patienceSec: number) => {
        const c = G.current.customers[slotIdx];
        if (!c) return;
        c.patience = Math.max(0.5, Math.min(c.maxPatience, patienceSec));
        force();
      },
      setCombo: (n: number) => {
        G.current.combo = n;
        force();
      },
      setDogState: (mood: Game["dogMood"], speech = "", durationMs = 2000) => {
        setDogMood(mood, durationMs);
        if (speech) dogSay(speech, durationMs);
        force();
      },
      setStationTimers: (stationId: string, opts: { timeLeft?: number; burnLeft?: number }) => {
        const st = G.current.stations.find((s) => s.id === stationId);
        if (!st) return;
        if (typeof opts.timeLeft === "number") {
          st.timeLeft = opts.timeLeft;
          st.total = Math.max(st.total, opts.timeLeft);
        }
        if (typeof opts.burnLeft === "number") {
          st.burnLeft = opts.burnLeft;
          st.burnTotal = Math.max(st.burnTotal, opts.burnLeft);
        }
        force();
      },
      clearPopupOverlay: () => {
        G.current.popups = [];
        G.current.confetti = [];
        G.current.dogSpeech = "";
        force();
      },
      pauseSpawns: () => {
        G.current.spawnTimer = 999;
        G.current.emptyFor = -999;
      },
    };
    return () => {
      delete (window as unknown as Record<string, unknown>).__REEL_DIRECTOR__;
    };
  }, []);

  useEffect(() => {
    initAnalytics(saveRef.current);
    const unlockOnce = () => {
      audio.unlock();
      window.removeEventListener("pointerdown", unlockOnce);
      window.removeEventListener("keydown", unlockOnce);
    };
    const onVisibility = () => {
      if (document.hidden) {
        audio.suspendForBackground();
        if (G.current.screen === "playing" && !G.current.paused) {
          G.current.paused = true;
          force();
        }
      } else {
        audio.resumeFromBackground();
      }
    };
    window.addEventListener("pointerdown", unlockOnce);
    window.addEventListener("keydown", unlockOnce);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("pointerdown", unlockOnce);
      window.removeEventListener("keydown", unlockOnce);
      document.removeEventListener("visibilitychange", onVisibility);
      audio.stopMusic();
    };
  }, []);

  function updateSave(mutator: (prev: SaveData) => SaveData) {
    const next = mutator(saveRef.current);
    saveRef.current = next;
    persistSave(next);
    setSave(next);
    return next;
  }

  function openHub(tab: HubTab = "upgrades") {
    setHubTab(tab);
    setHubOpen(true);
    track("hub_opened", { tab });
  }

  /* ---------- helpers (always read G.current fresh) ---------- */
  function popup(text: string, x = 50, y = 42, big = false, recipeId?: string, gold = false) {
    const gg = G.current;
    gg.popups.push({
      id: gg.nextId++,
      text,
      x: Math.max(16, Math.min(84, x)),
      y,
      ttl: 1.25,
      big,
      recipeId,
      gold,
    });
    if (gg.popups.length > 6) gg.popups.splice(0, gg.popups.length - 6);
  }

  function dogSay(text: string, ms = 1400) {
    const gg = G.current;
    gg.dogSpeech = text;
    gg.dogSpeechUntil = Date.now() + ms;
  }

  function setDogMood(mood: Game["dogMood"], durationMs: number) {
    const gg = G.current;
    gg.dogMood = mood;
    gg.dogMoodUntil = Date.now() + durationMs;
  }

  function burst(x = 50, gold = false) {
    const gg = G.current;
    const colors = gold
      ? ["#ffb703", "#ffd166", "#f59e0b", "#fff3d6", "#e63946"]
      : ["#e63946", "#ffb703", "#2a9d4a", "#4361ee", "#ff8fab", "#ffffff"];
    for (let i = 0; i < (gold ? 22 : 14); i++) {
      gg.confetti.push({
        id: gg.nextId++,
        x: x + (Math.random() * 38 - 19),
        color: rand(colors),
        delay: Math.random() * 0.14,
        ttl: 1.2,
      });
    }
  }

  function moveDog(x: number, mood?: Game["dogMood"], moodMs = 560) {
    const gg = G.current;
    gg.dogFlip = x < gg.dogX - 2 ? true : x > gg.dogX + 2 ? false : gg.dogFlip;
    gg.dogX = Math.max(4, Math.min(48, x));
    if (mood) setDogMood(mood, moodMs);
  }

  function makeCustomer(): Customer {
    const gg = G.current;
    const taken = gg.customers.filter(Boolean).map((c) => c!.name);
    const curVenue = venueById(saveRef.current.venue);
    const wave = gg.isEndless ? Math.floor(gg.elapsed / 30) : 0;
    const baseVipChance = (gg.day >= 2 || gg.isEndless ? 0.18 : 0.1) + curVenue.vipBonus;
    const forceVip = gg.vipBellRemaining > 0 && !gg.customers.some((c) => c?.isVip);
    const spawnVip =
      forceVip || (Math.random() < baseVipChance && !gg.customers.some((c) => c?.isVip));
    if (spawnVip && gg.vipBellRemaining > 0) gg.vipBellRemaining--;

    const sourcePool = spawnVip ? VIP_NEIGHBOURS : NEIGHBOURS;
    const pool = sourcePool.filter((n) => !taken.includes(n.name));
    const n = rand(pool.length ? pool : sourcePool);
    const effectiveDay = gg.isEndless ? 3 + wave : gg.day;
    const basePatience = Math.max(14, 34 - effectiveDay * 2.0);
    const maxPatience = (spawnVip ? basePatience * 0.92 : basePatience) + Math.random() * 4.5;
    return {
      id: gg.nextId++,
      name: n.name,
      face: n.face,
      recipeId: rand(unlockedRecipes(gg.isEndless ? 5 : gg.day)).id,
      patience: maxPatience,
      maxPatience,
      status: "waiting",
      leaveLeft: 0,
      isVip: n.isVip,
      quote: n.quote,
    };
  }

  function spawnIntoEmpty(): boolean {
    const gg = G.current;
    const idx = gg.customers.findIndex((c) => c === null);
    if (idx < 0) return false;
    gg.customers[idx] = makeCustomer();
    gg.emptyFor = 0;
    return true;
  }

  function startShift(day: number, isEndless = false) {
    const keepStart = G.current.startDay;
    const theme = dayTheme(day);
    const curSave = saveRef.current;
    const maxHearts = 3 + curSave.upgrades.extraHeart;

    const activeBoosters: Record<BoosterId, boolean> = {
      noBurn: false,
      vipBell: false,
      doubleTips: false,
    };
    const nextBoosters = { ...curSave.boosters };
    let changedBooster = false;
    for (const b of BOOSTERS) {
      if (armedBoosters[b.id] && nextBoosters[b.id] > 0) {
        activeBoosters[b.id] = true;
        nextBoosters[b.id]--;
        changedBooster = true;
      }
    }
    if (changedBooster) {
      updateSave((prev) => ({ ...prev, boosters: nextBoosters }));
      setArmedBoosters({ noBurn: false, vipBell: false, doubleTips: false });
    }

    G.current = {
      ...initialGame(maxHearts),
      screen: "playing",
      day: isEndless ? 5 : day,
      startDay: keepStart,
      isEndless,
      elapsed: 0,
      timeLeft: theme.duration,
      duration: theme.duration,
      spawnTimer: 5.5,
      activeBoosters,
      vipBellRemaining: activeBoosters.vipBell ? 3 : 0,
    };
    spawnIntoEmpty();
    spawnIntoEmpty();
    popup(isEndless ? "♾️ Thiruvizha Endless!" : `${theme.emoji} ${theme.title}!`, 50, 28, true);
    dogSay(isEndless ? "Endless Rush! 🔥" : "Vaanga! Ready!", 1500);
    track("shift_started", {
      day: isEndless ? 5 : day,
      is_endless: isEndless,
      venue: curSave.venue,
      outfit: curSave.outfit,
      boosters_armed: Object.values(activeBoosters).filter(Boolean).length,
    });
    audio.ding();
    audio.setVenue(curSave.venue);
    audio.setIntensity("normal");
    audio.startMusic();
    force();
  }

  function startDay(day: number) {
    startShift(day, false);
  }

  /**
   * Delta-safe endDay(): only credits unbanked progress since the last endDay() call.
   * Eliminates the Revive double-banking exploit for Rupees, Hundi, and Daily Missions.
   */
  function endDay(kind: "complete" | "gameover") {
    const gg = G.current;
    gg.screen = kind;
    gg.paused = false;
    audio.stopMusic();
    audio.setIntensity("normal");
    if (kind === "complete") burst(50, true);

    const deltaRupees = Math.max(0, gg.rupees - gg.bankedRupees);
    const deltaServed = Math.max(0, gg.served - gg.bankedServed);
    const deltaDosa = Math.max(0, gg.dosaServed - gg.bankedDosa);
    const deltaVip = Math.max(0, gg.vipServed - gg.bankedVip);
    const deltaFever = gg.hitFever && !gg.bankedFever;
    const hundiTarget = kind === "complete" ? 3 : 1;
    const deltaHundiRaw = Math.max(0, hundiTarget - gg.bankedHundi);

    const result = {
      day: gg.day,
      rupees: gg.rupees,
      served: gg.served,
      stars: gg.isEndless ? Math.min(3, Math.floor(gg.rupees / 600)) : starsFor(gg.day, gg.rupees),
      bestCombo: gg.bestCombo,
    };

    const { next, hundiAdded } = recordDayResultDelta(
      saveRef.current,
      result,
      kind === "complete",
      gg.isEndless,
      deltaRupees,
      deltaHundiRaw,
      {
        served: deltaServed,
        dosaServed: deltaDosa,
        vipServed: deltaVip,
        rupees: deltaRupees,
        hitFever: deltaFever,
      }
    );

    gg.bankedRupees = gg.rupees;
    gg.bankedServed = gg.served;
    gg.bankedDosa = gg.dosaServed;
    gg.bankedVip = gg.vipServed;
    gg.bankedFever = gg.hitFever || gg.bankedFever;
    gg.bankedHundi += deltaHundiRaw;
    gg.walletAdded += deltaRupees;
    gg.hundiAdded += hundiAdded;

    // Interstitial gating hook (never fires if adFree or during grace period)
    if (kind === "complete" && shouldShowInterstitial(next)) {
      next.shiftsSinceInterstitial = 0;
      persistSave(next);
    }

    saveRef.current = next;
    setSave(next);

    track(kind === "complete" ? "shift_completed" : "shift_gameover", {
      day: gg.day,
      is_endless: gg.isEndless,
      rupees: gg.rupees,
      served: gg.served,
      vip_served: gg.vipServed,
      lost: gg.lost,
      burnt: gg.burnt,
      stars: result.stars,
      best_combo: gg.bestCombo,
      hit_fever: gg.hitFever,
      duration_played_sec: Number(gg.elapsed.toFixed(1)),
      venue: saveRef.current.venue,
    });
  }

  function performRevive(method: "ad" | "chillies") {
    const gg = G.current;
    gg.revivedOnce = true;
    gg.hearts = Math.min(gg.maxHearts, 2);
    if (!gg.isEndless) gg.timeLeft = Math.max(gg.timeLeft, 20);
    gg.screen = "playing";
    gg.customers = gg.customers.map((c) => (c?.status === "angry" ? null : c));
    if (!gg.customers.some(Boolean)) spawnIntoEmpty();
    setDogMood("victory", 1300);
    dogSay("Thank you macha! 💖", 2000);
    popup(gg.isEndless ? "+2 ❤️! Keep going!" : "+2 ❤️ +20s! Round 2!", 50, 32, true, undefined, true);
    burst(50, true);
    track("revive_used", { method, day: gg.day, is_endless: gg.isEndless });
    audio.fever();
    audio.startMusic();
    force();
  }

  function reviveWithChillies() {
    if (saveRef.current.chillies < REVIVE_CHILLI_COST) {
      audio.buzz();
      return;
    }
    updateSave((prev) => ({ ...prev, chillies: prev.chillies - REVIVE_CHILLI_COST }));
    performRevive("chillies");
  }

  function handleAdComplete() {
    const placement = activeAd;
    setActiveAd(null);
    if (!placement) return;

    if (placement === "revive") {
      updateSave((prev) => ({
        ...prev,
        adCounts: { ...prev.adCounts, revive: prev.adCounts.revive + 1 },
      }));
      performRevive("ad");
    } else if (placement === "double_earnings") {
      const gg = G.current;
      if (!gg.doubleClaimed && gg.rupees > 0) {
        gg.doubleClaimed = true;
        const bonus = gg.rupees;
        gg.walletAdded += bonus;
        updateSave((prev) => ({
          ...prev,
          wallet: prev.wallet + bonus,
          adCounts: { ...prev.adCounts, doubleEarnings: prev.adCounts.doubleEarnings + 1 },
        }));
        audio.vipCoin();
        burst(50, true);
        force();
      }
    } else if (placement === "free_booster") {
      const bid = pendingAdBoosterRef.current ?? "noBurn";
      pendingAdBoosterRef.current = null;
      updateSave((prev) => ({
        ...prev,
        boosters: { ...prev.boosters, [bid]: prev.boosters[bid] + 1 },
        adCounts: { ...prev.adCounts, freeBooster: prev.adCounts.freeBooster + 1 },
      }));
      setArmedBoosters((prev) => ({ ...prev, [bid]: true }));
      audio.upgrade();
    } else if (placement === "streak_bonus") {
      claimStreakReward(true);
    } else if (placement === "store_chilli") {
      updateSave((prev) => ({
        ...prev,
        chillies: prev.chillies + STORE_AD_CHILLIES,
        adCounts: { ...prev.adCounts, storeChilli: prev.adCounts.storeChilli + 1 },
      }));
      audio.vipCoin();
    }
  }

  function claimStreakReward(doubled: boolean) {
    const cur = saveRef.current;
    if (!canClaimStreak(cur)) return;
    const claimedDay = cur.streakDay;
    const reward = STREAK_REWARDS.find((r) => r.day === claimedDay) ?? STREAK_REWARDS[0];
    const mult = doubled ? 2 : 1;
    updateSave((prev) => {
      const ownedOutfits =
        reward.outfit && !prev.ownedOutfits.includes(reward.outfit)
          ? [...prev.ownedOutfits, reward.outfit]
          : prev.ownedOutfits;
      return {
        ...prev,
        wallet: prev.wallet + (reward.rupees ?? 0) * mult,
        chillies: prev.chillies + (reward.chillies ?? 0) * mult,
        boosters: reward.booster
          ? { ...prev.boosters, [reward.booster]: prev.boosters[reward.booster] + mult }
          : prev.boosters,
        ownedOutfits,
        outfit: reward.outfit ?? prev.outfit,
        lastStreakClaimedDay: claimedDay,
        streakDay: claimedDay >= 7 ? 1 : claimedDay + 1,
        lastStreakDate: todayKey(),
      };
    });
    audio.upgrade();
  }

  function claimMission(id: string) {
    const cur = saveRef.current;
    const m = cur.missions.find((x) => x.id === id);
    if (!m || m.claimed || m.progress < m.target) return;
    updateSave((prev) => ({
      ...prev,
      wallet: prev.wallet + m.rewardRupees,
      chillies: prev.chillies + m.rewardChillies,
      missions: prev.missions.map((x) => (x.id === id ? { ...x, claimed: true } : x)),
    }));
    audio.vipCoin();
  }

  function claimDailyChest() {
    const cur = saveRef.current;
    if (cur.chestClaimed || !cur.missions.every((m) => m.claimed)) return;
    updateSave((prev) => ({
      ...prev,
      wallet: prev.wallet + DAILY_CHEST_REWARD.rupees,
      chillies: prev.chillies + DAILY_CHEST_REWARD.chillies,
      chestClaimed: true,
    }));
    audio.victoryFanfare();
  }

  function handleShareSuccess() {
    track("share_scorecard_completed", {
      day: G.current.day,
      is_endless: G.current.isEndless,
      rupees: G.current.rupees,
      stars,
    });
    if (!saveRef.current.adCounts.dailyShareClaimed) {
      updateSave((prev) => ({
        ...prev,
        chillies: prev.chillies + DAILY_SHARE_CHILLIES,
        adCounts: { ...prev.adCounts, dailyShareClaimed: true },
      }));
      audio.vipCoin();
    }
  }

  function toggleOrBuyBooster(id: BoosterId) {
    const cur = saveRef.current;
    const b = BOOSTERS.find((x) => x.id === id)!;
    if (cur.boosters[id] > 0) {
      setArmedBoosters((prev) => ({ ...prev, [id]: !prev[id] }));
      audio.pop();
    } else if (cur.wallet >= b.costRupees) {
      updateSave((prev) => ({
        ...prev,
        wallet: prev.wallet - b.costRupees,
        boosters: { ...prev.boosters, [id]: prev.boosters[id] + 1 },
      }));
      setArmedBoosters((prev) => ({ ...prev, [id]: true }));
      audio.upgrade();
    } else if (cur.adCounts.freeBooster < MAX_BOOSTER_ADS_PER_DAY) {
      pendingAdBoosterRef.current = id;
      setActiveAd("free_booster");
    } else {
      audio.buzz();
    }
  }

  function goHome() {
    G.current.paused = false;
    G.current.screen = "start";
    audio.setIntensity("normal");
    audio.setMusicMode("lobby");
    audio.pop();
    force();
  }

  function handleBuyUpgrade(key: keyof Upgrades) {
    const def = UPGRADE_DEFS.find((d) => d.key === key);
    if (!def) return;
    const current = saveRef.current;
    const lvl = current.upgrades[key];
    if (lvl >= def.maxLevel) return;
    const cost = def.costs[lvl];
    if (current.wallet < cost) {
      audio.buzz();
      return;
    }
    updateSave((prev) => ({
      ...prev,
      wallet: prev.wallet - cost,
      upgrades: { ...prev.upgrades, [key]: lvl + 1 },
    }));
    track("upgrade_bought", { key, new_level: lvl + 1, cost_rupees: cost });
    audio.upgrade();
  }

  function handleBuyVenue(venueId: VenueId, useChillies: boolean) {
    const idx = VENUES.findIndex((x) => x.id === venueId);
    const v = VENUES[idx];
    if (!v) return;
    const cur = saveRef.current;
    if (cur.ownedVenues.includes(venueId)) return;
    // Enforce sequential venue unlocks
    if (idx > 0 && !cur.ownedVenues.includes(VENUES[idx - 1].id)) {
      audio.buzz();
      return;
    }
    if (useChillies) {
      if (cur.chillies < v.costChillies) {
        audio.buzz();
        return;
      }
      updateSave((prev) => ({
        ...prev,
        chillies: prev.chillies - v.costChillies,
        ownedVenues: [...prev.ownedVenues, venueId],
        venue: venueId,
      }));
    } else {
      if (cur.wallet < v.costRupees) {
        audio.buzz();
        return;
      }
      updateSave((prev) => ({
        ...prev,
        wallet: prev.wallet - v.costRupees,
        ownedVenues: [...prev.ownedVenues, venueId],
        venue: venueId,
      }));
    }
    track("venue_unlocked", {
      venue_id: venueId,
      currency: useChillies ? "chillies" : "rupees",
      cost: useChillies ? v.costChillies : v.costRupees,
    });
    audio.victoryFanfare();
  }

  function handleEquipVenue(venueId: VenueId) {
    if (!saveRef.current.ownedVenues.includes(venueId)) return;
    updateSave((prev) => ({ ...prev, venue: venueId }));
    audio.pop();
  }

  function handleBuyOutfit(outfitId: OutfitId) {
    const cur = saveRef.current;
    if (cur.ownedOutfits.includes(outfitId)) return;
    const cost = outfitById(outfitId).costChillies; // Single source of truth from data.ts
    if (cur.chillies < cost) {
      audio.buzz();
      return;
    }
    updateSave((prev) => ({
      ...prev,
      chillies: prev.chillies - cost,
      ownedOutfits: [...prev.ownedOutfits, outfitId],
      outfit: outfitId,
    }));
    track("outfit_unlocked", { outfit_id: outfitId, cost_chillies: cost });
    audio.upgrade();
  }

  function handleEquipOutfit(outfitId: OutfitId) {
    if (!saveRef.current.ownedOutfits.includes(outfitId)) return;
    updateSave((prev) => ({ ...prev, outfit: outfitId }));
    audio.pop();
  }

  function handleBuyProduct(product: StoreProduct) {
    const res = purchaseProduct(product);
    if (!res.ok) {
      audio.buzz();
      return;
    }
    updateSave((prev) => {
      if (product.id === "hundi") {
        return {
          ...prev,
          chillies: prev.chillies + prev.hundiChillies,
          hundiChillies: 0,
        };
      }
      const ownedOutfits =
        product.grantsOutfit && !prev.ownedOutfits.includes(product.grantsOutfit)
          ? [...prev.ownedOutfits, product.grantsOutfit]
          : prev.ownedOutfits;
      const nextBoosters = { ...prev.boosters };
      if (product.grantsBoosters) {
        for (const [k, qty] of Object.entries(product.grantsBoosters)) {
          const bid = k as BoosterId;
          nextBoosters[bid] = (nextBoosters[bid] ?? 0) + (qty ?? 0);
        }
      }
      return {
        ...prev,
        wallet: prev.wallet + (product.rupees ?? 0),
        chillies: prev.chillies + (product.chillies ?? 0),
        adFree: prev.adFree || Boolean(product.grantsAdFree),
        starterPackBought: prev.starterPackBought || product.id === "starter_pack",
        ownedOutfits,
        outfit: product.grantsOutfit ?? prev.outfit,
        boosters: nextBoosters,
      };
    });
    audio.victoryFanfare();
  }

  function toggleSfx() {
    updateSave((prev) => ({ ...prev, sfxMuted: !prev.sfxMuted }));
  }

  function toggleMusic() {
    updateSave((prev) => ({ ...prev, musicMuted: !prev.musicMuted }));
  }

  /* ---------- delta-time requestAnimationFrame game loop ---------- */
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    let uiAccum = 0;

    const frame = (now: number) => {
      const dt = Math.min(0.1, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      const gg = G.current;
      if (gg.screen === "playing" && !gg.paused && !modalOpenRef.current) {
        const wallNow = Date.now();
        // Brief 0.55s dramatic hit-stop zoom when FEVER 2× triggers
        if (wallNow < gg.feverZoomUntil) {
          uiAccum += dt;
          if (uiAccum >= 0.04) {
            uiAccum = 0;
            force();
          }
          rafId = window.requestAnimationFrame(frame);
          return;
        }
        // Onboarding grace: pause patience & timer until very first serve on Day 1
        const onboardingGrace =
          !gg.isEndless && gg.day === 1 && !saveRef.current.bestStars[1] && gg.served === 0;

        if (!onboardingGrace) {
          gg.elapsed += dt;
          if (!gg.isEndless) gg.timeLeft -= dt;
        }
        gg.popups = gg.popups.filter((p) => (p.ttl -= dt) > 0);
        gg.confetti = gg.confetti.filter((c) => (c.ttl -= dt) > 0);

        if (gg.feverLeft > 0) gg.feverLeft = Math.max(0, gg.feverLeft - dt);
        if (gg.rushLeft > 0) gg.rushLeft = Math.max(0, gg.rushLeft - dt);

        if (!gg.isEndless && !gg.rushTriggered && gg.timeLeft <= RUSH_TRIGGER_AT && gg.timeLeft > 0) {
          gg.rushTriggered = true;
          gg.rushLeft = RUSH_DURATION;
          gg.rushBannerUntil = wallNow + 2700;
          gg.spawnTimer = Math.min(gg.spawnTimer, 1.0);
          dogSay("RUSH HOUR! ⚡", 2000);
          audio.rush();
        }

        // Endless mode triggers recurring wave intensity every 30s
        const endlessRush = gg.isEndless && gg.elapsed >= 45;
        audio.setIntensity(
          gg.feverLeft > 0 ? "fever" : gg.rushLeft > 0 || endlessRush ? "rush" : "normal"
        );

        if (gg.dogMood !== "idle" && wallNow >= gg.dogMoodUntil) {
          gg.dogMood = gg.feverLeft > 0 ? "fever" : "idle";
        } else if (gg.dogMood === "idle" && gg.feverLeft > 0) {
          gg.dogMood = "fever";
        }

        for (let i = 0; i < gg.customers.length; i++) {
          const c = gg.customers[i];
          if (!c) continue;
          if (c.status !== "waiting") {
            c.leaveLeft -= dt;
            if (c.leaveLeft <= 0) gg.customers[i] = null;
            continue;
          }
          if (!onboardingGrace) c.patience -= dt;
          if (c.patience <= 0) {
            c.status = "angry";
            c.leaveLeft = 1.0;
            gg.hearts--;
            gg.lost++;
            gg.combo = 0;
            gg.feverLeft = 0;
            gg.shakeUntil = wallNow + 460;
            gg.heartShakeUntil = wallNow + 600;
            gg.spawnTimer = Math.min(gg.spawnTimer, 1.7);
            setDogMood("sad", 1800);
            dogSay(rand(SAD_QUOTES), 1800);
            popup(`Aiyo! ${c.name} poitaanga! 😡`, 50, 26, true);
            audio.angry();
            audio.sadWhimper();
          }
        }

        for (const st of gg.stations) {
          const burnGrace = burnGraceSeconds(saveRef.current.upgrades, st.id);
          if (st.status === "cooking") {
            st.timeLeft -= dt;
            if (st.timeLeft <= 0) {
              st.status = "done";
              st.burnLeft = burnGrace;
              st.burnTotal = burnGrace;
              popup(`${recipeById(st.recipeId)?.name} Ready!`, 50, 56, false, st.recipeId);
              audio.ding();
            }
          } else if (st.status === "done" && !gg.activeBoosters.noBurn && !onboardingGrace) {
            st.burnLeft -= dt;
            if (st.burnLeft <= 0) {
              st.status = "burnt";
              gg.burnt++;
              gg.combo = 0;
              gg.feverLeft = 0;
              gg.shakeUntil = wallNow + 520;
              gg.heartShakeUntil = wallNow + 600;
              setDogMood("sad", 1450);
              dogSay("Aiyo, burnt it… 😢", 1500);
              popup("Burn aachu! 🔥", 50, 52, true);
              audio.burn();
            }
          }
        }

        gg.spawnTimer -= dt;
        if (gg.spawnTimer <= 0) {
          const wave = gg.isEndless ? Math.floor(gg.elapsed / 30) : 0;
          const baseInterval = Math.max(2.1, 6.8 - (gg.day + wave * 0.6) * 0.65);
          const rushAdjusted = gg.rushLeft > 0 || endlessRush ? baseInterval * 0.58 : baseInterval;
          gg.spawnTimer = spawnIntoEmpty() ? rushAdjusted + Math.random() * 1.4 : 0.9;
        }
        if (!gg.customers.some((c) => c?.status === "waiting")) {
          gg.spawnTimer = Math.min(gg.spawnTimer, 2.0);
        }
        if (!gg.customers.some(Boolean)) {
          gg.emptyFor += dt;
          if (gg.emptyFor >= 0.85) spawnIntoEmpty();
        } else {
          gg.emptyFor = 0;
        }

        if (gg.hearts <= 0) {
          endDay("gameover");
          audio.sadGameOver();
          force();
        } else if (!gg.isEndless && gg.timeLeft <= 0) {
          gg.timeLeft = 0;
          endDay("complete");
          audio.victoryFanfare();
          force();
        } else {
          uiAccum += dt;
          if (uiAccum >= 0.05) {
            uiAccum = 0;
            force();
          }
        }
      }

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => window.cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------- player actions ---------- */
  function tapIngredient(id: string, idx: number, total: number) {
    const gg = G.current;
    moveDog(6 + (idx / Math.max(1, total - 1)) * 54);
    if (gg.holding?.kind === "dish") {
      popup("Hands full! Serve or counter!", 50, 56);
      audio.buzz();
    } else {
      gg.holding = { kind: "ingredient", id };
      audio.pop();
    }
    force();
  }

  function startCooking(st: StationState, recipeId: string) {
    const gg = G.current;
    const recipe = recipeById(recipeId)!;
    const cookTime = Math.max(1.2, recipe.cook * cookMultiplier(saveRef.current.upgrades, gg.feverLeft > 0));
    st.status = "cooking";
    st.recipeId = recipe.id;
    st.timeLeft = cookTime;
    st.total = cookTime;
    gg.holding = null;
    moveDog(6 + STATIONS.findIndex((s) => s.id === st.id) * 18);
    popup(`${recipe.name} cooking…`, 50, 56, false, recipe.id);
    audio.sizzle();
  }

  function tapStation(st: StationState, idx: number) {
    const gg = G.current;
    moveDog(6 + idx * 18);
    const meta = stationById(st.id);
    if (!gg.isEndless && meta.unlockDay > gg.day) {
      popup(`🔒 ${meta.name} opens Day ${meta.unlockDay}!`, 50, 56);
      audio.buzz();
      force();
      return;
    }
    if (st.status === "done") {
      // Smart Grab: holding a raw ingredient automatically swaps to grab the ready dish!
      if (gg.holding?.kind === "dish") {
        popup("Hands full da! Serve dish first!", 50, 56);
        audio.buzz();
      } else {
        const swapped = gg.holding?.kind === "ingredient";
        gg.holding = { kind: "dish", id: st.recipeId! };
        st.status = "empty";
        st.recipeId = undefined;
        st.added = [];
        popup(swapped ? "Saved it! Serve! 💨" : "Got it! Serve pannu!", 50, 56, false, gg.holding.id);
        audio.pop();
      }
    } else if (st.status === "burnt") {
      st.status = "empty";
      st.recipeId = undefined;
      st.added = [];
      popup("Burnt dish trashed 🗑️", 50, 56);
      audio.trash();
    } else if (st.status === "cooking") {
      popup("Cooking… wait pannu! ♨️", 50, 56);
      audio.pop();
    } else if (st.status === "needs") {
      const recipe = recipeById(st.recipeId)!;
      const missing = recipe.ingredients.find((i) => !st.added.includes(i))!;
      if (gg.holding?.kind === "ingredient" && gg.holding.id === missing) {
        st.added.push(missing);
        startCooking(st, recipe.id);
      } else {
        popup(`Need ${ingById(missing)?.name}!`, 50, 56);
        audio.buzz();
      }
    } else {
      if (!gg.holding) {
        popup("First ingredient edu! 👇", 50, 56);
        audio.buzz();
      } else if (gg.holding.kind === "dish") {
        popup("Adha neighbour-ku kodu! 👆", 50, 56);
        audio.buzz();
      } else {
        const ing = gg.holding.id;
        const recipe = unlockedRecipes(gg.isEndless ? 5 : gg.day).find(
          (r) => r.station === st.id && r.ingredients.includes(ing)
        );
        if (!recipe) {
          popup(`Aiyo! ${ingById(ing)?.name} inga vendaam!`, 50, 56);
          gg.shakeUntil = Date.now() + 340;
          audio.buzz();
        } else if (recipe.ingredients.length === 1) {
          startCooking(st, recipe.id);
        } else {
          st.status = "needs";
          st.recipeId = recipe.id;
          st.added = [ing];
          gg.holding = null;
          const missing = recipe.ingredients.find((i) => i !== ing)!;
          popup(`Add ${ingById(missing)?.name}!`, 50, 56);
          audio.pop();
        }
      }
    }
    force();
  }

  function tapCustomer(c: Customer, idx: number) {
    const gg = G.current;
    moveDog(8 + idx * 24, "serve", 760);
    if (c.status !== "waiting") {
      force();
      return;
    }
    const want = recipeById(c.recipeId)!;
    if (gg.holding?.kind === "dish" && gg.holding.id === c.recipeId) {
      const curVenue = venueById(saveRef.current.venue);
      const patienceRatio = c.patience / c.maxPatience;
      const baseTip = Math.round(
        patienceRatio * 22 * tipMultiplier(saveRef.current.upgrades, gg.activeBoosters.doubleTips)
      );
      const comboBonus = Math.min(gg.combo * 3, 30);
      const rushAdd = gg.rushLeft > 0 ? RUSH_BONUS : 0;
      const rawSubtotal = want.price + baseTip + comboBonus + rushAdd;
      const venueBoosted = Math.round(rawSubtotal * (1 + curVenue.payBonus));
      const vipMult = c.isVip ? 2 : 1;
      const feverMult = gg.feverLeft > 0 ? 2 : 1;
      const pay = venueBoosted * vipMult * feverMult;

      gg.rupees += pay;
      gg.served++;
      if (gg.served === 1) {
        track("first_dish_served", {
          day: gg.day,
          is_endless: gg.isEndless,
          dish: want.id,
          elapsed_sec: Number(gg.elapsed.toFixed(1)),
        });
      }
      if (want.id === "dosa") gg.dosaServed++;
      if (c.isVip) gg.vipServed++;
      gg.combo++;
      gg.bestCombo = Math.max(gg.bestCombo, gg.combo);
      gg.holding = null;
      c.status = "happy";
      c.leaveLeft = 1.35;
      gg.spawnTimer = Math.min(gg.spawnTimer, 1.4);

      // Fixed: Fever re-triggers every 5 consecutive serves (x5, x10, x15...)!
      const triggeredFever =
        gg.combo > 0 && gg.combo % FEVER_COMBO_THRESHOLD === 0 && gg.feverLeft <= 0;
      if (triggeredFever) {
        gg.hitFever = true;
        gg.feverLeft = FEVER_DURATION;
        gg.feverZoomUntil = Date.now() + 550;
        gg.feverBannerUntil = Date.now() + 2600;
        setDogMood("fever", 1500);
        dogSay("VERA LEVEL FEVER! 🔥", 2000);
        burst(50, true);
        track("fever_triggered", {
          day: gg.day,
          is_endless: gg.isEndless,
          combo: gg.combo,
        });
        audio.fever();
      } else {
        dogSay(c.isVip ? "VIP Mass!" : rand(DOG_SERVE_QUOTES), 1100);
        if (c.isVip) {
          burst(22 + idx * 28, true);
          audio.vipCoin();
        } else {
          burst(22 + idx * 28, gg.feverLeft > 0);
          audio.coin(gg.combo);
        }
      }

      const tag = c.isVip ? "👑 VIP" : gg.feverLeft > 0 && !triggeredFever ? "🔥 2×" : rand(PRAISE);
      popup(`+₹${pay} ${tag}`, 22 + idx * 28, 30, true, want.id, Boolean(c.isVip || gg.feverLeft > 0));
    } else if (gg.holding?.kind === "dish") {
      c.wrongUntil = Date.now() + 1200;
      gg.heartShakeUntil = Date.now() + 550;
      gg.shakeUntil = Date.now() + 380;
      setDogMood("sad", 1100);
      dogSay("Sorry da! Wrong dish!", 1100);
      popup("Enna da idhu? 🤨", 22 + idx * 28, 28, true, want.id);
      audio.buzz();
    } else if (gg.holding?.kind === "ingredient") {
      popup("First cook pannu da! 🔥", 50, 30);
      audio.buzz();
    } else {
      popup(c.quote ?? `${c.name}: "${want.name} venum!"`, 50, 30, false, want.id);
      audio.pop();
    }
    force();
  }

  function tapCounter(idx: number) {
    const gg = G.current;
    moveDog(52 + idx * 6);
    const slot = gg.counter[idx];
    if (slot && !gg.holding) {
      gg.holding = { kind: "dish", id: slot };
      gg.counter[idx] = null;
      audio.pop();
    } else if (!slot && gg.holding?.kind === "dish") {
      gg.counter[idx] = gg.holding.id;
      gg.holding = null;
      popup("Counter-la vechachu 🍽️", 70, 48);
      audio.pop();
    } else if (slot && gg.holding) {
      popup("Hands full da!", 70, 48);
      audio.buzz();
    } else {
      popup("Empty plate 🍽️", 70, 48);
      audio.pop();
    }
    force();
  }

  function tapTrash() {
    const gg = G.current;
    moveDog(62);
    if (gg.holding) {
      popup("Trashed! 🗑️", 68, 54);
      gg.holding = null;
      audio.trash();
    } else {
      popup("Trash empty 🗑️", 68, 54);
      audio.pop();
    }
    force();
  }

  /* ---------- keyboard controls ---------- */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const gg = G.current;
      if (gg.screen !== "playing" || modalOpenRef.current) return;
      const k = e.key.toLowerCase();
      if (k === " " || k === "escape") {
        e.preventDefault();
        gg.paused = !gg.paused;
        force();
        return;
      }
      if (gg.paused) return;
      const visible = INGREDIENTS.filter((i) =>
        unlockedRecipes(gg.isEndless ? 5 : gg.day).some((r) => r.ingredients.includes(i.id))
      );
      const ingIdx = visible.findIndex((i) => i.hotkey === k);
      if (ingIdx >= 0) {
        tapIngredient(visible[ingIdx].id, ingIdx, visible.length);
        return;
      }
      const stIdx = STATIONS.findIndex((s) => s.hotkey.toLowerCase() === k);
      if (stIdx >= 0) {
        tapStation(gg.stations[stIdx], stIdx);
        return;
      }
      const custIdx = DAY_CUSTOMER_KEYS.findIndex((ck) => ck.toLowerCase() === k);
      if (custIdx >= 0) {
        const cust = gg.customers[custIdx];
        if (cust) tapCustomer(cust, custIdx);
        return;
      }
      if (k === "x") tapTrash();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------- derived state ---------- */
  const nowMs = Date.now();
  const visibleIngredients = INGREDIENTS.filter((i) =>
    unlockedRecipes(g.isEndless ? 5 : g.day).some((r) => r.ingredients.includes(i.id))
  );
  const anyCooking = g.stations.some((s) => s.status === "cooking");
  const doneStation = g.stations.find((s) => s.status === "done");
  const needsStation = g.stations.find((s) => s.status === "needs");
  const feverActive = g.feverLeft > 0;
  const rushActive = g.rushLeft > 0 || (g.isEndless && g.elapsed >= 45);
  const streakReady = canClaimStreak(save);
  const missionReady = hasClaimableMission(save);
  const freeBoosterAdsLeft = Math.max(0, MAX_BOOSTER_ADS_PER_DAY - save.adCounts.freeBooster);
  const reviveAdsLeft = Math.max(0, MAX_REVIVE_ADS_PER_DAY - save.adCounts.revive);
  const doubleAdsLeft = Math.max(0, MAX_DOUBLE_ADS_PER_DAY - save.adCounts.doubleEarnings);

  let hint = "👇 Ingredient tap pannu!";
  if (g.holding?.kind === "ingredient") {
    const r = unlockedRecipes(g.isEndless ? 5 : g.day).find(
      (x) => x.ingredients.includes(g.holding!.id) && (needsStation ? x.id === needsStation.recipeId : true)
    );
    hint =
      needsStation && r?.id === needsStation.recipeId
        ? `👉 ${stationById(needsStation.id).name}-la add pannu!`
        : r
        ? `👉 ${stationById(r.station).emoji} ${stationById(r.station).name}-la vai!`
        : "Station tap pannu!";
  } else if (g.holding?.kind === "dish") {
    const r = recipeById(g.holding.id);
    hint = `👆 ${r?.name} yaaruku? Neighbour tap!`;
  } else if (doneStation) {
    hint = `🔔 ${recipeById(doneStation.recipeId)?.name} ready! Tap!`;
  } else if (needsStation) {
    const r = recipeById(needsStation.recipeId)!;
    const missing = r.ingredients.find((i) => !needsStation.added.includes(i));
    hint = `Add ${ingById(missing)?.name} to ${stationById(needsStation.id).name}!`;
  } else if (anyCooking) {
    hint = "♨️ Cooking… innoru dish start!";
  }
  const hintDishId = g.holding?.kind === "dish" ? g.holding.id : doneStation && !g.holding ? doneStation.recipeId : undefined;
  const hintIngId =
    !g.holding && !doneStation && needsStation
      ? recipeById(needsStation.recipeId)?.ingredients.find((i) => !needsStation.added.includes(i))
      : undefined;

  const stars = g.isEndless ? Math.min(3, Math.floor(g.rupees / 600)) : starsFor(g.day, g.rupees);
  const [s1, s2, s3] = starThresholds(g.day);
  const startTheme = dayTheme(g.startDay);
  const shellStyle: CSSProperties = {
    boxSizing: "border-box",
    paddingTop: "var(--safe-area-inset-top)",
    paddingBottom: "var(--safe-area-inset-bottom)",
    paddingLeft: "var(--safe-area-inset-left)",
    paddingRight: "var(--safe-area-inset-right)",
  };

  let content: ReactNode = null;

  /* ================= START SCREEN ================= */
  if (g.screen === "start") {
    const nextUnlocks = RECIPES.filter((r) => r.unlockDay === g.startDay + 1);
    content = (
      <div className="mx-auto flex h-full w-full max-w-[430px] flex-col overflow-y-auto bg-[var(--cream)] sm:h-[min(calc(100dvh-2rem),840px)] sm:rounded-[28px] sm:border-4 sm:border-[var(--ink)] sm:shadow-[8px_8px_0_var(--ink)]">
        <div className="wall relative px-3.5 pb-2 pt-2.5 text-center">
          <div className="mb-1.5 flex items-center justify-between gap-1.5">
            <div className="flex items-center gap-1">
              <span className="chunk-sm rounded-full bg-[var(--ink)] px-2.5 py-0.5 text-[12.5px] font-extrabold text-[var(--turmeric)]">
                ₹{save.wallet}
              </span>
              <span className="chunk-sm rounded-full bg-[var(--ink)] px-2 py-0.5 text-[12.5px] font-extrabold text-[#ff8fab]">
                🌶️{save.chillies}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setStreakOpen(true)}
                aria-label="Daily login streak"
                className="chunk-sm relative rounded-full bg-white p-1.5"
              >
                <Calendar size={14} strokeWidth={2.8} />
                {streakReady && (
                  <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border border-[var(--ink)] bg-[var(--chilli)]" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setMissionsOpen(true)}
                aria-label="Daily missions"
                className="chunk-sm relative rounded-full bg-[var(--pink)] p-1.5"
              >
                <Target size={14} strokeWidth={2.8} />
                {missionReady && (
                  <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border border-[var(--ink)] bg-[var(--chilli)]" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setBookOpen(true)}
                aria-label="Recipe book"
                className="chunk-sm rounded-full bg-[var(--sky)] p-1.5"
              >
                <BookOpen size={14} strokeWidth={2.8} />
              </button>
              <button
                type="button"
                onClick={() => openHub("upgrades")}
                className="chunk-sm flex items-center gap-1 rounded-full bg-[var(--turmeric)] px-2.5 py-1 text-[12px] font-extrabold"
              >
                <ShoppingBag size={13} strokeWidth={2.8} /> Hub
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center gap-1.5">
            <button
              type="button"
              onClick={() => openHub("venues")}
              className="chunk-sm inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11.5px] font-extrabold"
            >
              <span>{activeVenue.emoji}</span>
              <span>{activeVenue.name}</span>
              {activeVenue.payBonus > 0 && (
                <span className="text-[var(--leaf)]">+{Math.round(activeVenue.payBonus * 100)}% ₹</span>
              )}
            </button>
            <button
              type="button"
              onClick={toggleMusic}
              aria-label={save.musicMuted ? "Unmute music" : "Mute music"}
              className={`chunk-sm rounded-full p-1 ${
                save.musicMuted ? "bg-neutral-200 text-neutral-500" : "bg-[var(--turmeric)] text-[var(--ink)]"
              }`}
            >
              <Music size={12} strokeWidth={2.8} />
            </button>
            <button
              type="button"
              onClick={toggleSfx}
              aria-label={save.sfxMuted ? "Unmute sound effects" : "Mute sound effects"}
              className={`chunk-sm rounded-full p-1 ${
                save.sfxMuted ? "bg-neutral-200 text-neutral-500" : "bg-white text-[var(--ink)]"
              }`}
            >
              {save.sfxMuted ? <VolumeX size={12} strokeWidth={2.8} /> : <Volume2 size={12} strokeWidth={2.8} />}
            </button>
          </div>

          <h1 className="mt-1 text-[clamp(26px,7.5vw,34px)] font-extrabold leading-[0.96]">
            Namma Veetu Dog Kitchen
          </h1>

          <div className="relative mx-auto -mb-1 mt-4 h-[156px] w-[156px]">
            <DogChef
              mood="idle"
              outfit={save.outfit}
              alt="Namma Veetu Dog in his lungi holding a spatula"
              className="h-full w-full"
            />
            <div className="anim-bob chunk-sm absolute -right-10 top-3 flex rotate-6 items-center gap-1 rounded-2xl bg-white px-2 py-0.5 text-[12.5px] font-extrabold">
              Saptiya? <DishImg id="dosa" className="h-6 w-8" />
            </div>
            <div
              className="anim-bob chunk-sm absolute -left-10 top-14 -rotate-6 rounded-2xl bg-[var(--turmeric)] px-2 py-0.5 text-[12.5px] font-extrabold"
              style={{ animationDelay: "0.4s" }}
            >
              Seekiram!
            </div>
          </div>
        </div>

        <div className="px-3.5 pb-4 pt-2">
          <div className="grid grid-cols-5 gap-1.5" role="group" aria-label="Choose starting day">
            {DAY_THEMES.map((t) => {
              const unlocked = t.day <= save.highestDay;
              const best = save.bestStars[t.day] ?? 0;
              const selected = g.startDay === t.day;
              return (
                <button
                  key={t.day}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => {
                    g.startDay = t.day;
                    audio.pop();
                    force();
                  }}
                  className={`chunk-sm flex flex-col items-center rounded-2xl px-1 py-1 text-center transition ${
                    selected
                      ? "bg-[var(--chilli)] text-white"
                      : unlocked
                      ? "bg-white"
                      : "bg-neutral-200 opacity-65"
                  }`}
                >
                  <span className="text-[11.5px] font-extrabold leading-none">
                    {unlocked ? `Day ${t.day}` : <Lock size={11} className="inline" />}
                  </span>
                  <span className="mt-0.5 flex gap-0.5 text-[8.5px] leading-none">
                    {[1, 2, 3].map((n) => (
                      <span key={n} className={n <= best ? "opacity-100" : "opacity-25"}>
                        ⭐
                      </span>
                    ))}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="chunk-sm mt-2 rounded-2xl bg-white px-2.5 py-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[14px] font-extrabold leading-tight">
                {startTheme.emoji} {startTheme.title}
              </p>
              <span className="rounded-full bg-[var(--cream)] px-2 py-0.5 text-[10.5px] font-extrabold text-neutral-600">
                {startTheme.duration}s
              </span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {unlockedRecipes(g.startDay).map((r) => (
                <span
                  key={r.id}
                  className="flex items-center gap-1 rounded-xl border-2 border-[var(--ink)] py-0.5 pl-1 pr-2 text-[11.5px] font-extrabold"
                  style={{ background: r.color }}
                >
                  <DishImg id={r.id} className="h-6 w-8" /> {r.name}
                </span>
              ))}
              {nextUnlocks.map((r) => (
                <span
                  key={r.id}
                  className="flex items-center gap-1 rounded-xl border-2 border-dashed border-[var(--ink)] bg-neutral-200 py-0.5 pl-1 pr-2 text-[11.5px] font-extrabold text-neutral-500"
                >
                  <DishImg id={r.id} className="h-6 w-8 opacity-50 grayscale" /> 🔒 {r.name}
                </span>
              ))}
            </div>
          </div>

          {/* Pre-Shift Masala Boosters (with always-available Free Ad option!) */}
          <div className="mt-2">
            <p className="mb-1 text-[11px] font-extrabold uppercase tracking-wide text-neutral-600">
              Pre-Shift Boosters
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {BOOSTERS.map((b) => {
                const count = save.boosters[b.id];
                const armed = armedBoosters[b.id] && count > 0;
                return (
                  <div key={b.id} className="flex flex-col gap-1">
                    <button
                      type="button"
                      onClick={() => toggleOrBuyBooster(b.id)}
                      className={`chunk-sm flex flex-col items-center rounded-xl px-1 py-1.5 text-center text-[11px] font-extrabold leading-tight ${
                        armed ? "anim-glow bg-[#c8f7c5]" : "bg-white"
                      }`}
                    >
                      <span className="text-[17px] leading-none">{b.emoji}</span>
                      <span className="mt-0.5">{b.shortName}</span>
                      <span className="text-[9.5px] font-extrabold text-neutral-600">
                        {armed ? "ARMED ✓" : count > 0 ? `Own: ${count}` : `₹${b.costRupees}`}
                      </span>
                    </button>
                    {count === 0 && freeBoosterAdsLeft > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          pendingAdBoosterRef.current = b.id;
                          setActiveAd("free_booster");
                        }}
                        className="rounded-lg border border-[var(--ink)] bg-[var(--turmeric)] py-0.5 text-[9.5px] font-extrabold leading-none"
                      >
                        🎬 Free ({freeBoosterAdsLeft})
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-2.5 flex gap-2">
            <button
              type="button"
              onClick={() => startDay(g.startDay)}
              className="chunk anim-wiggle flex-1 rounded-3xl bg-[var(--leaf)] py-3 text-[20px] font-extrabold text-white"
            >
              ▶ Start Day {g.startDay}
            </button>
            <button
              type="button"
              onClick={() => startShift(5, true)}
              title="Endless Thiruvizha Rush Mode"
              className="chunk flex flex-col items-center justify-center rounded-3xl bg-[var(--chilli)] px-3.5 py-2 text-[11px] font-extrabold leading-none text-white"
            >
              <InfinityIcon size={18} strokeWidth={3} />
              <span className="mt-0.5">Endless</span>
            </button>
          </div>

          <div className="mt-2 grid grid-cols-3 gap-1.5 text-[11.5px] font-extrabold">
            <button
              type="button"
              onClick={() => openHub("venues")}
              className="chunk-sm rounded-xl bg-[#ffd166] py-1.5"
            >
              🏪 Venues
            </button>
            <button
              type="button"
              onClick={() => openHub("wardrobe")}
              className="chunk-sm rounded-xl bg-[#ff8fab] py-1.5"
            >
              😎 Wardrobe
            </button>
            <button
              type="button"
              onClick={() => openHub("store")}
              className="chunk-sm rounded-xl bg-[#b7e4c7] py-1.5"
            >
              💎 Store
            </button>
          </div>

          <button
            type="button"
            onClick={() => setBetaOpen(true)}
            className="chunk-sm mt-2 flex w-full items-center justify-center gap-1.5 rounded-2xl bg-[var(--ink)] py-1.5 text-[12px] font-extrabold text-[var(--turmeric)]"
          >
            📱 Join Android Play Store Launch
          </button>

          {(save.scores.length > 0 || save.endlessBest > 0) && (
            <div className="chunk-sm mt-2.5 rounded-2xl bg-[var(--turmeric)] px-3 py-1.5">
              <div className="flex items-center justify-between">
                <p className="text-[12.5px] font-extrabold">🏆 Best Shifts</p>
                {save.endlessBest > 0 && (
                  <span className="text-[11px] font-extrabold">♾️ ₹{save.endlessBest}</span>
                )}
              </div>
              <ul className="mt-0.5 space-y-0.5">
                {save.scores.slice(0, 3).map((s, i) => (
                  <li key={i} className="flex justify-between text-[12px] font-extrabold">
                    <span>
                      Day {s.day} · {s.served} served · {"⭐".repeat(s.stars) || "—"}
                    </span>
                    <span>₹{s.rupees}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    );
  }

  /* ================= DAY END ================= */
  else if (g.screen === "complete" || g.screen === "gameover") {
    const over = g.screen === "gameover";
    const nextUnlocks = g.isEndless ? [] : RECIPES.filter((r) => r.unlockDay === g.day + 1);
    content = (
      <div className="relative mx-auto flex h-full w-full max-w-[430px] flex-col overflow-y-auto bg-[var(--cream)] px-4 pb-4 pt-3 text-center sm:h-[min(calc(100dvh-2rem),840px)] sm:rounded-[28px] sm:border-4 sm:border-[var(--ink)] sm:shadow-[8px_8px_0_var(--ink)]">
        {!over &&
          Array.from({ length: 24 }).map((_, i) => (
            <span
              key={i}
              className="anim-confetti pointer-events-none absolute top-0 h-3 w-2 rounded-sm"
              style={{
                left: `${(i * 41) % 100}%`,
                background: ["#e63946", "#ffb703", "#2a9d4a", "#4361ee", "#ff8fab"][i % 5],
                animationDelay: `${(i % 7) * 0.11}s`,
              }}
            />
          ))}
        <h1 className="text-[clamp(22px,7vw,32px)] font-extrabold leading-none">
          {g.isEndless
            ? `♾️ Endless Run: ₹${g.rupees}`
            : over
            ? "Aiyo! Ellarum poitaanga 😡"
            : `Day ${g.day} Complete! 🎉`}
        </h1>
        <div className="relative mx-auto mt-1.5 flex flex-col items-center">
          <div className="chunk-sm relative z-30 mb-3 rounded-full bg-white px-3 py-0.5 text-[11.5px] font-extrabold">
            {over
              ? "Paavam me… try again together? 🥺"
              : stars === 3
              ? "WE DID IT! Best team ever! 🎉"
              : stars >= 1
              ? "Yay! Neighbours loved it! 💖"
              : "Let's beat it next shift! 💪"}
          </div>
          <DogChef
            mood={over ? "heartbroken" : "victory"}
            outfit={save.outfit}
            crown={!over && stars === 3}
            showBadge
            alt="Namma Veetu Dog in his lungi holding a spatula"
            className="h-[132px] w-[132px]"
          />
        </div>
        <div className="mt-1.5 text-[30px] leading-none" aria-label={`${stars} of 3 stars`}>
          {[1, 2, 3].map((n) => (
            <span
              key={n}
              className="anim-star"
              style={{
                animationDelay: `${n * 0.18}s`,
                opacity: n <= stars ? 1 : 0.25,
                filter: n <= stars ? "none" : "grayscale(1)",
              }}
            >
              <Star size={30} className="inline" fill={n <= stars ? "#ffb703" : "#ccc"} color="#2b1608" strokeWidth={2.2} />
            </span>
          ))}
        </div>

        {/* Rewarded Ad High-Value Offers (capped per day) */}
        {over && !g.revivedOnce && (
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            <button
              type="button"
              disabled={reviveAdsLeft <= 0}
              onClick={() => setActiveAd("revive")}
              className={`chunk-sm flex items-center justify-center gap-1 rounded-2xl py-2 text-[12.5px] font-extrabold ${
                reviveAdsLeft > 0
                  ? "anim-glow bg-[var(--chilli)] text-white"
                  : "bg-neutral-200 text-neutral-400"
              }`}
            >
              <Play size={14} strokeWidth={3} /> Save Him! (Ad)
            </button>
            <button
              type="button"
              disabled={save.chillies < REVIVE_CHILLI_COST}
              onClick={reviveWithChillies}
              className={`chunk-sm rounded-2xl py-2 text-[12.5px] font-extrabold ${
                save.chillies >= REVIVE_CHILLI_COST
                  ? "bg-[#ff8fab] text-[var(--ink)]"
                  : "bg-neutral-200 text-neutral-400"
              }`}
            >
              Revive ({REVIVE_CHILLI_COST} 🌶️)
            </button>
          </div>
        )}

        {!over && !g.doubleClaimed && g.rupees > 0 && doubleAdsLeft > 0 && (
          <button
            type="button"
            onClick={() => setActiveAd("double_earnings")}
            className="chunk-sm anim-glow mt-2 flex w-full items-center justify-center gap-1.5 rounded-2xl bg-[var(--turmeric)] py-2 text-[14px] font-extrabold"
          >
            <Play size={15} strokeWidth={3} /> Watch Ad → 2× Earnings (+₹{g.rupees})!
          </button>
        )}

        <div className="chunk-sm mt-2 flex items-center justify-between rounded-2xl bg-[var(--ink)] px-3 py-1.5 text-white">
          <span className="text-[11.5px] font-bold text-white/80">
            Banked {g.hundiAdded > 0 ? `(+${g.hundiAdded}🌶️ Hundi)` : ""}
          </span>
          <span className="text-[15.5px] font-extrabold text-[var(--turmeric)]">
            +₹{g.walletAdded} (Total ₹{save.wallet})
          </span>
        </div>

        <div className="mt-2 grid grid-cols-2 gap-1.5">
          {[
            { label: "💰 Earned", value: `₹${g.rupees}` },
            { label: "😋 Served / VIP", value: `${g.served} / ${g.vipServed}` },
            { label: "🔥 Best combo", value: `x${g.bestCombo}` },
            { label: "😡 Angry / Burnt", value: `${g.lost} / ${g.burnt}` },
          ].map((s) => (
            <div key={s.label} className="chunk-sm rounded-2xl bg-white px-2 py-1.5">
              <div className="text-[10.5px] font-extrabold uppercase tracking-wide text-neutral-500">{s.label}</div>
              <div className="text-[19px] font-extrabold leading-none">{s.value}</div>
            </div>
          ))}
        </div>

        {nextUnlocks.length > 0 && !over && (
          <div className="chunk-sm mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-2xl bg-[var(--pink)] px-3 py-1 text-[13px] font-extrabold">
            <span>🔓 Next dish:</span>
            {nextUnlocks.map((r) => (
              <span key={r.id} className="flex items-center gap-1">
                <DishImg id={r.id} className="h-7 w-10" /> {r.name}
              </span>
            ))}
          </div>
        )}

        <div className="mt-2 space-y-1.5">
          <button
            type="button"
            onClick={() => setShareOpen(true)}
            className="chunk-sm flex w-full items-center justify-center gap-1.5 rounded-2xl bg-[var(--sky)] py-2 text-[14px] font-extrabold"
          >
            <Share2 size={15} strokeWidth={2.8} />
            {save.adCounts.dailyShareClaimed
              ? "Share Shift Scorecard"
              : `Share Shift Scorecard (+${DAILY_SHARE_CHILLIES} 🌶️)`}
          </button>

          {!over && !g.isEndless && (
            <button
              type="button"
              onClick={() => startDay(g.day + 1)}
              className="chunk flex w-full items-center justify-center gap-2 rounded-3xl bg-[var(--leaf)] py-2.5 text-[18px] font-extrabold text-white"
            >
              Day {g.day + 1} — More neighbours! <ArrowRight size={19} strokeWidth={3} />
            </button>
          )}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => openHub("venues")}
              className="chunk-sm flex items-center justify-center gap-1 rounded-2xl bg-[var(--turmeric)] py-2 text-[14px] font-extrabold"
            >
              <ShoppingBag size={16} strokeWidth={2.8} /> Empire Hub
            </button>
            <button
              type="button"
              onClick={() => startShift(g.day, g.isEndless)}
              className="chunk-sm flex items-center justify-center gap-1 rounded-2xl bg-white py-2 text-[14px] font-extrabold"
            >
              <RotateCcw size={16} strokeWidth={2.8} /> {over ? "Retry" : "Replay"}
            </button>
          </div>
          <button
            type="button"
            onClick={() => setBetaOpen(true)}
            className="chunk-sm mt-1 flex w-full items-center justify-center gap-1 rounded-2xl bg-[var(--ink)] py-1.5 text-[12px] font-extrabold text-[var(--turmeric)]"
          >
            📱 Join Android Play Store Launch
          </button>
          <button
            type="button"
            onClick={goHome}
            className="chunk-sm mx-auto flex items-center gap-1.5 rounded-full bg-white px-5 py-1 text-[13.5px] font-extrabold"
          >
            <Home size={14} strokeWidth={3} /> Home
          </button>
        </div>
      </div>
    );
  }

  /* ================= GAMEPLAY ================= */
  else {
    const shaking = nowMs < g.shakeUntil;
    const heartShaking = nowMs < g.heartShakeUntil;
    const feverZooming = nowMs < g.feverZoomUntil;
    const showRushBanner = nowMs < g.rushBannerUntil;
    const showFeverBanner = nowMs < g.feverBannerUntil;
    const showDogSpeech = g.dogSpeech && nowMs < g.dogSpeechUntil;
    const holdingLabel = g.holding
      ? g.holding.kind === "ingredient"
        ? ingById(g.holding.id)?.name ?? g.holding.id
        : `${recipeById(g.holding.id)?.name}`
      : "🐾 Empty hands";

    content = (
      <div
        ref={gameShellRef}
        onPointerDown={(e) => spawnTapRipple(e.clientX, e.clientY)}
        className={`relative mx-auto flex h-full w-full max-w-[430px] flex-col overflow-hidden bg-[var(--cream)] sm:h-[min(calc(100dvh-2rem),840px)] sm:rounded-[28px] sm:border-4 sm:border-[var(--ink)] sm:shadow-[8px_8px_0_var(--ink)] ${
          shaking ? "anim-shake" : ""
        } ${feverActive ? "anim-fever-frame" : ""}`}
      >
        {/* Expanding golden tap ripples for crisp visual touch feedback */}
        {tapRipples.map((rp) => (
          <span
            key={rp.id}
            aria-hidden="true"
            className="anim-tap-ripple pointer-events-none fixed z-[80] h-11 w-11 rounded-full border-[3px] border-white bg-[var(--turmeric)]/40 shadow-[0_0_12px_rgba(255,183,3,0.9)]"
            style={{ position: "absolute", left: rp.x, top: rp.y }}
          />
        ))}

        {/* HUD with Live Star Meter */}
        <div className="flex items-center gap-1.5 bg-[var(--ink)] px-2 py-1 text-white">
          <div className="shrink-0">
            <h1 className="text-[13px] font-extrabold leading-none">
              {g.isEndless ? "♾️" : activeVenue.emoji} {g.isEndless ? "END" : `D${g.day}`}
            </h1>
            <div
              className={`mt-0.5 flex items-center ${heartShaking ? "anim-heart-shake" : ""}`}
              aria-label={`${g.hearts} hearts left`}
            >
              {Array.from({ length: g.maxHearts }).map((_, i) => (
                <Heart
                  key={i}
                  size={13}
                  fill={i < g.hearts ? "#e63946" : "#555"}
                  color={i < g.hearts ? "#ff8fab" : "#777"}
                />
              ))}
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1 text-[12.5px] font-extrabold leading-none">
              <span className={!g.isEndless && g.timeLeft < 15 ? "text-[#ff8fab]" : ""}>
                ⏱ {g.isEndless ? `${Math.floor(g.elapsed)}s` : `${Math.ceil(g.timeLeft)}s`}
              </span>
              {rushActive && (
                <span className="flex items-center gap-0.5 rounded bg-[var(--chilli)] px-1 py-0.5 text-[9.5px] leading-none">
                  <Zap size={9} /> RUSH
                </span>
              )}
              <span className="ml-auto flex items-center gap-1 text-[14px] text-[var(--turmeric)]">
                ₹{g.rupees}
                {!g.isEndless && (
                  <span className="flex items-center" aria-label={`${stars} stars earned`}>
                    {[s1, s2, s3].map((thresh, i) => (
                      <Star
                        key={i}
                        size={11}
                        fill={g.rupees >= thresh ? "#ffb703" : "#4b5563"}
                        color={g.rupees >= thresh ? "#2b1608" : "#6b7280"}
                        strokeWidth={2}
                      />
                    ))}
                  </span>
                )}
              </span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full border border-white/60 bg-white/20">
              <div
                className={`h-full rounded-full transition-[width] duration-75 ${
                  g.isEndless
                    ? "bg-[var(--turmeric)]"
                    : g.timeLeft < 15
                    ? "bg-[var(--chilli)]"
                    : rushActive
                    ? "bg-[var(--turmeric)]"
                    : "bg-[var(--leaf)]"
                }`}
                style={{
                  width: g.isEndless
                    ? `${Math.min(100, ((g.elapsed % 30) / 30) * 100)}%`
                    : `${Math.max(0, (g.timeLeft / g.duration) * 100)}%`,
                }}
              />
            </div>
          </div>

          <div
            className={`flex shrink-0 items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[12px] font-extrabold ${
              feverActive
                ? "bg-[var(--turmeric)] text-[var(--ink)]"
                : g.combo >= 2
                ? "bg-[var(--chilli)] text-white"
                : "bg-white/20 text-white"
            }`}
          >
            <Flame size={12} />x{g.combo}
          </div>

          <button
            type="button"
            aria-label={save.musicMuted ? "Unmute music" : "Mute music"}
            onClick={toggleMusic}
            className={`shrink-0 rounded-full p-1.5 ${
              save.musicMuted ? "bg-white/10 text-white/50" : "bg-white/25 text-[var(--turmeric)]"
            }`}
          >
            <Music size={14} />
          </button>
          <button
            type="button"
            aria-label={save.sfxMuted ? "Unmute sounds" : "Mute sounds"}
            onClick={toggleSfx}
            className="shrink-0 rounded-full bg-white/20 p-1.5"
          >
            {save.sfxMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
          <button
            type="button"
            aria-label="Pause game"
            onClick={() => {
              g.paused = true;
              force();
            }}
            className="shrink-0 rounded-full bg-white/20 p-1.5"
          >
            <Pause size={14} />
          </button>
        </div>

        {(feverActive || g.activeBoosters.noBurn || g.activeBoosters.doubleTips || g.vipBellRemaining > 0) && (
          <div className="flex flex-wrap items-center justify-center gap-1.5 bg-[var(--turmeric)] px-2 py-0.5 text-[10.5px] font-extrabold text-[var(--ink)]">
            {feverActive && <span>🔥 FEVER 2× ({Math.ceil(g.feverLeft)}s)</span>}
            {g.activeBoosters.noBurn && <span>🛡️ NO-BURN</span>}
            {g.activeBoosters.doubleTips && <span>🪙 2× TIPS</span>}
            {g.vipBellRemaining > 0 && <span>👑 {g.vipBellRemaining} VIP</span>}
          </div>
        )}

        <div className={`${feverActive ? "wall-fever" : "wall"} relative px-1.5 pb-1.5 pt-2`}>
          <div className="grid grid-cols-3 gap-1.5">
            {g.customers.map((c, idx) => {
              if (!c) {
                return (
                  <div
                    key={`empty-${idx}`}
                    className="flex h-[164px] flex-col items-center justify-center rounded-2xl border-[3px] border-dashed border-[var(--ink)]/35 bg-white/40 text-[30px]"
                  >
                    🚪
                    <span className="text-[12px] font-extrabold text-neutral-500">waiting…</span>
                  </div>
                );
              }
              const want = recipeById(c.recipeId)!;
              const ratio = Math.max(0, c.patience / c.maxPatience);
              const canServe = g.holding?.kind === "dish" && g.holding.id === c.recipeId && c.status === "waiting";
              const isWrong = Boolean(c.wrongUntil && nowMs < c.wrongUntil);
              const isHappyWait = c.status === "waiting" && ratio > 0.65;
              const isImpatient = c.status === "waiting" && ratio <= 0.4 && ratio > 0.2;
              const isFuming = c.status === "waiting" && ratio <= 0.2;
              const avatarState: AvatarState =
                c.status === "happy"
                  ? "served"
                  : c.status === "angry" || isWrong
                  ? "angry"
                  : isFuming
                  ? "fuming"
                  : isImpatient
                  ? "impatient"
                  : isHappyWait
                  ? "happy"
                  : "waiting";
              const moodEmoji =
                c.status === "happy"
                  ? "💖"
                  : c.status === "angry"
                  ? "💨"
                  : isWrong
                  ? "🤨"
                  : isHappyWait
                  ? "😊"
                  : isImpatient
                  ? "😤"
                  : isFuming
                  ? "🤬"
                  : "🙂";
              return (
                <button
                  key={`cust-${c.id}`}
                  type="button"
                  onClick={() => tapCustomer(c, idx)}
                  aria-label={`${c.name} wants ${want.name}${c.isVip ? " (VIP double pay)" : ""}`}
                  className={`chunk-sm relative flex h-[164px] min-w-0 flex-col items-center rounded-2xl px-1 pb-1 pt-1 ${
                    c.status === "happy"
                      ? "anim-chew bg-[#c8f7c5]"
                      : c.status === "angry" || isWrong
                      ? "anim-panic bg-[#fecaca]"
                      : canServe
                      ? "anim-glow bg-[#c8f7c5]"
                      : isFuming
                      ? "anim-fuming bg-[#ffe4e6]"
                      : isImpatient
                      ? "anim-impatient bg-[#fff3cd]"
                      : c.isVip
                      ? "anim-vip bg-[#fff8dc]"
                      : "anim-pop bg-white"
                  }`}
                >
                  <span className="absolute -left-1.5 -top-1.5 z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[var(--ink)] bg-white text-[12px] leading-none shadow-[1px_1px_0_var(--ink)]">
                    {moodEmoji}
                  </span>

                  {(isFuming || isWrong) && (
                    <span className="anim-angry-puff pointer-events-none absolute right-5 top-0.5 z-20 text-[16px] leading-none">
                      💢
                    </span>
                  )}

                  {c.isVip && (
                    <span className="absolute -top-2.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-0.5 whitespace-nowrap rounded-full border-2 border-[var(--ink)] bg-[var(--turmeric)] px-2 py-0 text-[10.5px] font-extrabold leading-tight shadow-[1px_1px_0_var(--ink)]">
                      <Crown size={10} strokeWidth={3} /> VIP 2×
                    </span>
                  )}
                  <span className="keycap absolute right-1 top-1 z-10">{DAY_CUSTOMER_KEYS[idx]}</span>

                  {isWrong ? (
                    <span className="my-auto rounded-xl border-2 border-[var(--ink)] bg-[var(--chilli)] px-1.5 py-0.5 text-[11.5px] font-extrabold leading-tight text-white">
                      Enna da idhu? 🤨
                    </span>
                  ) : c.status === "waiting" ? (
                    <>
                      <span
                        className="anim-bob flex w-full max-w-full flex-col items-center rounded-xl border-2 border-[var(--ink)] px-1 py-0.5"
                        style={{ background: want.color }}
                      >
                        <DishImg id={want.id} className="h-[46px] w-[72px]" />
                        <span className="max-w-full truncate text-[13.5px] font-extrabold leading-none">{want.name}</span>
                      </span>
                      <span
                        className={`mt-0.5 flex items-center justify-center gap-0.5 text-[10.5px] font-extrabold leading-none ${
                          isFuming ? "text-[var(--chilli)]" : isImpatient ? "text-[#b45309]" : "text-neutral-600"
                        }`}
                      >
                        {isFuming ? (
                          "Leaving!!"
                        ) : isImpatient ? (
                          "Seekiram!"
                        ) : (
                          <>
                            {want.ingredients.map((i, k) => (
                              <span key={i} className="inline-flex items-center gap-0.5">
                                {k > 0 && <span className="text-[9px]">+</span>}
                                <IngredientIcon id={i} className="h-3.5 w-3.5" />
                              </span>
                            ))}
                            <span className="mx-0.5 text-[9px]">→</span>
                            <span>{stationById(want.station).emoji}</span>
                          </>
                        )}
                      </span>
                    </>
                  ) : c.status === "happy" ? (
                    <div className="my-auto flex flex-col items-center gap-0.5">
                      <DishImg id={want.id} className="h-[36px] w-[58px]" />
                      <span className="rounded-xl border-2 border-[var(--ink)] bg-[var(--turmeric)] px-2 py-0.5 text-[11px] font-extrabold leading-tight">
                        *munch* 😋
                      </span>
                    </div>
                  ) : (
                    <span className="my-auto rounded-xl border-2 border-[var(--ink)] bg-[var(--chilli)] px-2 py-0.5 text-[12px] font-extrabold leading-tight text-white">
                      Poiten! 😡
                    </span>
                  )}
                  <NeighbourAvatar name={c.name} state={avatarState} className="mt-auto h-[44px] w-[44px]" />
                  <span className="w-full shrink-0 truncate text-center text-[13.5px] font-extrabold leading-tight">{c.name}</span>
                  <span className="mt-0.5 h-2 w-full shrink-0 overflow-hidden rounded-full border border-[var(--ink)] bg-neutral-200">
                    <span
                      className={`block h-full transition-[width] duration-75 ${
                        ratio > 0.5 ? "bg-[var(--leaf)]" : ratio > 0.25 ? "bg-[var(--turmeric)]" : "bg-[var(--chilli)]"
                      }`}
                      style={{ width: `${c.status === "happy" ? 100 : ratio * 100}%` }}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative min-h-[150px] flex-1 overflow-hidden">
          <KitchenScene
            venue={save.venue}
            customers={g.customers}
            anyCooking={anyCooking}
            feverActive={feverActive}
            rushActive={rushActive}
            dogX={g.dogX}
          />

          {showRushBanner && (
            <div className="anim-banner chunk-sm pointer-events-none absolute left-1/2 top-2 z-40 whitespace-nowrap rounded-full bg-[var(--chilli)] px-3.5 py-1 text-[15px] font-extrabold text-white">
              ⚡ RUSH HOUR! +₹{RUSH_BONUS} per order!
            </div>
          )}
          {showFeverBanner && (
            <div className="anim-banner chunk-sm pointer-events-none absolute left-1/2 top-11 z-40 whitespace-nowrap rounded-full bg-[var(--turmeric)] px-3.5 py-1 text-[15px] font-extrabold text-[var(--ink)]">
              🔥 FEVER MODE! 2× PAY &amp; SPEED!
            </div>
          )}

          {g.confetti.map((c) => (
            <span
              key={c.id}
              className="anim-confetti pointer-events-none absolute top-2 z-20 h-3 w-2 rounded-sm"
              style={{ left: `${c.x}%`, background: c.color, animationDelay: `${c.delay}s` }}
            />
          ))}
          {g.popups.map((p) => (
            <div
              key={p.id}
              className={`anim-float-up pointer-events-none absolute z-30 flex items-center gap-1 whitespace-nowrap rounded-full border-[2.5px] border-[var(--ink)] px-2.5 py-0.5 font-extrabold shadow-[3px_3px_0_var(--ink)] ${
                p.gold
                  ? "bg-[var(--turmeric)] text-[17px] text-[var(--ink)]"
                  : p.big
                  ? "bg-[var(--turmeric)] text-[16px]"
                  : "bg-white text-[13.5px]"
              }`}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
            >
              {p.recipeId && <DishImg id={p.recipeId} className="h-7 w-10" />}
              {p.text}
            </div>
          ))}

          <div className="absolute right-0 top-1/2 z-20 -translate-y-1/2 rounded-l-xl border-y-[2.5px] border-l-[2.5px] border-[var(--ink)] bg-[#6f4425]/95 px-0.5 pb-1 pt-0.5 shadow-[-2px_3px_0_var(--ink)]">
            <p className="mb-0.5 text-center text-[7.5px] font-extrabold uppercase tracking-wider text-[#ffd166]">
              Ctr
            </p>
            <div className="flex flex-col gap-1">
              {g.counter.map((slot, idx) => (
                <button
                  key={`ctr-${idx}`}
                  type="button"
                  onClick={() => tapCounter(idx)}
                  aria-label={slot ? `Counter plate with ${recipeById(slot)?.name}` : "Empty counter plate"}
                  className={`chunk-sm flex h-[32px] w-[40px] flex-col items-center justify-center rounded-lg text-[15px] ${
                    slot ? "bg-white" : "bg-[#fff3d6]/85"
                  } ${!slot && g.holding?.kind === "dish" ? "anim-glow" : ""}`}
                >
                  {slot ? (
                    <>
                      <DishImg id={slot} className="h-[24px] w-[36px]" />
                    </>
                  ) : (
                    "🍽️"
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* 0.55s FEVER 2× dramatic golden sunburst hit-stop overlay */}
          {feverZooming && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[22] flex items-start justify-center pt-2"
              style={{
                background:
                  "repeating-conic-gradient(from 0deg, rgba(255,183,3,0.45) 0deg 15deg, rgba(255,243,214,0.08) 15deg 30deg)",
              }}
            >
              <span className="chunk anim-pop rounded-full bg-[var(--chilli)] px-4 py-1 text-[20px] font-extrabold tracking-wide text-[var(--turmeric)]">
                🔥 FEVER 2×!! 🔥
              </span>
            </div>
          )}

          <div
            className={`absolute bottom-0 z-[25] flex h-[min(100%,240px)] w-[44%] flex-col items-center justify-end transition-[left] duration-300 ease-out ${
              feverZooming ? "anim-fever-zoom" : ""
            }`}
            style={{ left: `${feverZooming ? 28 : g.dogX}%` }}
          >
            <div className="anim-bob chunk-sm relative z-20 mb-7 flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-white px-2.5 py-0.5 text-[11.5px] font-extrabold">
              {g.holding?.kind === "dish" && <DishImg id={g.holding.id} className="h-7 w-9" />}
              {g.holding?.kind === "ingredient" && <IngredientIcon id={g.holding.id} className="h-5 w-5" />}
              {holdingLabel}
            </div>

            {showDogSpeech && (
              <div className="anim-pop chunk-sm pointer-events-none absolute -right-5 top-8 z-20 whitespace-nowrap rounded-2xl bg-[var(--turmeric)] px-2 py-0.5 text-[11.5px] font-extrabold">
                {g.dogSpeech}
              </div>
            )}

            <DogChef
              mood={
                g.dogMood !== "idle"
                  ? g.dogMood
                  : feverActive
                  ? "fever"
                  : anyCooking
                  ? "cooking"
                  : "idle"
              }
              outfit={save.outfit}
              flip={g.dogFlip}
              showBadge={g.dogMood === "sad"}
              alt="Namma Veetu Dog cooking in his lungi"
              className="min-h-0 w-full flex-1"
              imgClassName="object-bottom"
            />
          </div>
        </div>

        <div className="bg-[#8d5a33] px-1.5 py-1.5">
          <div className="grid grid-cols-4 gap-1.5">
            {g.stations.map((st, idx) => {
              const meta = stationById(st.id);
              const locked = !g.isEndless && meta.unlockDay > g.day;
              const r = recipeById(st.recipeId);
              const missingIng = st.status === "needs" ? r?.ingredients.find((i) => !st.added.includes(i)) : undefined;
              const danger = st.status === "done" && !g.activeBoosters.noBurn && st.burnLeft < 2.6;
              const glow =
                st.status === "done" ||
                (st.status === "empty" &&
                  !locked &&
                  g.holding?.kind === "ingredient" &&
                  unlockedRecipes(g.isEndless ? 5 : g.day).some(
                    (x) => x.station === st.id && x.ingredients.includes(g.holding!.id)
                  )) ||
                (st.status === "needs" && g.holding?.kind === "ingredient" && r?.ingredients.includes(g.holding.id));
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => tapStation(st, idx)}
                  data-missing={missingIng ?? ""}
                  aria-label={`${meta.name} station${r ? ` with ${r.name}` : ""}${locked ? `, locked until day ${meta.unlockDay}` : ""}`}
                  className={`chunk-sm relative flex h-[84px] min-w-0 flex-col items-center justify-center rounded-2xl px-0.5 ${
                    danger ? "anim-danger" : glow ? "anim-glow" : ""
                  } ${
                    locked
                      ? "bg-neutral-300 opacity-70"
                      : st.status === "burnt"
                      ? "bg-[#4a4a4a] text-white"
                      : st.status === "done"
                      ? "bg-[#c8f7c5]"
                      : "bg-white"
                  }`}
                >
                  <span className="keycap absolute right-1 top-1 z-10">{meta.hotkey}</span>
                  {st.status === "burnt" && <span className="anim-smoke absolute -top-1 z-10 text-[20px]">💨</span>}
                  {st.status === "cooking" && <span className="anim-smoke absolute -top-1 z-10 text-[16px]">♨️</span>}
                  {locked || st.status === "empty" ? (
                    <span className="flex h-[36px] items-center text-[22px] leading-none">
                      {locked ? "🔒" : meta.emoji}
                    </span>
                  ) : (
                    <DishImg id={st.recipeId} burnt={st.status === "burnt"} className="h-[36px] w-[56px]" />
                  )}
                  <span className="mt-0.5 flex w-full items-center justify-center gap-0.5 truncate text-center text-[11.5px] font-extrabold leading-none">
                    {locked ? (
                      `Day ${meta.unlockDay}`
                    ) : st.status === "empty" ? (
                      meta.name
                    ) : st.status === "burnt" ? (
                      "Burnt! Tap"
                    ) : st.status === "done" ? (
                      "READY! Tap!"
                    ) : st.status === "needs" ? (
                      <>
                        <span>+</span>
                        <IngredientIcon id={missingIng} className="h-4 w-4" />
                      </>
                    ) : (
                      r?.name
                    )}
                  </span>
                  <span className="mt-1 h-2 w-[86%] overflow-hidden rounded-full border border-[var(--ink)] bg-neutral-200">
                    {st.status === "cooking" && (
                      <span
                        className="block h-full bg-[var(--chilli)] transition-[width] duration-75"
                        style={{ width: `${Math.min(100, (1 - st.timeLeft / st.total) * 100)}%` }}
                      />
                    )}
                    {st.status === "done" && (
                      <span
                        className={`block h-full transition-[width] duration-75 ${
                          g.activeBoosters.noBurn ? "bg-[var(--sky)]" : danger ? "bg-[var(--chilli)]" : "bg-[var(--leaf)]"
                        }`}
                        style={{
                          width: g.activeBoosters.noBurn
                            ? "100%"
                            : `${Math.max(0, (st.burnLeft / st.burnTotal) * 100)}%`,
                        }}
                      />
                    )}
                  </span>
                  <span className="text-[10px] font-extrabold leading-tight text-neutral-500">
                    {locked
                      ? meta.name
                      : st.status === "empty"
                      ? "put ingredient"
                      : st.status === "cooking"
                      ? `${meta.name} · ${Math.ceil(st.timeLeft)}s`
                      : st.status === "done"
                      ? g.activeBoosters.noBurn
                        ? "🛡️ SAFE!"
                        : `burns ${Math.ceil(st.burnLeft)}s!`
                      : meta.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-[var(--cream)] px-1.5 pb-1 pt-1.5">
          <div className="flex flex-wrap items-stretch justify-center gap-1.5">
            {visibleIngredients.map((ing, idx) => {
              const needed =
                g.customers.some((c) => c?.status === "waiting" && recipeById(c.recipeId)?.ingredients.includes(ing.id)) ||
                (needsStation
                  ? Boolean(recipeById(needsStation.recipeId)?.ingredients.includes(ing.id) && !needsStation.added.includes(ing.id))
                  : false);
              const held = g.holding?.kind === "ingredient" && g.holding.id === ing.id;
              return (
                <button
                  key={ing.id}
                  type="button"
                  onClick={() => tapIngredient(ing.id, idx, visibleIngredients.length)}
                  aria-label={`Pick up ${ing.name}`}
                  className={`chunk-sm relative flex h-[48px] w-[calc(33.333%-5px)] min-w-[84px] flex-col items-center justify-center rounded-xl ${
                    held ? "outline outline-4 outline-[var(--chilli)]" : ""
                  } ${needed && !g.holding ? "anim-glow" : ""}`}
                  style={{ background: ing.color }}
                >
                  <span className="keycap absolute right-1 top-1">{ing.hotkey}</span>
                  <IngredientIcon id={ing.id} className="h-7 w-7" />
                  <span className="text-[11px] font-extrabold leading-none">{ing.name}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-1.5 flex items-center gap-1.5 pb-1">
            <p className="chunk-sm flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--sky)] px-2.5 py-1 text-center text-[12px] font-extrabold">
              {hintDishId && <DishImg id={hintDishId} className="h-6 w-8" />}
              {hintIngId && <IngredientIcon id={hintIngId} className="h-4 w-4" />}
              <span className="min-w-0 truncate">{hint}</span>
            </p>
            <button
              type="button"
              onClick={tapTrash}
              aria-label="Throw away what the dog is holding"
              className="chunk-sm flex shrink-0 items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[12px] font-extrabold"
            >
              <Trash2 size={14} strokeWidth={2.8} /> Trash
            </button>
          </div>
        </div>

        {g.paused && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 px-4 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]">
            <div className="flex min-h-full items-center justify-center">
              <div className="chunk anim-pop w-full max-w-[320px] rounded-3xl bg-[var(--cream)] p-5 text-center">
                <p className="text-[28px] font-extrabold">⏸️ Pause da</p>
                <DogChef mood="idle" outfit={save.outfit} alt="" className="mx-auto h-[120px] w-[120px]" />
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      g.paused = false;
                      force();
                    }}
                    className="chunk flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--leaf)] py-3 text-[19px] font-extrabold text-white"
                  >
                    <Play size={20} strokeWidth={3} /> Continue cooking
                  </button>
                  <button
                    type="button"
                    onClick={() => setBookOpen(true)}
                    className="chunk-sm flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--sky)] py-2 text-[16px] font-extrabold"
                  >
                    <BookOpen size={17} strokeWidth={2.8} /> Recipe Book
                  </button>
                  <button
                    type="button"
                    onClick={() => startShift(g.day, g.isEndless)}
                    className="chunk-sm flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--turmeric)] py-2.5 text-[17px] font-extrabold"
                  >
                    <RotateCcw size={18} strokeWidth={3} /> Restart
                  </button>
                  <button
                    type="button"
                    onClick={goHome}
                    className="chunk-sm flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-2.5 text-[17px] font-extrabold"
                  >
                    <Home size={18} strokeWidth={3} /> Home
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      data-safe-area-inset-root
      className="kolam-backdrop h-[100dvh] overflow-x-clip sm:flex sm:items-center sm:justify-center sm:p-4"
      style={shellStyle}
    >
      {content}
      {hubOpen && (
        <EmpireHubModal
          save={save}
          initialTab={hubTab}
          onBuyUpgrade={handleBuyUpgrade}
          onBuyVenue={handleBuyVenue}
          onEquipVenue={handleEquipVenue}
          onBuyOutfit={handleBuyOutfit}
          onEquipOutfit={handleEquipOutfit}
          onBuyProduct={handleBuyProduct}
          onWatchStoreChilliAd={() => setActiveAd("store_chilli")}
          onClose={() => setHubOpen(false)}
        />
      )}
      {bookOpen && <RecipeBookModal onClose={() => setBookOpen(false)} />}
      {streakOpen && (
        <DailyStreakModal
          save={save}
          onClaim={claimStreakReward}
          onWatchDoubleAd={() => setActiveAd("streak_bonus")}
          onClose={() => setStreakOpen(false)}
        />
      )}
      {missionsOpen && (
        <MissionsModal
          save={save}
          onClaimMission={claimMission}
          onClaimChest={claimDailyChest}
          onClose={() => setMissionsOpen(false)}
        />
      )}
      {shareOpen && (
        <ShareScorecardModal
          venueId={save.venue}
          outfit={save.outfit}
          day={g.day}
          isEndless={g.isEndless}
          rupees={g.rupees}
          served={g.served}
          bestCombo={g.bestCombo}
          stars={stars}
          over={g.screen === "gameover"}
          shareRewardAvailable={!save.adCounts.dailyShareClaimed}
          onShareSuccess={handleShareSuccess}
          onClose={() => setShareOpen(false)}
        />
      )}
      {betaOpen && <AndroidBetaModal onClose={() => setBetaOpen(false)} />}
      {activeAd && (
        <RewardedAdModal
          placement={activeAd}
          onComplete={handleAdComplete}
          onCancel={() => {
            pendingAdBoosterRef.current = null;
            setActiveAd(null);
          }}
        />
      )}
    </div>
  );
}
