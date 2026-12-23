import type { CSSProperties } from "react";
import { DOG_IMG } from "../game/data";
import type { DogMood, OutfitId } from "../game/types";

interface DogChefProps {
  mood: DogMood;
  outfit?: OutfitId;
  alt?: string;
  className?: string;
  imgClassName?: string;
  flip?: boolean;
  crown?: boolean;
  showBadge?: boolean;
  style?: CSSProperties;
}

const MOOD_ANIM: Record<DogMood, string> = {
  idle: "anim-wobble",
  cooking: "anim-wobble-fast",
  serve: "anim-serve",
  fever: "anim-fever-dance",
  sad: "anim-sad-droop",
  heartbroken: "anim-heartbroken",
  victory: "anim-victory-hop",
};

const MOOD_FILTER: Partial<Record<DogMood, string>> = {
  sad: "brightness(0.92) saturate(0.78)",
  heartbroken: "brightness(0.84) saturate(0.6) contrast(0.96)",
  fever: "brightness(1.06) saturate(1.15) drop-shadow(0 0 10px rgba(255,183,3,0.65))",
  victory: "brightness(1.05) saturate(1.12) drop-shadow(0 6px 14px rgba(255,183,3,0.5))",
};

function OutfitOverlay({ outfit, hideCrown }: { outfit: OutfitId; hideCrown?: boolean }) {
  if (outfit === "classic") return null;

  if (outfit === "chef_hat") {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -top-[13%] left-[53%] z-20 h-[21%] w-[34%] -translate-x-1/2 -rotate-3 drop-shadow-[0_2px_1px_rgba(43,22,8,0.35)]"
        viewBox="0 0 80 52"
        fill="none"
      >
        <path
          d="M18 38 C10 34, 8 20, 20 18 C22 6, 38 4, 42 12 C48 4, 62 6, 63 18 C73 20, 72 34, 62 38 Z"
          fill="#ffffff"
          stroke="#2b1608"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <rect x="20" y="34" width="40" height="12" rx="4" fill="#fffaf0" stroke="#2b1608" strokeWidth="3.2" />
        <line x1="30" y1="22" x2="32" y2="33" stroke="#d9e2ec" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="41" y1="18" x2="41" y2="33" stroke="#d9e2ec" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="52" y1="22" x2="50" y2="33" stroke="#d9e2ec" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (outfit === "shades") {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute left-[53%] top-[14%] z-20 h-[12%] w-[32%] -translate-x-1/2 drop-shadow-[0_2px_1px_rgba(43,22,8,0.3)]"
        viewBox="0 0 84 30"
        fill="none"
      >
        <line x1="4" y1="10" x2="80" y2="10" stroke="#2b1608" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="10" y="7" width="28" height="18" rx="6" fill="#18181b" stroke="#f59e0b" strokeWidth="2.4" />
        <rect x="46" y="7" width="28" height="18" rx="6" fill="#18181b" stroke="#f59e0b" strokeWidth="2.4" />
        <line x1="15" y1="11" x2="23" y2="19" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
        <line x1="51" y1="11" x2="59" y2="19" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
      </svg>
    );
  }

  if (outfit === "festival") {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute left-[50%] top-[34%] z-20 h-[15%] w-[34%] -translate-x-1/2 drop-shadow-[0_1px_1px_rgba(43,22,8,0.35)]"
        viewBox="0 0 80 34"
        fill="none"
      >
        {[
          { x: 14, y: 10, c: "#ffb703" },
          { x: 24, y: 18, c: "#fb8500" },
          { x: 35, y: 23, c: "#fffaf0" },
          { x: 46, y: 23, c: "#ffb703" },
          { x: 56, y: 18, c: "#fb8500" },
          { x: 66, y: 10, c: "#fffaf0" },
        ].map((f, i) => (
          <circle key={i} cx={f.x} cy={f.y} r="6.5" fill={f.c} stroke="#2b1608" strokeWidth="2" />
        ))}
        <circle cx="40" cy="27" r="4" fill="#e63946" stroke="#2b1608" strokeWidth="1.8" />
      </svg>
    );
  }

  if (outfit === "royal" && !hideCrown) {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -top-[11%] left-[53%] z-20 h-[19%] w-[32%] -translate-x-1/2 -rotate-3 drop-shadow-[0_2px_2px_rgba(43,22,8,0.45)]"
        viewBox="0 0 80 46"
        fill="none"
      >
        <path
          d="M12 36 L8 14 L26 24 L40 6 L54 24 L72 14 L68 36 Z"
          fill="#ffd166"
          stroke="#2b1608"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <rect x="12" y="34" width="56" height="9" rx="3" fill="#f59e0b" stroke="#2b1608" strokeWidth="3" />
        <circle cx="40" cy="24" r="4" fill="#e63946" stroke="#2b1608" strokeWidth="1.8" />
        <circle cx="24" cy="28" r="2.8" fill="#0e7c7b" stroke="#2b1608" strokeWidth="1.4" />
        <circle cx="56" cy="28" r="2.8" fill="#0e7c7b" stroke="#2b1608" strokeWidth="1.4" />
      </svg>
    );
  }

  return null;
}

export function DogChef({
  mood,
  outfit = "classic",
  alt = "Namma Veetu Dog chef",
  className = "",
  imgClassName = "",
  flip = false,
  crown = false,
  showBadge = false,
  style,
}: DogChefProps) {
  const filter = MOOD_FILTER[mood];
  const imgStyle: CSSProperties = filter ? { filter } : {};
  const animClass = MOOD_ANIM[mood];

  return (
    <div className={`relative flex items-end justify-center ${className}`} style={style}>
      {/* Golden rotating sunburst halo on victory */}
      {mood === "victory" && (
        <div
          aria-hidden="true"
          className="anim-sunburst pointer-events-none absolute left-1/2 top-1/2 z-0 h-[128%] w-[128%] rounded-full opacity-55"
          style={{
            background:
              "repeating-conic-gradient(from 0deg, rgba(255,183,3,0.65) 0deg 16deg, rgba(255,243,214,0) 16deg 36deg)",
            maskImage: "radial-gradient(circle, black 32%, transparent 72%)",
            WebkitMaskImage: "radial-gradient(circle, black 32%, transparent 72%)",
          }}
        />
      )}

      {/* Soft cool aura on heartbroken */}
      {mood === "heartbroken" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 z-0 rounded-full opacity-45"
          style={{
            background: "radial-gradient(circle, rgba(96,165,250,0.45) 0%, transparent 70%)",
          }}
        />
      )}

      {/* Main dog sprite + synchronized wearable outfit */}
      <div
        className="relative z-10 h-full w-full"
        style={{ transform: flip ? "scaleX(-1)" : undefined }}
      >
        <div className={`relative h-full w-full ${animClass}`}>
          <img
            src={DOG_IMG}
            alt={alt}
            draggable={false}
            className={`h-full w-full object-contain ${imgClassName}`}
            style={imgStyle}
          />
          <OutfitOverlay outfit={outfit} hideCrown={mood === "victory" && crown} />
        </div>
      </div>

      {/* Happy serve sparkles & hearts */}
      {mood === "serve" && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
          <span className="anim-sparkle-pop absolute left-1 top-[14%] text-[17px]">✨</span>
          <span
            className="anim-sparkle-pop absolute right-1 top-[10%] text-[16px]"
            style={{ animationDelay: "0.18s" }}
          >
            💖
          </span>
          <span
            className="anim-sparkle-pop absolute right-3 top-[38%] text-[14px]"
            style={{ animationDelay: "0.36s" }}
          >
            ⭐
          </span>
        </div>
      )}

      {/* Fever fire & sparkles */}
      {mood === "fever" && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
          <span className="anim-sparkle-pop absolute -left-1 top-[12%] text-[17px]">🔥</span>
          <span
            className="anim-sparkle-pop absolute -right-1 top-[10%] text-[17px]"
            style={{ animationDelay: "0.22s" }}
          >
            ✨
          </span>
          <span
            className="anim-sparkle-pop absolute left-2 top-[42%] text-[15px]"
            style={{ animationDelay: "0.45s" }}
          >
            🔥
          </span>
        </div>
      )}

      {/* Sad: falling teardrop + optional 🥺 badge */}
      {mood === "sad" && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
          <span className="anim-tear absolute right-[34%] top-[28%] text-[15px] leading-none">
            💧
          </span>
          <span
            className="anim-tear absolute left-[36%] top-[30%] text-[12px] leading-none"
            style={{ animationDelay: "0.55s" }}
          >
            💧
          </span>
          {showBadge && (
            <span className="chunk-sm absolute -left-1 top-[8%] flex h-7 w-7 items-center justify-center rounded-full bg-[#dbeafe] text-[15px]">
              🥺
            </span>
          )}
        </div>
      )}

      {/* Heartbroken: drifting raincloud + staggered teardrops */}
      {mood === "heartbroken" && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
          <div className="anim-cloud-drift absolute -top-3 left-1/2 flex flex-col items-center">
            <span className="text-[40px] leading-none drop-shadow-[0_2px_2px_rgba(0,0,0,0.2)]">
              🌧️
            </span>
          </div>
          <span className="anim-tear absolute left-[34%] top-[24%] text-[15px] leading-none">
            💧
          </span>
          <span
            className="anim-tear absolute right-[34%] top-[26%] text-[15px] leading-none"
            style={{ animationDelay: "0.42s" }}
          >
            💧
          </span>
          <span
            className="anim-tear absolute left-[48%] top-[28%] text-[13px] leading-none"
            style={{ animationDelay: "0.85s" }}
          >
            💧
          </span>
          {showBadge && (
            <span className="chunk-sm absolute right-2 top-[12%] flex h-8 w-8 items-center justify-center rounded-full bg-[#fee2e2] text-[17px]">
              💔
            </span>
          )}
        </div>
      )}

      {/* Victory: celebratory orbiting stars/hearts + 3-star crown */}
      {mood === "victory" && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
          {crown && (
            <span className="anim-bob absolute -top-5 left-1/2 -translate-x-1/2 text-[34px] leading-none drop-shadow-[0_2px_2px_rgba(43,22,8,0.45)]">
              👑
            </span>
          )}
          <span className="anim-sparkle-pop absolute left-0 top-[14%] text-[22px]">⭐</span>
          <span
            className="anim-sparkle-pop absolute right-0 top-[16%] text-[21px]"
            style={{ animationDelay: "0.22s" }}
          >
            💖
          </span>
          <span
            className="anim-sparkle-pop absolute -left-1 top-[52%] text-[19px]"
            style={{ animationDelay: "0.48s" }}
          >
            ✨
          </span>
          <span
            className="anim-sparkle-pop absolute -right-1 top-[50%] text-[20px]"
            style={{ animationDelay: "0.7s" }}
          >
            🎉
          </span>
        </div>
      )}
    </div>
  );
}
