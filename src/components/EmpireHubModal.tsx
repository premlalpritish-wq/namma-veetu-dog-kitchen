import { useState } from "react";
import { X, Check, Crown, Sparkles, ShoppingBag, Store, Wrench, Play, RotateCcw, Lock } from "lucide-react";
import {
  HUNDI_MAX,
  HUNDI_MIN_BREAK,
  MAX_STORE_CHILLI_ADS_PER_DAY,
  OUTFITS,
  STORE_AD_CHILLIES,
  STORE_PRODUCTS,
  UPGRADE_DEFS,
  VENUES,
} from "../game/data";
import { restorePurchases } from "../game/monetization";
import { track } from "../game/analytics";
import { DogChef } from "./DogChef";
import { SimulatedCheckoutModal } from "./SimulatedCheckoutModal";
import type { OutfitId, SaveData, StoreProduct, Upgrades, VenueId } from "../game/types";

export type HubTab = "upgrades" | "venues" | "wardrobe" | "store";

interface EmpireHubModalProps {
  save: SaveData;
  initialTab?: HubTab;
  onBuyUpgrade: (key: keyof Upgrades) => void;
  onBuyVenue: (venueId: VenueId, useChillies: boolean) => void;
  onEquipVenue: (venueId: VenueId) => void;
  onBuyOutfit: (outfitId: OutfitId) => void;
  onEquipOutfit: (outfitId: OutfitId) => void;
  onBuyProduct: (product: StoreProduct) => void;
  onWatchStoreChilliAd: () => void;
  onClose: () => void;
}

export function EmpireHubModal({
  save,
  initialTab = "upgrades",
  onBuyUpgrade,
  onBuyVenue,
  onEquipVenue,
  onBuyOutfit,
  onEquipOutfit,
  onBuyProduct,
  onWatchStoreChilliAd,
  onClose,
}: EmpireHubModalProps) {
  const [tab, setTab] = useState<HubTab>(initialTab);
  const [selectedProduct, setSelectedProduct] = useState<StoreProduct | null>(null);
  const [toast, setToast] = useState("");

  function flash(msg: string) {
    setToast(msg);
    window.setTimeout(() => setToast(""), 2200);
  }

  const storeAdLeft = Math.max(0, MAX_STORE_CHILLI_ADS_PER_DAY - save.adCounts.storeChilli);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Dog Kitchen Empire Hub"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/65 px-2.5 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]"
    >
      <div className="flex min-h-full items-center justify-center">
        <div className="chunk anim-pop flex max-h-[88dvh] w-full max-w-[400px] flex-col rounded-3xl bg-[var(--cream)] p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-[21px] font-extrabold leading-none">Dog Empire Hub</h2>
              <p className="text-[11.5px] font-bold text-neutral-600">
                Grow from House → Cart → Mess → Hotel!
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close empire hub"
              className="chunk-sm flex h-9 w-9 items-center justify-center rounded-full bg-white"
            >
              <X size={20} strokeWidth={3} />
            </button>
          </div>

          <div className="chunk-sm mt-2.5 flex items-center justify-between rounded-2xl bg-[var(--ink)] px-3 py-1.5 text-white">
            <span className="text-[16px] font-extrabold text-[var(--turmeric)]">₹{save.wallet}</span>
            <span className="text-[16px] font-extrabold text-[#ff8fab]">🌶️ {save.chillies}</span>
            {save.adFree && (
              <span className="rounded-full bg-[var(--leaf)] px-2 py-0.5 text-[10px] font-extrabold text-white">
                NO ADS ✓
              </span>
            )}
          </div>

          {toast && (
            <div className="mt-2 rounded-xl border-2 border-[var(--ink)] bg-[#c8f7c5] px-3 py-1 text-center text-[12.5px] font-extrabold text-[#1b4332]">
              {toast}
            </div>
          )}

          <div className="mt-2.5 grid grid-cols-4 gap-1.5" role="tablist">
            {(
              [
                { id: "upgrades", label: "Gear", icon: Wrench },
                { id: "venues", label: "Venues", icon: Store },
                { id: "wardrobe", label: "Style", icon: Sparkles },
                { id: "store", label: "Store", icon: ShoppingBag },
              ] as const
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                onClick={() => {
                  setTab(id);
                  track("hub_tab_viewed", { tab: id });
                }}
                className={`chunk-sm flex flex-col items-center justify-center rounded-xl py-1.5 text-[11px] font-extrabold ${
                  tab === id ? "bg-[var(--chilli)] text-white" : "bg-white text-[var(--ink)]"
                }`}
              >
                <Icon size={14} strokeWidth={2.8} />
                {label}
              </button>
            ))}
          </div>

          <div className="mt-2.5 flex-1 space-y-2 overflow-y-auto pr-0.5">
            {tab === "upgrades" &&
              UPGRADE_DEFS.map((def) => {
                const lvl = save.upgrades[def.key];
                const maxed = lvl >= def.maxLevel;
                const cost = maxed ? 0 : def.costs[lvl];
                const canAfford = !maxed && save.wallet >= cost;
                return (
                  <div key={def.key} className="chunk-sm flex items-center gap-2 rounded-2xl bg-white p-2">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[var(--ink)] bg-[var(--cream)] text-[24px]">
                      {def.emoji}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[14px] font-extrabold leading-tight">{def.name}</p>
                      <p className="text-[11px] font-bold text-neutral-500">{def.tanglish}</p>
                      <p className="text-[11.5px] font-extrabold text-[var(--teal)]">
                        {def.effectLabel(lvl)}
                      </p>
                      <div className="mt-0.5 flex gap-1">
                        {Array.from({ length: def.maxLevel }).map((_, idx) => (
                          <span
                            key={idx}
                            className={`h-1.5 w-4 rounded-full border border-[var(--ink)] ${
                              idx < lvl ? "bg-[var(--leaf)]" : "bg-neutral-200"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() => {
                        onBuyUpgrade(def.key);
                        flash(`Upgraded ${def.name}!`);
                      }}
                      className={`chunk-sm flex shrink-0 flex-col items-center rounded-xl px-2.5 py-1 text-[12px] font-extrabold leading-tight ${
                        maxed
                          ? "bg-neutral-200 text-neutral-600"
                          : canAfford
                          ? "bg-[var(--leaf)] text-white"
                          : "bg-neutral-100 text-neutral-400"
                      }`}
                    >
                      {maxed ? (
                        <span className="flex items-center gap-0.5">
                          <Check size={12} strokeWidth={3} /> MAX
                        </span>
                      ) : (
                        <>
                          <span>Buy</span>
                          <span>₹{cost}</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}

            {tab === "venues" &&
              VENUES.map((v, vIdx) => {
                const owned = save.ownedVenues.includes(v.id);
                const equipped = save.venue === v.id;
                const prevVenue = vIdx > 0 ? VENUES[vIdx - 1] : null;
                const seqLocked = Boolean(prevVenue && !save.ownedVenues.includes(prevVenue.id));
                const canRupees = !seqLocked && save.wallet >= v.costRupees;
                const canChillies = !seqLocked && save.chillies >= v.costChillies;
                return (
                  <div
                    key={v.id}
                    className={`chunk-sm rounded-2xl p-2.5 ${
                      equipped ? "bg-[#c8f7c5]" : seqLocked ? "bg-neutral-200/85" : "bg-white"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-[var(--ink)] text-[26px]"
                        style={{ background: seqLocked ? "#d4d4d4" : v.accent }}
                      >
                        {seqLocked ? "🔒" : v.emoji}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[15px] font-extrabold leading-tight">{v.name}</p>
                        <p className="text-[10.5px] font-extrabold uppercase tracking-wide text-neutral-500">
                          {v.tier}
                        </p>
                        <p className="text-[11.5px] font-bold leading-snug text-neutral-700">{v.desc}</p>
                        <p className="mt-0.5 text-[11px] font-extrabold text-[var(--teal)]">
                          {v.payBonus > 0
                            ? `+${Math.round(v.payBonus * 100)}% Pay · +${Math.round(v.vipBonus * 100)}% VIP chance`
                            : "Starter Home Kitchen"}
                        </p>
                      </div>
                    </div>
                    <div className="mt-2 flex gap-1.5">
                      {owned ? (
                        <button
                          type="button"
                          disabled={equipped}
                          onClick={() => {
                            onEquipVenue(v.id);
                            flash(`Moved to ${v.name}!`);
                          }}
                          className={`chunk-sm w-full rounded-xl py-1.5 text-[13px] font-extrabold ${
                            equipped ? "bg-[var(--leaf)] text-white" : "bg-[var(--turmeric)]"
                          }`}
                        >
                          {equipped ? "✓ Open Here Now" : `Move to ${v.name}`}
                        </button>
                      ) : seqLocked && prevVenue ? (
                        <div className="flex w-full items-center justify-center gap-1 rounded-xl border-2 border-dashed border-neutral-400 bg-neutral-100 py-1.5 text-[12px] font-extrabold text-neutral-600">
                          <Lock size={13} /> Unlock {prevVenue.name} first
                        </div>
                      ) : (
                        <>
                          <button
                            type="button"
                            disabled={!canRupees}
                            onClick={() => {
                              onBuyVenue(v.id, false);
                              flash(`Unlocked ${v.name}!`);
                            }}
                            className={`chunk-sm flex-1 rounded-xl py-1.5 text-[12.5px] font-extrabold ${
                              canRupees ? "bg-[var(--leaf)] text-white" : "bg-neutral-100 text-neutral-400"
                            }`}
                          >
                            Unlock ₹{v.costRupees}
                          </button>
                          <button
                            type="button"
                            disabled={!canChillies}
                            onClick={() => {
                              onBuyVenue(v.id, true);
                              flash(`Unlocked ${v.name}!`);
                            }}
                            className={`chunk-sm flex-1 rounded-xl py-1.5 text-[12.5px] font-extrabold ${
                              canChillies ? "bg-[#ff8fab] text-[var(--ink)]" : "bg-neutral-100 text-neutral-400"
                            }`}
                          >
                            🌶️ {v.costChillies}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}

            {tab === "wardrobe" && (
              <>
                <div className="chunk-sm flex flex-col items-center rounded-2xl bg-[var(--turmeric)]/35 py-2">
                  <DogChef mood="idle" outfit={save.outfit} className="h-[118px] w-[118px]" />
                  <p className="text-[12px] font-extrabold text-neutral-700">Live Preview</p>
                </div>
                {OUTFITS.map((o) => {
                  const owned = save.ownedOutfits.includes(o.id);
                  const equipped = save.outfit === o.id;
                  const canAfford = save.chillies >= o.costChillies;
                  return (
                    <div
                      key={o.id}
                      className={`chunk-sm flex items-center gap-2 rounded-2xl p-2 ${
                        equipped ? "bg-[#c8f7c5]" : "bg-white"
                      }`}
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[var(--ink)] bg-[var(--cream)] text-[22px]">
                        {o.emoji}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[14px] font-extrabold leading-tight">{o.name}</p>
                        <p className="text-[11px] font-bold text-neutral-600">{o.desc}</p>
                        {o.unlockHint && !owned && (
                          <p className="text-[10.5px] font-extrabold text-[var(--chilli)]">{o.unlockHint}</p>
                        )}
                      </div>
                      {owned ? (
                        <button
                          type="button"
                          disabled={equipped}
                          onClick={() => {
                            onEquipOutfit(o.id);
                            flash(`Equipped ${o.name}!`);
                          }}
                          className={`chunk-sm shrink-0 rounded-xl px-3 py-1.5 text-[12px] font-extrabold ${
                            equipped ? "bg-[var(--leaf)] text-white" : "bg-[var(--turmeric)]"
                          }`}
                        >
                          {equipped ? "Worn" : "Wear"}
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={!canAfford}
                          onClick={() => {
                            onBuyOutfit(o.id);
                            flash(`Unlocked ${o.name}!`);
                          }}
                          className={`chunk-sm shrink-0 rounded-xl px-3 py-1.5 text-[12px] font-extrabold ${
                            canAfford ? "bg-[#ff8fab] text-[var(--ink)]" : "bg-neutral-100 text-neutral-400"
                          }`}
                        >
                          🌶️ {o.costChillies}
                        </button>
                      )}
                    </div>
                  );
                })}
              </>
            )}

            {tab === "store" && (
              <>
                <p className="text-center text-[10.5px] font-bold text-neutral-500">
                  Google Play Store · Instant Unlock
                </p>

                {/* Daily Free Chillies Rewarded Ad (drives daily Store visits!) */}
                <div className="chunk-sm flex items-center gap-2.5 rounded-2xl bg-[#d8f3dc] p-2.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[var(--ink)] bg-white text-[24px]">
                    🌶️
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[14px] font-extrabold leading-tight">
                      Daily Free +{STORE_AD_CHILLIES} 🌶️
                    </p>
                    <p className="text-[11px] font-bold text-neutral-700">
                      Watch 1 short ad for free Golden Chillies!
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={storeAdLeft <= 0}
                    onClick={onWatchStoreChilliAd}
                    className={`chunk-sm flex shrink-0 items-center gap-1 rounded-xl px-3 py-1.5 text-[12px] font-extrabold ${
                      storeAdLeft > 0 ? "bg-[var(--turmeric)] text-[var(--ink)]" : "bg-neutral-200 text-neutral-500"
                    }`}
                  >
                    {storeAdLeft > 0 ? (
                      <>
                        <Play size={12} strokeWidth={3} /> Free Ad
                      </>
                    ) : (
                      "Claimed"
                    )}
                  </button>
                </div>

                {STORE_PRODUCTS.map((p) => {
                  const isStarterOwned = p.id === "starter_pack" && save.starterPackBought;
                  const isHundi = p.id === "hundi";
                  const hundiReady = isHundi && save.hundiChillies >= HUNDI_MIN_BREAK;
                  const disabled = isStarterOwned || (isHundi && !hundiReady);
                  return (
                    <div
                      key={p.id}
                      className={`chunk-sm relative flex items-center gap-2.5 rounded-2xl p-2.5 ${
                        p.id === "starter_pack"
                          ? "bg-[#fff8dc]"
                          : isHundi
                          ? "bg-[#ffe5ec]"
                          : "bg-white"
                      }`}
                    >
                      {p.badge && !isStarterOwned && (
                        <span className="absolute -top-2 right-2 rounded-full border-2 border-[var(--ink)] bg-[var(--chilli)] px-1.5 py-0 text-[9px] font-extrabold text-white">
                          {p.badge}
                        </span>
                      )}
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[var(--ink)] bg-white text-[24px]">
                        {p.emoji}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[14px] font-extrabold leading-tight">{p.name}</p>
                        <p className="text-[11px] font-bold leading-snug text-neutral-600">{p.desc}</p>
                        {isHundi && (
                          <div className="mt-1 flex items-center gap-1.5">
                            <div className="h-2 flex-1 overflow-hidden rounded-full border border-[var(--ink)] bg-white">
                              <div
                                className="h-full bg-[var(--chilli)]"
                                style={{ width: `${(save.hundiChillies / HUNDI_MAX) * 100}%` }}
                              />
                            </div>
                            <span className="text-[10.5px] font-extrabold">
                              {save.hundiChillies}/{HUNDI_MAX} 🌶️
                            </span>
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        disabled={disabled}
                        onClick={() => setSelectedProduct(p)}
                        className={`chunk-sm shrink-0 rounded-xl px-3 py-1.5 text-[12.5px] font-extrabold ${
                          isStarterOwned
                            ? "bg-neutral-200 text-neutral-600"
                            : disabled
                            ? "bg-neutral-100 text-neutral-400"
                            : "bg-[var(--leaf)] text-white"
                        }`}
                      >
                        {isStarterOwned ? (
                          <span className="flex items-center gap-0.5">
                            <Crown size={12} /> Owned
                          </span>
                        ) : isHundi && !hundiReady ? (
                          `Min ${HUNDI_MIN_BREAK}`
                        ) : (
                          p.priceInr
                        )}
                      </button>
                    </div>
                  );
                })}

                <button
                  type="button"
                  onClick={() => flash(restorePurchases(save).message)}
                  className="mx-auto flex items-center gap-1.5 rounded-full bg-white/80 px-4 py-1 text-[11.5px] font-extrabold text-neutral-700"
                >
                  <RotateCcw size={12} strokeWidth={2.8} /> Restore Purchases
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="chunk mt-2.5 w-full rounded-2xl bg-[var(--turmeric)] py-2 text-[17px] font-extrabold"
          >
            Back to Kitchen
          </button>
        </div>
      </div>

      {selectedProduct && (
        <SimulatedCheckoutModal
          product={selectedProduct}
          hundiChillies={save.hundiChillies}
          venue={save.venue}
          highestDay={save.highestDay}
          wallet={save.wallet}
          chillies={save.chillies}
          onConfirmPurchase={(prod) => {
            onBuyProduct(prod);
            flash(prod.id === "hundi" ? `Cracked Hundi (+${save.hundiChillies} 🌶️)!` : `Unlocked ${prod.name}!`);
          }}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}
