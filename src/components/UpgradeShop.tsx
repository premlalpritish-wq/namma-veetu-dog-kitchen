import { X, Check, ShoppingBag } from "lucide-react";
import { UPGRADE_DEFS } from "../game/data";
import type { SaveData, Upgrades } from "../game/types";

interface UpgradeShopProps {
  save: SaveData;
  onBuy: (key: keyof Upgrades) => void;
  onClose: () => void;
}

export function UpgradeShop({ save, onBuy, onClose }: UpgradeShopProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Veetu Kadai upgrade shop"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/65 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]"
    >
      <div className="flex min-h-full items-center justify-center">
        <div className="chunk anim-pop w-full max-w-[390px] rounded-3xl bg-[var(--cream)] p-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="chunk-sm flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--turmeric)]">
                <ShoppingBag size={20} strokeWidth={2.8} />
              </span>
              <div>
                <h2 className="text-[22px] font-extrabold leading-none">Veetu Kadai</h2>
                <p className="text-[12px] font-bold text-neutral-600">Upgrade your home kitchen</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close upgrade shop"
              className="chunk-sm flex h-9 w-9 items-center justify-center rounded-full bg-white"
            >
              <X size={20} strokeWidth={3} />
            </button>
          </div>

          <div className="chunk-sm mt-3 flex items-center justify-between rounded-2xl bg-[var(--ink)] px-3.5 py-2 text-white">
            <span className="text-[13.5px] font-bold text-white/85">Saved Wallet</span>
            <span className="text-[22px] font-extrabold leading-none text-[var(--turmeric)]">₹{save.wallet}</span>
          </div>

          <div className="mt-3 space-y-2.5">
            {UPGRADE_DEFS.map((def) => {
              const lvl = save.upgrades[def.key];
              const maxed = lvl >= def.maxLevel;
              const cost = maxed ? 0 : def.costs[lvl];
              const canAfford = !maxed && save.wallet >= cost;
              return (
                <div key={def.key} className="chunk-sm flex items-center gap-2.5 rounded-2xl bg-white p-2.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-[var(--ink)] bg-[var(--cream)] text-[26px]">
                    {def.emoji}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate text-[15px] font-extrabold leading-tight">{def.name}</p>
                    </div>
                    <p className="text-[11.5px] font-bold leading-tight text-neutral-500">{def.tanglish}</p>
                    <p className="mt-0.5 text-[12px] font-extrabold text-[var(--teal)]">{def.effectLabel(lvl)}</p>
                    <div className="mt-1 flex gap-1">
                      {Array.from({ length: def.maxLevel }).map((_, idx) => (
                        <span
                          key={idx}
                          className={`h-2 w-5 rounded-full border border-[var(--ink)] ${idx < lvl ? "bg-[var(--leaf)]" : "bg-neutral-200"}`}
                        />
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={!canAfford}
                    onClick={() => onBuy(def.key)}
                    className={`chunk-sm flex shrink-0 flex-col items-center justify-center rounded-xl px-3 py-1.5 text-[13px] font-extrabold leading-tight ${
                      maxed
                        ? "bg-neutral-200 text-neutral-600 opacity-80"
                        : canAfford
                        ? "bg-[var(--leaf)] text-white"
                        : "bg-neutral-100 text-neutral-400"
                    }`}
                  >
                    {maxed ? (
                      <span className="flex items-center gap-0.5">
                        <Check size={14} strokeWidth={3} /> MAX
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
          </div>

          <button
            type="button"
            onClick={onClose}
            className="chunk mt-4 w-full rounded-2xl bg-[var(--turmeric)] py-2.5 text-[18px] font-extrabold"
          >
            Back to Kitchen
          </button>
        </div>
      </div>
    </div>
  );
}
