import { X, Check, Play } from "lucide-react";
import { STREAK_REWARDS } from "../game/data";
import { canClaimStreak } from "../game/storage";
import type { SaveData } from "../game/types";

interface DailyStreakModalProps {
  save: SaveData;
  onClaim: (doubled: boolean) => void;
  onWatchDoubleAd: () => void;
  onClose: () => void;
}

export function DailyStreakModal({
  save,
  onClaim,
  onWatchDoubleAd,
  onClose,
}: DailyStreakModalProps) {
  const claimable = canClaimStreak(save);
  const currentDay = save.streakDay;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Daily login streak rewards"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/65 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]"
    >
      <div className="flex min-h-full items-center justify-center">
        <div className="chunk anim-pop w-full max-w-[390px] rounded-3xl bg-[var(--cream)] p-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-[22px] font-extrabold leading-none">☕ Morning Streak</h2>
              <p className="text-[12px] font-bold text-neutral-600">
                Come back daily for bigger filter-coffee rewards!
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close daily streak"
              className="chunk-sm flex h-9 w-9 items-center justify-center rounded-full bg-white"
            >
              <X size={20} strokeWidth={3} />
            </button>
          </div>

          <div className="mt-3 grid grid-cols-4 gap-2">
            {STREAK_REWARDS.map((r) => {
              const claimed = r.day < currentDay || (!claimable && r.day <= save.lastStreakClaimedDay);
              const isToday = r.day === currentDay && claimable;
              const isDay7 = r.day === 7;
              return (
                <div
                  key={r.day}
                  className={`chunk-sm relative flex flex-col items-center justify-center rounded-2xl px-1.5 py-2.5 text-center ${
                    isDay7 ? "col-span-2" : ""
                  } ${
                    isToday
                      ? "anim-glow bg-[var(--turmeric)]"
                      : claimed
                      ? "bg-[#d8f3dc] opacity-80"
                      : isDay7
                      ? "bg-[#ffe5ec]"
                      : "bg-white"
                  }`}
                >
                  <span className="text-[10.5px] font-extrabold uppercase text-neutral-700">
                    Day {r.day}
                  </span>
                  <span className="mt-0.5 text-[24px] leading-none">{r.emoji}</span>
                  <span className="mt-1 text-[11.5px] font-extrabold leading-none">{r.label}</span>
                  {claimed && (
                    <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--leaf)] text-white">
                      <Check size={10} strokeWidth={4} />
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {claimable ? (
            <div className="mt-4 space-y-2">
              <button
                type="button"
                onClick={() => onClaim(false)}
                className="chunk w-full rounded-2xl bg-[var(--leaf)] py-2.5 text-[18px] font-extrabold text-white"
              >
                Claim Day {currentDay} Reward!
              </button>
              <button
                type="button"
                onClick={onWatchDoubleAd}
                className="chunk-sm flex w-full items-center justify-center gap-1.5 rounded-2xl bg-[var(--turmeric)] py-2 text-[15px] font-extrabold"
              >
                <Play size={16} strokeWidth={3} /> Watch Ad → 2× Today&apos;s Reward!
              </button>
            </div>
          ) : (
            <div className="mt-4 space-y-2">
              <div className="chunk-sm rounded-2xl bg-[#d8f3dc] py-2 text-center text-[14.5px] font-extrabold text-[#1b4332]">
                ✅ Today&apos;s coffee claimed! See you tomorrow!
              </div>
              <button
                type="button"
                onClick={onClose}
                className="chunk w-full rounded-2xl bg-white py-2.5 text-[16px] font-extrabold"
              >
                Back to Kitchen
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
