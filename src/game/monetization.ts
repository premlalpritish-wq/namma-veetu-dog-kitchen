/* Pluggable Monetization Adapter
 * Swap the simulated web implementations below with native Capacitor
 * plugins (@capacitor-community/admob & Google Play Billing / RevenueCat)
 * when shipping to the Google Play Store.
 */
import type { AdPlacement, SaveData, StoreProduct } from "./types";

export interface AdRequestMeta {
  placement: AdPlacement;
  title: string;
  rewardText: string;
  durationSec: number;
}

export const AD_META: Record<AdPlacement, AdRequestMeta> = {
  revive: {
    placement: "revive",
    title: "Save Namma Veetu Dog!",
    rewardText: "+2 Hearts & +20s to finish the shift",
    durationSec: 3,
  },
  double_earnings: {
    placement: "double_earnings",
    title: "Double Your Shift Earnings!",
    rewardText: "2× Rupees banked straight to your wallet",
    durationSec: 3,
  },
  free_booster: {
    placement: "free_booster",
    title: "Free Pre-Shift Booster!",
    rewardText: "+1 Masala Power-Up ready for your next shift",
    durationSec: 3,
  },
  streak_bonus: {
    placement: "streak_bonus",
    title: "Double Daily Login Bonus!",
    rewardText: "2× today's Morning Coffee reward",
    durationSec: 3,
  },
  store_chilli: {
    placement: "store_chilli",
    title: "Free Daily Chillies!",
    rewardText: "+2 🌶️ straight to your stash",
    durationSec: 3,
  },
};

export interface PurchaseResult {
  ok: boolean;
  message: string;
}

/** Interstitial gating helper honoring adFree, grace period, and shift cadence */
export function shouldShowInterstitial(save: SaveData): boolean {
  if (save.adFree) return false;
  if (save.highestDay < 2 && save.scores.length < 3) return false;
  return save.shiftsSinceInterstitial >= 2;
}

export function purchaseProduct(product: StoreProduct): PurchaseResult {
  return {
    ok: true,
    message: `Purchased ${product.name} (${product.priceInr})!`,
  };
}

export function restorePurchases(save: SaveData): PurchaseResult {
  if (save.starterPackBought || save.adFree) {
    return {
      ok: true,
      message: "Restored Starter Pack & No-Ads status! ✓",
    };
  }
  return {
    ok: true,
    message: "No previous purchases found on this device.",
  };
}
