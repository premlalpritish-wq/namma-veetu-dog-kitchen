import { X, Check, Target, Gift } from "lucide-react";
import { DAILY_CHEST_REWARD } from "../game/data";
import type { SaveData } from "../game/types";

interface MissionsModalProps {
  save: SaveData;
  onClaimMission: (id: string) => void;
  onClaimChest: () => void;
  onClose: () => void;
}

export function MissionsModal({
  save,
  onClaimMission,
  onClaimChest,
  onClose,
}: MissionsModalProps) {
  const claimedCount = save.missions.filter((m) => m.claimed).length;
  const allClaimed = save.missions.length > 0 && claimedCount === save.missions.length;
  const canOpenChest = allClaimed && !save.chestClaimed;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Daily missions and bonus chest"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/65 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]"
    >
      <div className="flex min-h-full items-center justify-center">
        <div className="chunk anim-pop w-full max-w-[390px] rounded-3xl bg-[var(--cream)] p-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="chunk-sm flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--pink)]">
                <Target size={20} strokeWidth={2.8} />
              </span>
              <div>
                <h2 className="text-[22px] font-extrabold leading-none">Veetu Goals</h2>
                <p className="text-[12px] font-bold text-neutral-600">
                  Daily quests reset every morning!
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close daily goals"
              className="chunk-sm flex h-9 w-9 items-center justify-center rounded-full bg-white"
            >
              <X size={20} strokeWidth={3} />
            </button>
          </div>

          <div className="mt-3 space-y-2.5">
            {save.missions.map((m) => {
              const pct = Math.min(100, (m.progress / m.target) * 100);
              const ready = !m.claimed && m.progress >= m.target;
              return (
                <div
                  key={m.id}
                  className={`chunk-sm flex items-center gap-2.5 rounded-2xl p-2.5 ${
                    m.claimed ? "bg-[#e9f5ec] opacity-80" : ready ? "anim-glow bg-[#fff8dc]" : "bg-white"
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-[14px] font-extrabold leading-tight">{m.title}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <div className="h-2.5 flex-1 overflow-hidden rounded-full border border-[var(--ink)] bg-neutral-200">
                        <div
                          className="h-full bg-[var(--leaf)] transition-[width] duration-200"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-[11px] font-extrabold text-neutral-600">
                        {m.progress}/{m.target}
                      </span>
                    </div>
                    <p className="mt-1 text-[11.5px] font-extrabold text-[var(--teal)]">
                      Reward: ₹{m.rewardRupees} + {m.rewardChillies} 🌶️
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={!ready}
                    onClick={() => onClaimMission(m.id)}
                    className={`chunk-sm shrink-0 rounded-xl px-3 py-1.5 text-[12.5px] font-extrabold ${
                      m.claimed
                        ? "bg-neutral-200 text-neutral-600"
                        : ready
                        ? "bg-[var(--leaf)] text-white"
                        : "bg-neutral-100 text-neutral-400"
                    }`}
                  >
                    {m.claimed ? (
                      <span className="flex items-center gap-0.5">
                        <Check size={13} strokeWidth={3} /> Done
                      </span>
                    ) : ready ? (
                      "Claim"
                    ) : (
                      "Play"
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* 3/3 Bonus Tiffin Chest */}
          <div
            className={`chunk-sm mt-3 flex items-center gap-3 rounded-2xl p-3 ${
              canOpenChest ? "anim-glow bg-[var(--turmeric)]" : save.chestClaimed ? "bg-[#d8f3dc]" : "bg-[#fff8dc]"
            }`}
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-[var(--ink)] bg-white">
              <Gift size={26} strokeWidth={2.5} className="text-[var(--chilli)]" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-extrabold leading-tight">Bonus Tiffin Chest</p>
              <p className="text-[12px] font-bold text-neutral-700">
                ₹{DAILY_CHEST_REWARD.rupees} + {DAILY_CHEST_REWARD.chillies} 🌶️ ({claimedCount}/3 done)
              </p>
            </div>
            <button
              type="button"
              disabled={!canOpenChest}
              onClick={onClaimChest}
              className={`chunk-sm shrink-0 rounded-xl px-3 py-1.5 text-[13px] font-extrabold ${
                save.chestClaimed
                  ? "bg-neutral-200 text-neutral-600"
                  : canOpenChest
                  ? "bg-[var(--chilli)] text-white"
                  : "bg-neutral-100 text-neutral-400"
              }`}
            >
              {save.chestClaimed ? "Opened" : canOpenChest ? "Open!" : "Locked"}
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="chunk mt-3 w-full rounded-2xl bg-white py-2 text-[16px] font-extrabold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
