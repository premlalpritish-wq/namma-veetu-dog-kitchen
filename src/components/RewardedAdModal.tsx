import { useEffect, useRef, useState } from "react";
import { Play, Gift } from "lucide-react";
import { AD_META } from "../game/monetization";
import { track } from "../game/analytics";
import type { AdPlacement } from "../game/types";

interface RewardedAdModalProps {
  placement: AdPlacement;
  onComplete: () => void;
  onCancel: () => void;
}

export function RewardedAdModal({ placement, onComplete, onCancel }: RewardedAdModalProps) {
  const meta = AD_META[placement];
  const [elapsed, setElapsed] = useState(0);
  const startedRef = useRef(false);
  const done = elapsed >= meta.durationSec;

  useEffect(() => {
    setElapsed(0);
    if (!startedRef.current) {
      startedRef.current = true;
      track("ad_started", { placement });
    }
    const stepMs = 100;
    const iv = window.setInterval(() => {
      setElapsed((prev) => {
        const next = prev + stepMs / 1000;
        if (next >= meta.durationSec) {
          window.clearInterval(iv);
          return meta.durationSec;
        }
        return next;
      });
    }, stepMs);
    return () => window.clearInterval(iv);
  }, [meta.durationSec, placement]);

  const pct = Math.min(100, (elapsed / meta.durationSec) * 100);
  const remaining = Math.max(0, Math.ceil(meta.durationSec - elapsed));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Rewarded video ad"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 px-4"
    >
      <div className="chunk anim-pop w-full max-w-[350px] overflow-hidden rounded-3xl bg-[#111827] text-center text-white">
        <div className="flex items-center justify-between bg-[#1f2937] px-3.5 py-2 text-[11.5px] font-extrabold">
          <span className="rounded bg-[var(--turmeric)] px-1.5 py-0.5 text-[var(--ink)]">
            SIMULATED AD
          </span>
          <span className="text-white/80">{done ? "Reward ready!" : `${remaining}s left`}</span>
        </div>

        <div className="px-5 py-6">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[var(--turmeric)] bg-white/10 text-[var(--turmeric)]">
            {done ? <Gift size={34} strokeWidth={2.5} /> : <Play size={34} className="ml-1" />}
          </div>
          <h2 className="mt-3 text-[21px] font-extrabold leading-tight">{meta.title}</h2>
          <p className="mt-1 text-[13.5px] font-bold text-[#ffd166]">{meta.rewardText}</p>
          <p className="mt-2 text-[11.5px] text-white/60">
            (Demo preview — swap with Google AdMob on Play Store)
          </p>

          <div className="mt-4 h-3 overflow-hidden rounded-full border border-white/30 bg-white/15">
            <div
              className="h-full bg-[var(--turmeric)] transition-[width] duration-100"
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="mt-4 flex gap-2">
            {!done ? (
              <button
                type="button"
                onClick={() => {
                  track("ad_skipped", {
                    placement,
                    elapsed_sec: Number(elapsed.toFixed(1)),
                  });
                  onCancel();
                }}
                className="w-full rounded-2xl border border-white/25 bg-white/10 py-2 text-[14px] font-bold text-white/75"
              >
                Skip (No Reward)
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  track("ad_completed", { placement });
                  onComplete();
                }}
                className="chunk-sm w-full rounded-2xl bg-[var(--leaf)] py-2.5 text-[18px] font-extrabold text-white"
              >
                Claim Reward! 🎉
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
