import type { SVGProps } from "react";

export type AvatarState =
  | "happy"
  | "waiting"
  | "impatient"
  | "fuming"
  | "served"
  | "angry";

interface IngredientIconProps {
  id?: string;
  className?: string;
}

const INK = "#2b1608";

/**
 * Authentic South Indian chunky-outlined SVG icons for all 6 raw ingredients.
 * Designed to stay crisp from 14px inline recipe hints up to 36px buttons.
 */
export function IngredientIcon({ id, className = "h-7 w-7" }: IngredientIconProps) {
  if (!id) return null;

  const baseProps: SVGProps<SVGSVGElement> = {
    viewBox: "0 0 48 48",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    className: `shrink-0 ${className}`,
    "aria-hidden": true,
  };

  switch (id) {
    case "batter":
      // Stainless-steel maavu pathiram filled with creamy fermented batter + steel karandi ladle
      return (
        <svg {...baseProps}>
          {/* Shadow */}
          <ellipse cx="24" cy="40" rx="16" ry="3.5" fill={INK} opacity="0.18" />
          {/* Steel karandi ladle rising from bowl */}
          <path
            d="M27 25 L37 7 C38 5.2 40.8 6.8 39.8 8.6 L30.5 26"
            fill="#cbd5e1"
            stroke={INK}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="38.5" cy="7.5" r="1.4" fill="#fff" />
          {/* Steel vessel body */}
          <path
            d="M7 22 C7 35, 13 39, 24 39 C35 39, 41 35, 41 22 Z"
            fill="#cbd5e1"
            stroke={INK}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Steel curved reflection */}
          <path
            d="M12 25 C12.5 31.5, 15.5 34.5, 19.5 35.5"
            stroke="#f8fafc"
            strokeWidth="2.6"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M35.5 25 C35 30, 33 33, 30 34.5"
            stroke="#64748b"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.55"
          />
          {/* Flared rim */}
          <ellipse cx="24" cy="21" rx="17.5" ry="6.5" fill="#94a3b8" stroke={INK} strokeWidth="2.6" />
          {/* Creamy white dosa/idli batter inside */}
          <ellipse cx="24" cy="21" rx="14.5" ry="4.8" fill="#fff9e6" stroke={INK} strokeWidth="1.6" />
          {/* Swirl & tiny fermented bubbles */}
          <path
            d="M16 21.5 Q22 18.2 28 21.2 Q31 22.5 34 20.5"
            stroke="#ebd5a7"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="15" cy="20.2" r="1.1" fill="#e6cfa0" />
          <circle cx="20.5" cy="23.2" r="1" fill="#e6cfa0" />
          <circle cx="31.5" cy="22.4" r="1.1" fill="#e6cfa0" />
          {/* Ladle spoon scoop dipping with white batter coat */}
          <ellipse cx="26.5" cy="21.5" rx="4.2" ry="2.2" fill="#e2e8f0" stroke={INK} strokeWidth="1.8" />
          <path d="M23.5 21.5 Q26.5 19.5 29.5 21.5" fill="#fffdf5" />
          {/* Tiny batter drop on ladle shaft */}
          <circle cx="33.5" cy="14" r="1.5" fill="#fff9e6" stroke={INK} strokeWidth="1.2" />
        </svg>
      );

    case "decoction":
      // Authentic 2-tier South Indian stainless-steel filter coffee percolator
      return (
        <svg {...baseProps}>
          {/* Shadow */}
          <ellipse cx="24" cy="42" rx="13" ry="3" fill={INK} opacity="0.18" />
          {/* Bottom collector chamber */}
          <rect
            x="13.5"
            y="25"
            width="21"
            height="16"
            rx="3.5"
            fill="#cbd5e1"
            stroke={INK}
            strokeWidth="2.5"
          />
          {/* Rich decoction window sheen hint at bottom */}
          <path
            d="M15 35 L33 35 L33 38 C33 39.2 31.8 40 30.5 40 L17.5 40 C16.2 40 15 39.2 15 38 Z"
            fill="#5c2c0e"
            opacity="0.32"
          />
          {/* Middle seam collar (perforated tier division) */}
          <rect x="11.5" y="23.5" width="25" height="3.8" rx="1.9" fill="#94a3b8" stroke={INK} strokeWidth="2.2" />
          {/* Top brewing chamber */}
          <rect
            x="13.5"
            y="10.5"
            width="21"
            height="13.5"
            rx="2.5"
            fill="#e2e8f0"
            stroke={INK}
            strokeWidth="2.5"
          />
          {/* Brushed steel shine */}
          <rect x="16.8" y="12.5" width="3.2" height="9.5" rx="1.2" fill="#ffffff" opacity="0.85" />
          <rect x="16.8" y="28.5" width="3.2" height="10.5" rx="1.2" fill="#ffffff" opacity="0.8" />
          {/* Domed steel lid */}
          <path
            d="M11.5 11.5 C11.5 7.5, 36.5 7.5, 36.5 11.5 Z"
            fill="#cbd5e1"
            stroke={INK}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Lid handle knob */}
          <path d="M21.5 7.5 L21.5 5.2 C21.5 4, 26.5 4, 26.5 5.2 L26.5 7.5" fill="#94a3b8" stroke={INK} strokeWidth="2.2" />
          <circle cx="24" cy="4.4" r="2.1" fill="#e2e8f0" stroke={INK} strokeWidth="2" />
          {/* Dark coffee aroma bean badge on front */}
          <ellipse cx="26.5" cy="33" rx="4.2" ry="3.2" transform="rotate(-22 26.5 33)" fill="#6f3612" stroke={INK} strokeWidth="1.6" />
          <path d="M24 34 Q26.5 33 29 31.8" stroke="#d9a066" strokeWidth="1.3" strokeLinecap="round" />
          {/* Tiny drip splash */}
          <circle cx="38" cy="18" r="2.4" fill="#6f3612" stroke={INK} strokeWidth="1.4" />
          <path d="M38 14.2 C39 15.8 39.8 16.8 39.8 17.8" stroke="#6f3612" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case "milk":
      // Traditional South Indian steel/brass paal pathiram brimming with frothy milk
      return (
        <svg {...baseProps}>
          <ellipse cx="24" cy="41.5" rx="14" ry="3" fill={INK} opacity="0.18" />
          {/* Rounded belly steel/brass vessel */}
          <path
            d="M12 18 C8.5 23, 9.5 37, 17 40.5 L31 40.5 C38.5 37, 39.5 23, 36 18 Z"
            fill="#e2e8f0"
            stroke={INK}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Subtle warm brass base trim */}
          <path
            d="M13 36.5 L35 36.5 C33.5 39 32 40 31 40.5 L17 40.5 C16 40 14.5 39 13 36.5 Z"
            fill="#e9b949"
            stroke={INK}
            strokeWidth="1.6"
          />
          {/* Steel vertical highlight */}
          <path d="M15 21.5 C13.8 27, 14.5 32.5, 16.5 35" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" opacity="0.9" />
          {/* Narrowed neck & flared pouring rim */}
          <path
            d="M10.5 14 L12 19 L36 19 L37.5 14 Z"
            fill="#cbd5e1"
            stroke={INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <ellipse cx="24" cy="14" rx="14" ry="5" fill="#94a3b8" stroke={INK} strokeWidth="2.5" />
          {/* Rich creamy frothy milk surface */}
          <ellipse cx="24" cy="13.8" rx="11.5" ry="3.7" fill="#fffdf7" stroke={INK} strokeWidth="1.3" />
          {/* Fluffy froth puffs overflowing slightly */}
          <circle cx="19" cy="12" r="3.4" fill="#fff" stroke={INK} strokeWidth="1.8" />
          <circle cx="24.5" cy="11.2" r="3.8" fill="#fff" stroke={INK} strokeWidth="1.8" />
          <circle cx="29.5" cy="12.4" r="3" fill="#fff" stroke={INK} strokeWidth="1.8" />
          {/* Clean seamless white top fill covering inner puff lines */}
          <ellipse cx="24.2" cy="13.2" rx="8.8" ry="2.6" fill="#fffdf7" />
          {/* Warm rising milk steam wisps */}
          <path d="M19 6.5 Q20.5 4.8 19 3" stroke="#94a3b8" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M26 6 Q27.5 4.2 26 2.5" stroke="#94a3b8" strokeWidth="1.7" strokeLinecap="round" />
          {/* Tiny drip on side */}
          <path d="M33.5 17.5 C34.5 21 35 23.5 33.8 25" stroke="#fffdf7" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="33.8" cy="25.5" r="1.4" fill="#fffdf7" stroke={INK} strokeWidth="1" />
        </svg>
      );

    case "noodles":
      // Bright yellow curly Maggi noodle block + iconic red masala sachet corner
      return (
        <svg {...baseProps}>
          <ellipse cx="24" cy="41" rx="17" ry="3" fill={INK} opacity="0.18" />
          {/* Red masala sachet tucked behind right corner */}
          <g transform="rotate(14 34 15)">
            <rect x="27" y="6" width="14" height="17" rx="2" fill="#dc2626" stroke={INK} strokeWidth="2.2" />
            <rect x="29" y="10" width="10" height="5" rx="1" fill="#ffd166" />
            <path d="M28 6.5 L30.5 4.5 L33 6.5 L35.5 4.5 L38 6.5 L40.5 4.5 L41 7" fill="#dc2626" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
          </g>
          {/* Yellow curly instant noodle cake */}
          <rect
            x="6"
            y="14"
            width="32"
            height="24"
            rx="5.5"
            fill="#fbbf24"
            stroke={INK}
            strokeWidth="2.6"
          />
          {/* Deep toasted golden wavy strands */}
          <path
            d="M9 19 Q12 16 15 19 T21 19 T27 19 T33 19"
            stroke="#b45309"
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M9 24.5 Q12 21.5 15 24.5 T21 24.5 T27 24.5 T33 24.5"
            stroke="#d97706"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M9 30 Q12 27 15 30 T21 30 T27 30 T33 30"
            stroke="#b45309"
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M10 34.5 Q13 32.2 16 34.5 T22 34.5 T28 34.5 T34 34.5"
            stroke="#d97706"
            strokeWidth="1.9"
            strokeLinecap="round"
            fill="none"
          />
          {/* Bright butter highlights */}
          <path d="M10.5 17.5 Q13.5 15.8 16.5 17.5" stroke="#fef3c7" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M22.5 23 Q25.5 21.3 28.5 23" stroke="#fef3c7" strokeWidth="1.8" strokeLinecap="round" />
          {/* Little loose curly noodle tail sticking out bottom left */}
          <path d="M8 31 C4.5 32.5, 4.5 36.5, 8 37.5" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M8 31 C4.5 32.5, 4.5 36.5, 8 37.5" stroke={INK} strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </svg>
      );

    case "egg":
      // Country egg (naattu muttai) + cracked golden yolk with green chilli & onion on steel plate
      return (
        <svg {...baseProps}>
          {/* Steel saucer plate */}
          <ellipse cx="24" cy="34" rx="20" ry="9" fill="#94a3b8" stroke={INK} strokeWidth="2.5" />
          <ellipse cx="24" cy="33" rx="16.5" ry="6.8" fill="#e2e8f0" stroke={INK} strokeWidth="1.6" />
          {/* Whole brown country egg standing behind right */}
          <path
            d="M31.5 10 C36.5 10, 39.5 17.5, 39.5 23.5 C39.5 28.5, 36 31, 31.5 31 C27 31, 23.5 28.5, 23.5 23.5 C23.5 17.5, 26.5 10, 31.5 10 Z"
            fill="#f5dfc3"
            stroke={INK}
            strokeWidth="2.4"
          />
          <ellipse cx="28.5" cy="17.5" rx="2.1" ry="4" transform="rotate(14 28.5 17.5)" fill="#fff" opacity="0.7" />
          {/* Cracked raw egg white pooled on front-left */}
          <path
            d="M8.5 31 C7 27, 13.5 25, 19.5 25.5 C26.5 26, 30.5 29, 29.5 33 C28.5 37, 22 38.5, 16 38 C10.5 37.5, 9.5 34.5, 8.5 31 Z"
            fill="#fffdf7"
            stroke={INK}
            strokeWidth="2"
          />
          {/* Glossy golden yolk */}
          <circle cx="19" cy="31.5" r="5.6" fill="#f59e0b" stroke={INK} strokeWidth="2" />
          <circle cx="17.2" cy="29.6" r="1.8" fill="#fef08a" />
          {/* Tiny chopped green chilli & shallot onion flecks (classic kalakki / omelette prep) */}
          <circle cx="12.5" cy="30" r="1.4" fill="#16a34a" stroke={INK} strokeWidth="0.9" />
          <circle cx="25.5" cy="32.5" r="1.3" fill="#16a34a" stroke={INK} strokeWidth="0.9" />
          <circle cx="14.2" cy="35" r="1.2" fill="#e11d48" opacity="0.8" />
          <circle cx="24.2" cy="28.8" r="1.2" fill="#f43f5e" opacity="0.75" />
        </svg>
      );

    case "dough":
      // Authentic Madurai parotta dough: 3 glossy oiled white maida balls on a stainless-steel plate!
      return (
        <svg {...baseProps}>
          {/* Steel plate shadow */}
          <ellipse cx="24" cy="39" rx="20" ry="5" fill={INK} opacity="0.18" />
          {/* Flat brushed stainless-steel plate */}
          <ellipse cx="24" cy="33.5" rx="20.5" ry="9" fill="#94a3b8" stroke={INK} strokeWidth="2.6" />
          <ellipse cx="24" cy="32.2" rx="17" ry="6.8" fill="#e2e8f0" stroke={INK} strokeWidth="1.6" />
          {/* Back-left glossy oiled maida parotta ball */}
          <circle cx="16.5" cy="26.5" r="8.4" fill="#fff7e6" stroke={INK} strokeWidth="2.4" />
          <path d="M12 24 C13.5 21, 17 20.2, 20 21.5" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M13 29.5 C15 31.8, 19 32, 21.5 30.2" stroke="#f0d5a8" strokeWidth="2" strokeLinecap="round" />
          {/* Back-right glossy oiled maida parotta ball */}
          <circle cx="31.5" cy="26.5" r="8.4" fill="#fff4db" stroke={INK} strokeWidth="2.4" />
          <path d="M27.5 23.5 C29.2 21, 32.5 20.4, 35.5 21.8" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M28 29.5 C30 31.8, 34 32, 36.5 30.2" stroke="#e9c892" strokeWidth="2" strokeLinecap="round" />
          {/* Front-top hero parotta dough ball with subtle golden oil sheen & spiral tuck */}
          <circle cx="24" cy="21" r="9.2" fill="#fff9ec" stroke={INK} strokeWidth="2.5" />
          {/* Golden oil pool sheen at base */}
          <ellipse cx="24" cy="26.5" rx="6.2" ry="2.2" fill="#f6c453" opacity="0.45" />
          {/* Authentic hand-rolled maida spiral tuck */}
          <path
            d="M20.5 20.5 C21.2 17.5, 26.8 17.2, 27.6 20.5 C28.2 23, 24.8 24.5, 23 23 C21.8 22, 22.8 19.8, 24.8 20.2"
            stroke="#e0b97e"
            strokeWidth="1.9"
            strokeLinecap="round"
            fill="none"
          />
          {/* Glossy oil highlight sparkles */}
          <path d="M18.6 17.8 C19.5 15.2, 22.4 13.8, 25 14" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="29.5" cy="17.5" r="1.4" fill="#ffffff" />
          {/* Little oil glisten droplets on steel plate */}
          <ellipse cx="11.5" cy="34.2" rx="2.2" ry="1" fill="#f59e0b" opacity="0.55" />
          <ellipse cx="36" cy="34.5" rx="2" ry="0.9" fill="#f59e0b" opacity="0.55" />
        </svg>
      );

    default:
      return null;
  }
}

interface NeighbourAvatarProps {
  name: string;
  state?: AvatarState;
  className?: string;
}

/**
 * Shared expressive eyes/brows/mouth layer so every South Indian character
 * visibly reacts from happy → waiting → impatient → fuming → served / angry.
 */
function Expression({
  state,
  glasses,
  aviators,
  moustache,
  beard,
  eyebrowsColor = INK,
  yOffset = 0,
}: {
  state: AvatarState;
  glasses?: boolean;
  aviators?: boolean;
  moustache?: string;
  beard?: boolean;
  eyebrowsColor?: string;
  yOffset?: number;
}) {
  const isAngry = state === "angry" || state === "fuming";
  const isImpatient = state === "impatient";
  const isServed = state === "served";
  const isHappy = state === "happy";

  return (
    <g transform={`translate(0 ${yOffset})`}>
      {/* Rosy / flushed cheeks */}
      {(isServed || isHappy) && (
        <>
          <circle cx="16.5" cy="28" r="2.2" fill="#f43f5e" opacity="0.28" />
          <circle cx="31.5" cy="28" r="2.2" fill="#f43f5e" opacity="0.28" />
        </>
      )}
      {isAngry && (
        <>
          <circle cx="16.5" cy="28" r="2.8" fill="#ef4444" opacity="0.45" />
          <circle cx="31.5" cy="28" r="2.8" fill="#ef4444" opacity="0.45" />
        </>
      )}

      {/* Eyebrows */}
      {isAngry ? (
        <>
          <path d="M16 20.5 L22 22.8" stroke={eyebrowsColor} strokeWidth="2.1" strokeLinecap="round" />
          <path d="M32 20.5 L26 22.8" stroke={eyebrowsColor} strokeWidth="2.1" strokeLinecap="round" />
        </>
      ) : isImpatient ? (
        <>
          <path d="M16.5 21.2 L22 22.3" stroke={eyebrowsColor} strokeWidth="1.9" strokeLinecap="round" />
          <path d="M31.5 21.2 L26 22.3" stroke={eyebrowsColor} strokeWidth="1.9" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M16.8 21.4 Q19.3 20.1 21.8 21.4" stroke={eyebrowsColor} strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <path d="M26.2 21.4 Q28.7 20.1 31.2 21.4" stroke={eyebrowsColor} strokeWidth="1.6" strokeLinecap="round" fill="none" />
        </>
      )}

      {/* Eyes or Aviators */}
      {aviators ? (
        <g>
          <path
            d="M14.2 22.8 L23 22.8 C23.2 27.6 19.6 29 17.5 28.4 C15.2 27.8 14 25.6 14.2 22.8 Z"
            fill="#1e293b"
            stroke="#d97706"
            strokeWidth="1.3"
          />
          <path
            d="M25 22.8 L33.8 22.8 C34 25.6 32.8 27.8 30.5 28.4 C28.4 29 24.8 27.6 25 22.8 Z"
            fill="#1e293b"
            stroke="#d97706"
            strokeWidth="1.3"
          />
          <line x1="22.8" y1="23.5" x2="25.2" y2="23.5" stroke="#f59e0b" strokeWidth="1.4" />
          <line x1="16.2" y1="24.2" x2="18.2" y2="26.2" stroke="#94a3b8" strokeWidth="1.1" strokeLinecap="round" opacity="0.7" />
          <line x1="27" y1="24.2" x2="29" y2="26.2" stroke="#94a3b8" strokeWidth="1.1" strokeLinecap="round" opacity="0.7" />
        </g>
      ) : isServed ? (
        <>
          <path d="M17.2 25 Q19.4 22.6 21.5 25" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M26.5 25 Q28.6 22.6 30.8 25" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <circle cx="19.3" cy="24.8" r={isAngry ? 1.8 : 1.7} fill={INK} />
          <circle cx="28.7" cy="24.8" r={isAngry ? 1.8 : 1.7} fill={INK} />
          <circle cx="19.9" cy="24.2" r="0.55" fill="#fff" />
          <circle cx="29.3" cy="24.2" r="0.55" fill="#fff" />
        </>
      )}

      {/* Optional clear reading/techie glasses */}
      {glasses && !aviators && (
        <g stroke="#1e293b" strokeWidth="1.5" fill="none">
          <rect x="15.2" y="22.2" width="7.8" height="5.4" rx="2.2" />
          <rect x="25" y="22.2" width="7.8" height="5.4" rx="2.2" />
          <line x1="23" y1="24.8" x2="25" y2="24.8" />
        </g>
      )}

      {/* Small nose */}
      <path d="M23.5 26.8 Q24 28.4 25 27.6" stroke="#7c4a2d" strokeWidth="1.2" strokeLinecap="round" fill="none" />

      {/* Optional moustache */}
      {moustache && (
        <path
          d="M18.2 30.2 Q21.5 28.2 24 29.8 Q26.5 28.2 29.8 30.2 Q27.2 31.6 24 30.7 Q20.8 31.6 18.2 30.2 Z"
          fill={moustache}
          stroke={INK}
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
      )}

      {/* Mouth */}
      {state === "angry" ? (
        <path d="M20 33.4 Q24 30.8 28 33.4 Q24 35.6 20 33.4 Z" fill="#991b1b" stroke={INK} strokeWidth="1.3" />
      ) : state === "fuming" ? (
        <rect x="20" y="31.8" width="8" height="3.2" rx="1.2" fill="#fff" stroke={INK} strokeWidth="1.4" />
      ) : state === "impatient" ? (
        <path d="M21 32.8 Q24 31.4 27 32.8" stroke={INK} strokeWidth="1.7" strokeLinecap="round" fill="none" />
      ) : isServed ? (
        <path d="M19.8 31.2 Q24 35.6 28.2 31.2 Z" fill="#e11d48" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      ) : beard ? (
        <path d="M20.6 31.8 Q24 34 27.4 31.8" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      ) : (
        <path d="M20.6 31.4 Q24 34.1 27.4 31.4" stroke={INK} strokeWidth="1.6" strokeLinecap="round" fill="none" />
      )}

      {/* Sweat drop when impatient */}
      {isImpatient && (
        <path
          d="M35.2 19.5 C36.6 21.8 37.2 23 36.2 24 C35 25 33.8 23.8 34.2 22.5 Z"
          fill="#38bdf8"
          stroke={INK}
          strokeWidth="1"
        />
      )}
    </g>
  );
}

/**
 * Authentic South Indian character portraits for all 12 neighbours + 3 VIP guests.
 */
export function NeighbourAvatar({
  name,
  state = "waiting",
  className = "h-9 w-9",
}: NeighbourAvatarProps) {
  const isAngry = state === "angry";
  const isFuming = state === "fuming";
  const isServed = state === "served";

  const bgByState = isAngry
    ? "#fecaca"
    : isFuming
    ? "#fee2e2"
    : isServed
    ? "#bbf7d0"
    : name === "Food Vlogger" || name === "Periyamma" || name === "Cinema Dir"
    ? "#fef3c7"
    : "#fde68a";

  let skin = "#c58c5d";
  if (name === "Paatti" || name === "Thatha" || name === "Periyamma") skin = "#c99264";
  if (name === "Auto Anna" || name === "Cycle Anna" || name === "Watchman") skin = "#a96e44";
  if (name === "Techie Bro" || name === "Akka" || name === "School Ponnu") skin = "#c88d5c";

  const faceShape = (
    <>
      {/* Ears */}
      <circle cx="12.5" cy="25.5" r="3" fill={skin} stroke={INK} strokeWidth="1.8" />
      <circle cx="35.5" cy="25.5" r="3" fill={skin} stroke={INK} strokeWidth="1.8" />
      {/* Neck */}
      <rect x="20.5" y="34" width="7" height="6" rx="2" fill={skin} stroke={INK} strokeWidth="1.8" />
      {/* Head */}
      <ellipse cx="24" cy="24.5" rx="11.5" ry="12.2" fill={skin} stroke={INK} strokeWidth="2.2" />
    </>
  );

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={`clip-${name.replace(/\s+/g, "-")}`}>
          <circle cx="24" cy="24" r="21.5" />
        </clipPath>
      </defs>

      {/* Portrait backing disc */}
      <circle cx="24" cy="24" r="22" fill={bgByState} stroke={INK} strokeWidth="2.6" />

      <g clipPath={`url(#clip-${name.replace(/\s+/g, "-")})`}>
        {name === "Aunty" && (
          <>
            {/* Hair bun behind with jasmine garland */}
            <circle cx="24" cy="12" r="7" fill="#1c1917" stroke={INK} strokeWidth="2" />
            <circle cx="18.5" cy="13.5" r="2.2" fill="#fffdf5" stroke={INK} strokeWidth="1" />
            <circle cx="22" cy="11.8" r="2.2" fill="#fffdf5" stroke={INK} strokeWidth="1" />
            <circle cx="26" cy="11.8" r="2.2" fill="#fffdf5" stroke={INK} strokeWidth="1" />
            <circle cx="29.5" cy="13.5" r="2.2" fill="#fffdf5" stroke={INK} strokeWidth="1" />
            {/* Maroon cotton saree shoulders + gold zari border */}
            <path d="M7 48 C8 38, 16 36, 24 36 C32 36, 40 38, 41 48 Z" fill="#9f1239" stroke={INK} strokeWidth="2.2" />
            <path d="M12 48 L22 36.5 L26 36.5 L18 48 Z" fill="#f59e0b" />
            {faceShape}
            {/* Hair parting */}
            <path d="M12.5 23 C12 13, 36 13, 35.5 23 C33 17, 26 15.5, 24 17 C22 15.5, 15 17, 12.5 23 Z" fill="#1c1917" stroke={INK} strokeWidth="1.8" />
            {/* Bindi + jhumkas */}
            <circle cx="24" cy="19.8" r="1.4" fill="#dc2626" />
            <circle cx="12.2" cy="29.2" r="1.8" fill="#fbbf24" stroke={INK} strokeWidth="1" />
            <circle cx="35.8" cy="29.2" r="1.8" fill="#fbbf24" stroke={INK} strokeWidth="1" />
            <Expression state={state} />
          </>
        )}

        {name === "Auto Anna" && (
          <>
            {/* Khaki auto driver uniform shirt */}
            <path d="M6 48 C7 38, 15 36, 24 36 C33 36, 41 38, 42 48 Z" fill="#b79c63" stroke={INK} strokeWidth="2.2" />
            <path d="M17 36 L24 43 L31 36" fill="#fef3c7" stroke={INK} strokeWidth="1.5" />
            <line x1="24" y1="43" x2="24" y2="48" stroke={INK} strokeWidth="1.5" />
            {/* Epaulet badges */}
            <rect x="9" y="38.5" width="6" height="2.4" rx="1" fill="#1f2937" />
            <rect x="33" y="38.5" width="6" height="2.4" rx="1" fill="#1f2937" />
            {faceShape}
            {/* Thick wavy hair */}
            <path d="M12 22 C11 10, 37 10, 36 22 C33 17, 29 15.5, 24 16 C19 15.5, 15 17, 12 22 Z" fill="#1c1917" stroke={INK} strokeWidth="2" />
            {/* Red/gold pottu tilak */}
            <line x1="24" y1="17.8" x2="24" y2="20.2" stroke="#dc2626" strokeWidth="1.8" strokeLinecap="round" />
            <Expression state={state} moustache="#1c1917" />
          </>
        )}

        {name === "Watchman" && (
          <>
            {/* Dark khaki security uniform */}
            <path d="M6 48 C7 38, 15 36, 24 36 C33 36, 41 38, 42 48 Z" fill="#64748b" stroke={INK} strokeWidth="2.2" />
            <path d="M18 36 L24 42 L30 36" fill="#1e293b" stroke={INK} strokeWidth="1.5" />
            <circle cx="24" cy="44" r="1.3" fill="#fbbf24" />
            {faceShape}
            {/* Peaked security cap */}
            <path d="M11 17 L37 17 L34.5 9.5 C29 7.5, 19 7.5, 13.5 9.5 Z" fill="#334155" stroke={INK} strokeWidth="2" />
            <rect x="11.5" y="16" width="25" height="3.2" rx="1.2" fill="#0f172a" stroke={INK} strokeWidth="1.6" />
            {/* Brass cap emblem */}
            <circle cx="24" cy="12.8" r="2.6" fill="#fbbf24" stroke={INK} strokeWidth="1.3" />
            <Expression state={state} moustache="#475569" eyebrowsColor="#334155" />
          </>
        )}

        {name === "College Paiyan" && (
          <>
            {/* Teal casual tee + backpack strap */}
            <path d="M6 48 C8 38, 15 36, 24 36 C33 36, 40 38, 42 48 Z" fill="#0d9488" stroke={INK} strokeWidth="2.2" />
            <path d="M12.5 38 L14 48" stroke="#1e293b" strokeWidth="4.2" />
            <path d="M35.5 38 L34 48" stroke="#1e293b" strokeWidth="4.2" />
            <path d="M20 36 Q24 40.5 28 36" fill="#c58c5d" stroke={INK} strokeWidth="1.5" />
            {faceShape}
            {/* Trendy spiked / messy hair */}
            <path
              d="M12.5 22 C11.5 13, 17 10.5, 22 11.5 C24 9.5, 30 9.5, 33 13 C36 14, 36.5 18, 35.5 22 C33 16, 17 16, 12.5 22 Z"
              fill="#1c1917"
              stroke={INK}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <Expression state={state} />
          </>
        )}

        {name === "Paatti" && (
          <>
            {/* White hair bun */}
            <circle cx="24" cy="11.5" r="6.5" fill="#e2e8f0" stroke={INK} strokeWidth="2" />
            {/* Traditional green & gold saree */}
            <path d="M6 48 C8 38, 15 36, 24 36 C33 36, 40 38, 42 48 Z" fill="#15803d" stroke={INK} strokeWidth="2.2" />
            <path d="M14 48 L22 36.5 L26 36.5 L20 48 Z" fill="#fbbf24" />
            {faceShape}
            {/* Silver-white hair swept back */}
            <path d="M12.5 23 C12 12, 36 12, 35.5 23 C33 16.5, 26 15, 24 16.5 C22 15, 15 16.5, 12.5 23 Z" fill="#f1f5f9" stroke={INK} strokeWidth="1.8" />
            {/* Vibhuti line & red bindi */}
            <line x1="20.5" y1="18.2" x2="27.5" y2="18.2" stroke="#f8fafc" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="24" cy="20" r="1.4" fill="#dc2626" />
            {/* Gold earrings */}
            <circle cx="12.5" cy="28.5" r="1.6" fill="#fbbf24" stroke={INK} strokeWidth="1" />
            <circle cx="35.5" cy="28.5" r="1.6" fill="#fbbf24" stroke={INK} strokeWidth="1" />
            <Expression state={state} glasses eyebrowsColor="#94a3b8" />
          </>
        )}

        {name === "Mama" && (
          <>
            {/* Crisp white shirt collar + subtle gold chain */}
            <path d="M6 48 C8 38, 15 36, 24 36 C33 36, 40 38, 42 48 Z" fill="#f8fafc" stroke={INK} strokeWidth="2.2" />
            <path d="M18 36 L24 42.5 L30 36" fill="#e2e8f0" stroke={INK} strokeWidth="1.5" />
            <path d="M21 37 Q24 42 27 37" stroke="#f59e0b" strokeWidth="1.5" fill="none" />
            {faceShape}
            {/* Neat side-parted hair with classic hairline */}
            <path d="M12.5 23 C12 12.5, 20 11, 24 12.5 C29 10.5, 36 13, 35.5 23 C33 17.5, 28.5 16.5, 24 17.5 C19.5 16, 15 17.5, 12.5 23 Z" fill="#27272a" stroke={INK} strokeWidth="1.9" />
            <circle cx="24" cy="20" r="1.3" fill="#dc2626" />
            <Expression state={state} moustache="#27272a" />
          </>
        )}

        {name === "School Ponnu" && (
          <>
            {/* Twin oiled braids with bright red ribbons */}
            <path d="M13 24 L10 38" stroke="#1c1917" strokeWidth="5.2" strokeLinecap="round" />
            <path d="M35 24 L38 38" stroke="#1c1917" strokeWidth="5.2" strokeLinecap="round" />
            <circle cx="10.2" cy="36.5" r="2.6" fill="#e11d48" stroke={INK} strokeWidth="1.2" />
            <circle cx="37.8" cy="36.5" r="2.6" fill="#e11d48" stroke={INK} strokeWidth="1.2" />
            {/* White shirt + navy school pinafore straps + red tie */}
            <path d="M7 48 C9 38, 16 36, 24 36 C32 36, 39 38, 41 48 Z" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
            <path d="M14 37.5 L15 48" stroke="#1e3a8a" strokeWidth="5" />
            <path d="M34 37.5 L33 48" stroke="#1e3a8a" strokeWidth="5" />
            <path d="M22.5 36.5 L25.5 36.5 L26 43 L24 46 L22 43 Z" fill="#dc2626" stroke={INK} strokeWidth="1.1" />
            {faceShape}
            {/* Cute center-parted schoolgirl bangs */}
            <path d="M12.5 23 C12 12, 36 12, 35.5 23 C33 17, 27 16, 24 18.2 C21 16, 15 17, 12.5 23 Z" fill="#1c1917" stroke={INK} strokeWidth="1.8" />
            <circle cx="24" cy="20.4" r="1.2" fill="#dc2626" />
            <Expression state={state} />
          </>
        )}

        {name === "Thatha" && (
          <>
            {/* Soft cream jubba collar */}
            <path d="M6 48 C8 38, 15 36, 24 36 C33 36, 40 38, 42 48 Z" fill="#fef9c3" stroke={INK} strokeWidth="2.2" />
            <line x1="24" y1="36" x2="24" y2="48" stroke="#d97706" strokeWidth="1.8" />
            {faceShape}
            {/* Distinguished white hair sides */}
            <path d="M12.2 22 C12 13, 18 11, 24 12 C30 11, 36 13, 35.8 22 C33.5 16.5, 29 15.5, 24 16 C19 15.5, 14.5 16.5, 12.2 22 Z" fill="#f1f5f9" stroke={INK} strokeWidth="1.7" />
            {/* Triple vibhuti + red kumkum */}
            <line x1="18.5" y1="16.8" x2="29.5" y2="16.8" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="19" y1="18.8" x2="29" y2="18.8" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="24" cy="19.6" r="1.5" fill="#dc2626" />
            <Expression state={state} glasses moustache="#f1f5f9" eyebrowsColor="#94a3b8" />
          </>
        )}

        {name === "Akka" && (
          <>
            {/* Shoulder-length dark hair behind */}
            <path d="M11 22 C10 10, 38 10, 37 22 L39 40 L9 40 Z" fill="#1c1917" stroke={INK} strokeWidth="1.8" />
            {/* Teal office kurti + subtle lanyard */}
            <path d="M7 48 C9 38, 16 36, 24 36 C32 36, 39 38, 41 48 Z" fill="#0284c7" stroke={INK} strokeWidth="2.2" />
            <path d="M20 36 L24 44.5 L28 36" stroke="#fbbf24" strokeWidth="2" fill="none" />
            <rect x="21.5" y="43.5" width="5" height="4" rx="0.8" fill="#fff" stroke={INK} strokeWidth="1" />
            {faceShape}
            {/* Sleek side-swept hair */}
            <path d="M12.5 23 C12 12, 36 12, 35.5 23 C33 17.5, 25 14.5, 12.5 23 Z" fill="#1c1917" stroke={INK} strokeWidth="1.8" />
            <circle cx="24" cy="19.8" r="1.2" fill="#dc2626" />
            <circle cx="12.2" cy="28.2" r="1.3" fill="#fff" stroke={INK} strokeWidth="0.9" />
            <circle cx="35.8" cy="28.2" r="1.3" fill="#fff" stroke={INK} strokeWidth="0.9" />
            <Expression state={state} />
          </>
        )}

        {name === "Cycle Anna" && (
          <>
            {/* Checked blue shirt + iconic white cotton towel (thundu) over shoulder */}
            <path d="M6 48 C7 38, 15 36, 24 36 C33 36, 41 38, 42 48 Z" fill="#2563eb" stroke={INK} strokeWidth="2.2" />
            <line x1="6" y1="43" x2="42" y2="43" stroke="#93c5fd" strokeWidth="1.5" />
            <path d="M11 36.5 L18 36.5 L17 48 L9.5 48 Z" fill="#fffdf7" stroke={INK} strokeWidth="1.8" />
            <line x1="10.2" y1="44.5" x2="17.2" y2="44.5" stroke="#dc2626" strokeWidth="1.8" />
            {faceShape}
            <path d="M12 22 C11.5 11.5, 36.5 11.5, 36 22 C33 16.5, 27 15.5, 24 16 C19 15.5, 15 16.5, 12 22 Z" fill="#1c1917" stroke={INK} strokeWidth="1.8" />
            <Expression state={state} moustache="#1c1917" />
          </>
        )}

        {name === "Cricket Bhai" && (
          <>
            {/* Bright Team-India blue cricket jersey */}
            <path d="M6 48 C7 38, 15 36, 24 36 C33 36, 41 38, 42 48 Z" fill="#1d4ed8" stroke={INK} strokeWidth="2.2" />
            <path d="M19 36 L24 41.5 L29 36" fill="#f97316" stroke={INK} strokeWidth="1.4" />
            <line x1="10" y1="40" x2="15" y2="48" stroke="#f97316" strokeWidth="2.4" />
            <line x1="38" y1="40" x2="33" y2="48" stroke="#f97316" strokeWidth="2.4" />
            {faceShape}
            {/* Subtle beard jawline */}
            <path d="M14 27.5 C15 34, 19.5 36.5, 24 36.5 C28.5 36.5, 33 34, 34 27.5 C32 32.5, 28 33.5, 24 33.5 C20 33.5, 16 32.5, 14 27.5 Z" fill="#1c1917" opacity="0.88" />
            {/* Sporty blue cricket cap */}
            <path d="M11.5 17.5 C12 9, 36 9, 36.5 17.5 Z" fill="#1e40af" stroke={INK} strokeWidth="2" />
            <path d="M10.5 17.5 Q24 14.5 37.5 17.5 L35.5 19.6 Q24 17 12.5 19.6 Z" fill="#f97316" stroke={INK} strokeWidth="1.5" />
            {/* Mini wooden cricket bat leaning at edge */}
            <g transform="rotate(24 40 36)">
              <rect x="37" y="25" width="5.5" height="17" rx="1.2" fill="#e9c46a" stroke={INK} strokeWidth="1.5" />
              <rect x="38.5" y="18" width="2.6" height="7" rx="1" fill="#1c1917" stroke={INK} strokeWidth="1" />
            </g>
            <Expression state={state} beard />
          </>
        )}

        {name === "Techie Bro" && (
          <>
            {/* Dark charcoal hoodie + drawstrings + blue IT company ID lanyard */}
            <path d="M5.5 48 C6.5 37.5, 14 35.5, 24 35.5 C34 35.5, 41.5 37.5, 42.5 48 Z" fill="#334155" stroke={INK} strokeWidth="2.2" />
            {/* Hoodie rim */}
            <path d="M15 36 Q24 40.5 33 36" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" fill="none" />
            {/* White drawstrings */}
            <line x1="20.5" y1="39.5" x2="20" y2="45.5" stroke="#f8fafc" strokeWidth="1.3" strokeLinecap="round" />
            <line x1="27.5" y1="39.5" x2="28" y2="45.5" stroke="#f8fafc" strokeWidth="1.3" strokeLinecap="round" />
            {/* Blue IT Office Lanyard + White ID card */}
            <path d="M17.5 36.2 L24 44.5 L30.5 36.2" stroke="#0284c7" strokeWidth="2.5" fill="none" />
            <rect x="21" y="43.5" width="6" height="4.5" rx="0.9" fill="#ffffff" stroke={INK} strokeWidth="1.2" />
            <rect x="22.1" y="44.8" width="3.8" height="1.2" rx="0.4" fill="#0284c7" />
            {faceShape}
            {/* White wireless earbuds peeking in ears */}
            <rect x="10.2" y="25" width="2.4" height="5.5" rx="1.2" fill="#ffffff" stroke={INK} strokeWidth="1.1" />
            <rect x="35.4" y="25" width="2.4" height="5.5" rx="1.2" fill="#ffffff" stroke={INK} strokeWidth="1.1" />
            {/* Light neatly trimmed techie beard */}
            <path d="M14.2 28 C15.2 34, 19.6 36.4, 24 36.4 C28.4 36.4, 32.8 34, 33.8 28 C32.2 32.6, 28 33.8, 24 33.8 C20 33.8, 15.8 32.6, 14.2 28 Z" fill="#27272a" opacity="0.82" />
            {/* Modern fade/styled hair */}
            <path d="M12.5 22 C11.5 11.5, 19 10, 25 11 C31 10.5, 36.5 13, 35.5 22 C33 16.5, 29 15.8, 24 16 C19 15.8, 15 16.5, 12.5 22 Z" fill="#18181b" stroke={INK} strokeWidth="2" />
            <Expression state={state} glasses beard />
          </>
        )}

        {name === "Food Vlogger" && (
          <>
            {/* Mustard/crimson casual influencer overshirt */}
            <path d="M5.5 48 C6.5 37.5, 14 35.5, 24 35.5 C34 35.5, 41.5 37.5, 42.5 48 Z" fill="#ea580c" stroke={INK} strokeWidth="2.2" />
            <path d="M19 36 L24 44 L29 36" fill="#fef3c7" stroke={INK} strokeWidth="1.5" />
            {/* Clip-on collar lapel mic */}
            <circle cx="19" cy="40.2" r="2.1" fill="#0f172a" stroke="#fbbf24" strokeWidth="1" />
            <line x1="19" y1="42.3" x2="18.2" y2="48" stroke="#0f172a" strokeWidth="1.2" />
            {faceShape}
            {/* Stylish full beard */}
            <path d="M13.5 26.8 C14.2 34.4, 19.2 37.2, 24 37.2 C28.8 37.2, 33.8 34.4, 34.5 26.8 C32.6 32.5, 28.4 33.8, 24 33.8 C19.6 33.8, 15.4 32.5, 13.5 26.8 Z" fill="#18181b" />
            {/* Voluminous styled wavy hair */}
            <path
              d="M12 22 C11 11.5, 17 8.5, 24.5 9.5 C31.5 9, 36.8 12.5, 36 22 C33 16, 28 15, 24 16 C19 15, 15 16.5, 12 22 Z"
              fill="#18181b"
              stroke={INK}
              strokeWidth="2"
            />
            <Expression state={state} beard />
            {/* Held-up smartphone filming a food reel in foreground corner with REC dot! */}
            <g transform="rotate(-12 37.5 34)">
              <rect x="33" y="25.5" width="9.5" height="16" rx="2" fill="#0f172a" stroke={INK} strokeWidth="1.8" />
              <rect x="34.2" y="27.2" width="7.1" height="11.6" rx="0.8" fill="#38bdf8" />
              <circle cx="36.2" cy="29.4" r="1.4" fill="#ef4444" />
              <rect x="36.5" y="39.8" width="2.5" height="0.8" rx="0.4" fill="#94a3b8" />
            </g>
          </>
        )}

        {name === "Periyamma" && (
          <>
            {/* Lush jasmine (mallipoo) garland behind bun */}
            <circle cx="24" cy="11.5" r="7.5" fill="#1c1917" stroke={INK} strokeWidth="2" />
            <path d="M14.5 14 Q24 6.5 33.5 14" stroke="#fffdf7" strokeWidth="4.6" strokeLinecap="round" strokeDasharray="0.1 4.2" />
            <path d="M14.5 14 Q24 6.5 33.5 14" stroke={INK} strokeWidth="0.9" strokeLinecap="round" strokeDasharray="0.1 4.2" opacity="0.4" />
            {/* Regal maroon & gold Kanjeevaram silk saree */}
            <path d="M5 48 C6 37.5, 14 35.5, 24 35.5 C34 35.5, 42 37.5, 43 48 Z" fill="#881337" stroke={INK} strokeWidth="2.2" />
            <path d="M11 48 L21.5 36 L26.5 36 L19 48 Z" fill="#f59e0b" />
            {/* Heavy gold necklace */}
            <path d="M16.5 36.8 Q24 43.2 31.5 36.8" stroke="#fbbf24" strokeWidth="3.2" fill="none" strokeLinecap="round" />
            <circle cx="24" cy="40.2" r="2.2" fill="#e11d48" stroke="#fbbf24" strokeWidth="1.2" />
            {faceShape}
            {/* Hair sweep */}
            <path d="M12.5 23 C12 12.5, 36 12.5, 35.5 23 C33 17, 26 15.5, 24 17 C22 15.5, 15 17, 12.5 23 Z" fill="#1c1917" stroke={INK} strokeWidth="1.8" />
            {/* Red bindi + tiny diamond mookuthi nose pin + gold jhumkas */}
            <circle cx="24" cy="19.6" r="1.7" fill="#dc2626" />
            <circle cx="26.2" cy="27.2" r="1" fill="#ffffff" stroke="#fbbf24" strokeWidth="0.7" />
            <circle cx="11.8" cy="29.5" r="2.2" fill="#fbbf24" stroke={INK} strokeWidth="1.2" />
            <circle cx="36.2" cy="29.5" r="2.2" fill="#fbbf24" stroke={INK} strokeWidth="1.2" />
            <Expression state={state} />
          </>
        )}

        {name === "Cinema Dir" && (
          <>
            {/* Signature crisp black kurta/shirt collar */}
            <path d="M5.5 48 C6.5 37.5, 14 35.5, 24 35.5 C34 35.5, 41.5 37.5, 42.5 48 Z" fill="#18181b" stroke={INK} strokeWidth="2.2" />
            <path d="M18.5 36 L24 42.5 L29.5 36" fill="#27272a" stroke="#f59e0b" strokeWidth="1.4" />
            {/* Mini clapperboard gold pin */}
            <rect x="29" y="40.5" width="7" height="5" rx="0.8" fill="#fef3c7" stroke={INK} strokeWidth="1.2" />
            <line x1="29" y1="42" x2="36" y2="42" stroke={INK} strokeWidth="1.5" strokeDasharray="1.5 1.2" />
            {faceShape}
            {/* Salt-and-pepper designer beard */}
            <path d="M13.5 26.8 C14.5 34.4, 19.2 37.2, 24 37.2 C28.8 37.2, 33.5 34.4, 34.5 26.8 C32.6 32.5, 28.4 33.8, 24 33.8 C19.6 33.8, 15.4 32.5, 13.5 26.8 Z" fill="#52525b" />
            <path d="M18 33 Q24 36.2 30 33" stroke="#e4e4e7" strokeWidth="1.3" fill="none" opacity="0.7" />
            {/* Signature black director's cap */}
            <path d="M11 17.5 C11.5 9.5, 36.5 9.5, 37 17.5 Z" fill="#18181b" stroke={INK} strokeWidth="2" />
            <path d="M10.5 17.5 Q24 14.5 37.5 17.5 L35.5 19.6 Q24 17 12.5 19.6 Z" fill="#09090b" stroke="#f59e0b" strokeWidth="1" />
            <Expression state={state} aviators beard eyebrowsColor="#3f3f46" />
          </>
        )}
      </g>

      {/* Outer crisp ring highlight on top of clip */}
      <circle
        cx="24"
        cy="24"
        r="22"
        fill="none"
        stroke={isAngry ? "#dc2626" : isServed ? "#16a34a" : INK}
        strokeWidth="2.6"
      />
    </svg>
  );
}
