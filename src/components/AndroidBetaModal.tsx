import { useEffect, useRef, useState, type FormEvent } from "react";
import { X, Smartphone, Check, ExternalLink } from "lucide-react";
import { identifyBetaLead, track } from "../game/analytics";

const BETA_STORAGE_KEY = "namma_veetu_beta_signup_v1";

/**
 * Swap this URL with your live Google Play Closed Testing opt-in link
 * (e.g. https://play.google.com/apps/testing/com.yourstudio.dogkitchen)
 * once your Play Console track is active.
 */
const ANDROID_BETA_URL = "";

interface AndroidBetaModalProps {
  onClose: () => void;
}

export function AndroidBetaModal({ onClose }: AndroidBetaModalProps) {
  const [contact, setContact] = useState(() => {
    try {
      return window.localStorage.getItem(BETA_STORAGE_KEY) ?? "";
    } catch {
      return "";
    }
  });
  const [saved, setSaved] = useState(() => Boolean(contact));
  const [error, setError] = useState("");
  const openedRef = useRef(false);

  useEffect(() => {
    if (openedRef.current) return;
    openedRef.current = true;
    track("beta_waitlist_opened", {});
  }, []);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleaned = contact.trim();
    if (!cleaned || cleaned.length < 4) {
      setError("Enter your Gmail / Instagram handle da!");
      return;
    }
    setError("");
    try {
      window.localStorage.setItem(BETA_STORAGE_KEY, cleaned);
    } catch {
      /* ignore storage errors */
    }
    identifyBetaLead(cleaned, "beta_modal");
    setSaved(true);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Join Android Play Store Launch"
      className="fixed inset-0 z-[60] overflow-y-auto bg-black/70 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]"
    >
      <div className="flex min-h-full items-center justify-center">
        <div className="chunk anim-pop w-full max-w-[360px] rounded-3xl bg-[var(--cream)] p-4 text-center">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-left">
              <span className="chunk-sm flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--leaf)] text-white">
                <Smartphone size={20} strokeWidth={2.8} />
              </span>
              <div>
                <h2 className="text-[19px] font-extrabold leading-none">Play Store Launch!</h2>
                <p className="text-[11.5px] font-bold text-neutral-600">
                  Be a Founding Android Beta Tester
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Android beta modal"
              className="chunk-sm flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white"
            >
              <X size={18} strokeWidth={3} />
            </button>
          </div>

          <div className="chunk-sm mt-3 rounded-2xl bg-[#fff8dc] p-3 text-left text-[12.5px] font-bold text-neutral-800">
            <p className="font-extrabold text-[var(--chilli)]">🎁 Early Beta Tester Gift:</p>
            <ul className="mt-1 space-y-0.5">
              <li>• Free <b>Festival Garland</b> dog outfit on Android!</li>
              <li>• Bonus <b>+10 🌶️ Golden Chillies</b> at launch</li>
              <li>• Full offline play + real Play Games leaderboards</li>
            </ul>
          </div>

          {ANDROID_BETA_URL ? (
            <a
              href={ANDROID_BETA_URL}
              target="_blank"
              rel="noreferrer"
              className="chunk mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--leaf)] py-2.5 text-[16px] font-extrabold text-white"
            >
              Open Play Store Beta <ExternalLink size={16} strokeWidth={3} />
            </a>
          ) : saved ? (
            <div className="chunk-sm mt-3 rounded-2xl bg-[#c8f7c5] p-3 text-[13.5px] font-extrabold text-[#1b4332]">
              <p className="flex items-center justify-center gap-1 text-[15px]">
                <Check size={18} strokeWidth={3.2} /> You&apos;re on the Android Beta list!
              </p>
              <p className="mt-1 text-[12px] font-bold text-[#1b4332]/85">
                Saved: <span className="underline">{contact}</span> 🐾
              </p>
              <button
                type="button"
                onClick={() => setSaved(false)}
                className="mt-2 rounded-full border border-[#1b4332]/40 bg-white px-3 py-0.5 text-[11px] font-extrabold"
              >
                Edit contact
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-3 space-y-2 text-left">
              <label htmlFor="beta-contact" className="block text-[12px] font-extrabold">
                Gmail (for Play Store access) or @IG handle
              </label>
              <input
                id="beta-contact"
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="you@gmail.com"
                className="chunk-sm w-full rounded-xl bg-white px-3 py-2 text-[14px] font-bold outline-none focus:ring-2 focus:ring-[var(--turmeric)]"
              />
              {error && <p className="text-[11.5px] font-extrabold text-[var(--chilli)]">{error}</p>}
              <button
                type="submit"
                className="chunk w-full rounded-2xl bg-[var(--leaf)] py-2.5 text-[16px] font-extrabold text-white"
              >
                Join Android Play Store Launch 🚀
              </button>
            </form>
          )}

          <button
            type="button"
            onClick={onClose}
            className="mt-3 text-[12.5px] font-extrabold text-neutral-600 underline"
          >
            Back to game
          </button>
        </div>
      </div>
    </div>
  );
}
