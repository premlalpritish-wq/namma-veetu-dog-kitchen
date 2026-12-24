import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, ShieldCheck, Smartphone, X } from "lucide-react";
import { identifyBetaLead, track } from "../game/analytics";
import type { StoreProduct, VenueId } from "../game/types";

const BETA_STORAGE_KEY = "namma_veetu_beta_signup_v1";

interface SimulatedCheckoutModalProps {
  product: StoreProduct;
  hundiChillies: number;
  venue: VenueId;
  highestDay: number;
  wallet: number;
  chillies: number;
  onConfirmPurchase: (product: StoreProduct) => void;
  onClose: () => void;
}

function parseInr(priceInr: string): number {
  const num = Number(priceInr.replace(/[^\d.]/g, ""));
  return Number.isFinite(num) ? num : 0;
}

export function SimulatedCheckoutModal({
  product,
  hundiChillies,
  venue,
  highestDay,
  wallet,
  chillies,
  onConfirmPurchase,
  onClose,
}: SimulatedCheckoutModalProps) {
  const [stage, setStage] = useState<"confirm" | "gifted">("confirm");
  const [contact, setContact] = useState(() => {
    try {
      return window.localStorage.getItem(BETA_STORAGE_KEY) ?? "";
    } catch {
      return "";
    }
  });
  const [leadSaved, setLeadSaved] = useState(() => Boolean(contact));
  const [error, setError] = useState("");
  const openedRef = useRef(false);

  const priceNum = parseInr(product.priceInr);
  const isHundi = product.id === "hundi";

  useEffect(() => {
    if (openedRef.current) return;
    openedRef.current = true;
    track("iap_checkout_opened", {
      product_id: product.id,
      product_name: product.name,
      price_inr: product.priceInr,
      price_num: priceNum,
      venue,
      highest_day: highestDay,
      wallet,
      chillies,
    });
    // Fire once per checkout sheet open
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id]);

  function handleCancel() {
    track("iap_checkout_cancelled", {
      product_id: product.id,
      price_inr: product.priceInr,
      price_num: priceNum,
    });
    onClose();
  }

  function handleConfirm() {
    track("iap_purchase_intent_confirmed", {
      product_id: product.id,
      product_name: product.name,
      price_inr: product.priceInr,
      price_num: priceNum,
      venue,
      highest_day: highestDay,
    });
    onConfirmPurchase(product);
    setStage("gifted");
  }

  function handleLeadSubmit(e: FormEvent) {
    e.preventDefault();
    const cleaned = contact.trim();
    if (!cleaned || cleaned.length < 4) {
      setError("Enter your Gmail / @IG handle da!");
      return;
    }
    setError("");
    try {
      window.localStorage.setItem(BETA_STORAGE_KEY, cleaned);
    } catch {
      /* ignore storage errors */
    }
    identifyBetaLead(cleaned, "checkout_intent");
    setLeadSaved(true);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={stage === "confirm" ? `Confirm purchase of ${product.name}` : `${product.name} unlocked`}
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/75 p-0 sm:items-center sm:p-4"
    >
      <div className="chunk anim-pop w-full max-w-[400px] rounded-t-3xl bg-white p-4 pb-[max(1.25rem,var(--safe-area-inset-bottom))] text-[var(--ink)] sm:rounded-3xl sm:pb-4">
        {stage === "confirm" ? (
          <>
            <div className="flex items-center justify-between border-b-2 border-neutral-200 pb-2.5">
              <div className="flex items-center gap-1.5 text-[13px] font-extrabold text-neutral-700">
                <ShieldCheck size={16} className="text-[var(--leaf)]" strokeWidth={2.8} />
                <span>Google Play · UPI</span>
              </div>
              <button
                type="button"
                onClick={handleCancel}
                aria-label="Cancel checkout"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-neutral-700"
              >
                <X size={17} strokeWidth={2.8} />
              </button>
            </div>

            <div className="mt-3 flex items-center gap-3 rounded-2xl border-2 border-[var(--ink)] bg-[var(--cream)] p-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-[var(--ink)] bg-white text-[28px]">
                {product.emoji}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[16px] font-extrabold leading-tight">{product.name}</p>
                <p className="mt-0.5 text-[11.5px] font-bold leading-snug text-neutral-600">
                  {isHundi ? `Unlock ${hundiChillies} saved Golden Chillies!` : product.desc}
                </p>
              </div>
              <span className="shrink-0 text-[20px] font-extrabold text-[var(--ink)]">
                {product.priceInr}
              </span>
            </div>

            <div className="mt-3 space-y-1.5 rounded-xl bg-neutral-50 px-3 py-2 text-[12px] font-bold text-neutral-700">
              <div className="flex items-center justify-between">
                <span>Payment method</span>
                <span className="font-extrabold text-[var(--ink)]">UPI / Play Balance</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Total due</span>
                <span className="text-[15px] font-extrabold text-[var(--leaf)]">{product.priceInr}</span>
              </div>
            </div>

            <div className="mt-3.5 space-y-2">
              <button
                type="button"
                onClick={handleConfirm}
                className="chunk w-full rounded-2xl bg-[var(--leaf)] py-2.5 text-[17px] font-extrabold text-white"
              >
                Confirm &amp; Pay {product.priceInr}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="w-full rounded-2xl border-2 border-neutral-300 bg-white py-2 text-[14px] font-extrabold text-neutral-600"
              >
                Cancel
              </button>
            </div>
          </>
        ) : (
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[var(--ink)] bg-[#c8f7c5] text-[var(--leaf)]">
              <Check size={28} strokeWidth={3.2} />
            </div>
            <h2 className="mt-2.5 text-[20px] font-extrabold leading-tight">
              You weren&apos;t charged — ₹0!
            </h2>
            <p className="mt-1 text-[13px] font-bold leading-snug text-neutral-700">
              Real Google Play &amp; UPI billing unlocks on Android launch — enjoy{" "}
              <b className="text-[var(--ink)]">{product.name}</b> FREE in the Web Beta! 🎉
            </p>

            <div className="chunk-sm mt-3 rounded-2xl bg-[#fff8dc] p-3 text-left">
              <p className="flex items-center gap-1.5 text-[12.5px] font-extrabold text-[var(--chilli)]">
                <Smartphone size={14} strokeWidth={2.8} />
                Get notified on Android Launch
              </p>
              {leadSaved ? (
                <p className="mt-1.5 flex items-center gap-1 text-[12.5px] font-extrabold text-[#1b4332]">
                  <Check size={15} strokeWidth={3} /> Saved on VIP Beta list ({contact}) 🐾
                </p>
              ) : (
                <form onSubmit={handleLeadSubmit} className="mt-2 space-y-1.5">
                  <input
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="Gmail or @IG handle"
                    aria-label="Gmail or Instagram handle for Android launch"
                    className="chunk-sm w-full rounded-xl bg-white px-2.5 py-1.5 text-[13px] font-bold outline-none focus:ring-2 focus:ring-[var(--turmeric)]"
                  />
                  {error && <p className="text-[11px] font-extrabold text-[var(--chilli)]">{error}</p>}
                  <button
                    type="submit"
                    className="chunk-sm w-full rounded-xl bg-[var(--ink)] py-1.5 text-[12.5px] font-extrabold text-[var(--turmeric)]"
                  >
                    Notify Me on Play Store Launch
                  </button>
                </form>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="chunk mt-3 w-full rounded-2xl bg-[var(--turmeric)] py-2.5 text-[16px] font-extrabold text-[var(--ink)]"
            >
              Back to Kitchen
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
