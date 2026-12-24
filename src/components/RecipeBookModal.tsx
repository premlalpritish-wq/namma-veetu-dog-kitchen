import { X, BookOpen, Keyboard } from "lucide-react";
import { DAY_CUSTOMER_KEYS, DISH_IMG, ingById, RECIPES, stationById } from "../game/data";
import { IngredientIcon } from "./GameIcons";

interface RecipeBookModalProps {
  onClose: () => void;
}

export function RecipeBookModal({ onClose }: RecipeBookModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Recipe book and controls"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/65 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]"
    >
      <div className="flex min-h-full items-center justify-center">
        <div className="chunk anim-pop w-full max-w-[390px] rounded-3xl bg-[var(--cream)] p-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="chunk-sm flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--sky)]">
                <BookOpen size={20} strokeWidth={2.8} />
              </span>
              <div>
                <h2 className="text-[22px] font-extrabold leading-none">Recipe Book</h2>
                <p className="text-[12px] font-bold text-neutral-600">All 6 dishes &amp; shortcuts</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close recipe book"
              className="chunk-sm flex h-9 w-9 items-center justify-center rounded-full bg-white"
            >
              <X size={20} strokeWidth={3} />
            </button>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            {RECIPES.map((r) => {
              const st = stationById(r.station);
              return (
                <div key={r.id} className="chunk-sm flex flex-col rounded-2xl bg-white p-2">
                  <div
                    className="flex items-center justify-center rounded-xl border-2 border-[var(--ink)] py-1"
                    style={{ background: r.color }}
                  >
                    <img src={DISH_IMG[r.id]} alt={r.name} className="h-[58px] w-[78px] object-contain" />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between">
                    <span className="text-[14px] font-extrabold leading-none">{r.name}</span>
                    <span className="text-[12.5px] font-extrabold text-[var(--leaf)]">₹{r.price}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-1 text-[12px] font-bold text-neutral-700">
                    <span className="inline-flex items-center gap-0.5">
                      {r.ingredients.map((i, k) => (
                        <span key={i} className="inline-flex items-center gap-0.5" title={ingById(i)?.name}>
                          {k > 0 && <span className="text-[10px]">+</span>}
                          <IngredientIcon id={i} className="h-4 w-4" />
                        </span>
                      ))}
                    </span>
                    <span>→</span>
                    <span>
                      {st.emoji} {st.name}
                    </span>
                  </div>
                  <div className="mt-0.5 flex items-center justify-between text-[11px] font-bold text-neutral-500">
                    <span>⏱ {r.cook}s</span>
                    <span>Day {r.unlockDay}+</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="chunk-sm mt-3 rounded-2xl bg-white p-2.5 text-[12.5px] font-bold">
            <p className="flex items-center gap-1.5 text-[13.5px] font-extrabold">
              <Keyboard size={16} /> Pro Tips &amp; Desktop Keys
            </p>
            <ul className="mt-1 space-y-0.5 text-neutral-700">
              <li>
                • <b>Combo x5</b> triggers <b className="text-[var(--chilli)]">Fever Mode</b> (2× ₹ &amp; faster cook!)
              </li>
              <li>
                • <b>VIP Guests (👑)</b> pay <b>2×</b> — serve them first!
              </li>
              <li>
                • Keys: <b>1–6</b> ingredients · <b>Q/W/E/R</b> stations · <b>{DAY_CUSTOMER_KEYS.join("/")}</b> serve ·{" "}
                <b>X</b> trash · <b>Space</b> pause
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="chunk mt-3 w-full rounded-2xl bg-[var(--leaf)] py-2.5 text-[18px] font-extrabold text-white"
          >
            Purinjidhu! Let&apos;s Cook
          </button>
        </div>
      </div>
    </div>
  );
}
