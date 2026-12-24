import type { Customer, VenueId } from "../game/types";
import { NeighbourAvatar } from "./GameIcons";

interface KitchenSceneProps {
  venue: VenueId;
  customers: (Customer | null)[];
  anyCooking: boolean;
  feverActive: boolean;
  rushActive: boolean;
  dogX: number;
}

const QUEUE_NAMES = ["Auto Anna", "Aunty", "Paatti", "Techie Bro"];

export function KitchenScene({
  venue,
  customers,
  anyCooking,
  feverActive,
  rushActive,
  dogX,
}: KitchenSceneProps) {
  const activeCount = customers.filter(Boolean).length;
  const happyCustomer = customers.find((c) => c?.status === "happy");
  const fumingCustomer = customers.find(
    (c) => c?.status === "waiting" && c.patience / c.maxPatience <= 0.22
  );
  const angryCustomer = customers.find((c) => c?.status === "angry");
  const showQueueCount = rushActive ? 3 : activeCount >= 2 ? 2 : activeCount === 1 ? 1 : 0;

  const isCart = venue === "cart";
  const isMess = venue === "mess";
  const isHotel = venue === "hotel";

  // Venue-specific wall / sky / floor palettes
  const wallBg = feverActive
    ? "linear-gradient(180deg, #ffca58 0%, #ffe399 68%, #f8cf7a 100%)"
    : isCart
    ? "linear-gradient(180deg, #1b264f 0%, #274060 65%, #335c81 100%)"
    : isMess
    ? "linear-gradient(180deg, #d8f3dc 0%, #edf6f0 70%, #cce8d6 100%)"
    : isHotel
    ? "linear-gradient(180deg, #5b1826 0%, #7a1f33 65%, #4a1220 100%)"
    : rushActive
    ? "linear-gradient(180deg, #f9bc6b 0%, #fde0a8 68%, #f4c686 100%)"
    : "linear-gradient(180deg, #fce2a6 0%, #fff1cc 72%, #f5deb3 100%)";

  const floorBg = feverActive
    ? {
        backgroundColor: "#d94e34",
        backgroundImage:
          "linear-gradient(45deg, rgba(255,209,102,0.38) 25%, transparent 25%, transparent 75%, rgba(255,209,102,0.38) 75%), linear-gradient(45deg, rgba(255,209,102,0.38) 25%, transparent 25%, transparent 75%, rgba(255,209,102,0.38) 75%)",
        backgroundSize: "44px 44px",
        backgroundPosition: "0 0, 22px 22px",
      }
    : isCart
    ? {
        backgroundColor: "#3f4756",
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.08) 1.5px, transparent 1.6px), linear-gradient(180deg, #323946 0%, #485060 100%)",
        backgroundSize: "16px 16px, 100% 100%",
        backgroundPosition: "0 0, 0 0",
      }
    : isMess
    ? {
        backgroundColor: "#d9ded8",
        backgroundImage:
          "radial-gradient(rgba(45,106,79,0.22) 2px, transparent 2.2px), radial-gradient(rgba(181,101,29,0.18) 1.8px, transparent 2px), linear-gradient(45deg, rgba(255,255,255,0.3) 25%, transparent 25%)",
        backgroundSize: "24px 24px, 19px 19px, 38px 38px",
        backgroundPosition: "0 0, 10px 12px, 0 0",
      }
    : isHotel
    ? {
        backgroundColor: "#f5ebd6",
        backgroundImage:
          "linear-gradient(45deg, rgba(201,151,56,0.28) 25%, transparent 25%, transparent 75%, rgba(201,151,56,0.28) 75%), linear-gradient(45deg, rgba(201,151,56,0.28) 25%, transparent 25%, transparent 75%, rgba(201,151,56,0.28) 75%)",
        backgroundSize: "48px 48px",
        backgroundPosition: "0 0, 24px 24px",
      }
    : {
        backgroundColor: "#e07a5f",
        backgroundImage:
          "linear-gradient(45deg, rgba(255,243,214,0.28) 25%, transparent 25%, transparent 75%, rgba(255,243,214,0.28) 75%), linear-gradient(45deg, rgba(255,243,214,0.28) 25%, transparent 25%, transparent 75%, rgba(255,243,214,0.28) 75%)",
        backgroundSize: "44px 44px",
        backgroundPosition: "0 0, 22px 22px",
      };

  const skyBg = isCart
    ? "linear-gradient(180deg, #0f172a 0%, #1e3a5f 65%, #fb8500 100%)"
    : isMess
    ? "linear-gradient(180deg, #e8f5e9 0%, #fff3d6 100%)"
    : isHotel
    ? "linear-gradient(180deg, #3c0f1a 0%, #6b1d2f 65%, #b07d2b 100%)"
    : feverActive
    ? "linear-gradient(180deg, #ff9f43 0%, #ffd166 100%)"
    : rushActive
    ? "linear-gradient(180deg, #f28482 0%, #f6bd60 100%)"
    : "linear-gradient(180deg, #6ec1e4 0%, #b8e6f5 70%, #fff1c9 100%)";

  const plaqueTitle = isCart
    ? "ANNA CART"
    : isMess
    ? "MADURAI MESS"
    : isHotel
    ? "GRAND PALACE"
    : "NAMMA VEEDU";
  const plaqueSub = isCart
    ? "★ HOT TIFFIN ★"
    : isMess
    ? "★ TODAY SPL ★"
    : isHotel
    ? "★ ★ ★ ★ ★"
    : "★ EST. HOME ★";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 select-none overflow-hidden"
    >
      {/* ============ UPPER WALL (0% - 45%) ============ */}
      <div
        className="absolute inset-x-0 top-0 h-[45%] transition-colors duration-700"
        style={{ background: wallBg }}
      >
        {/* Night market stars for Street Cart */}
        {isCart && (
          <div className="absolute inset-0">
            {[
              { x: "8%", y: "14%" }, { x: "22%", y: "26%" }, { x: "33%", y: "10%" },
              { x: "84%", y: "18%" }, { x: "91%", y: "34%" }, { x: "78%", y: "42%" },
            ].map((s, i) => (
              <span
                key={i}
                className="anim-twinkle absolute h-1.5 w-1.5 rounded-full bg-[#fff3b0]"
                style={{ left: s.x, top: s.y, animationDelay: `${i * 0.35}s` }}
              />
            ))}
          </div>
        )}

        {/* Hotel luxury velvet side drapes */}
        {isHotel && (
          <>
            <div className="absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-[#3d0c18] to-[#8a1c36] opacity-90 shadow-[inset_-2px_0_0_#f59e0b]" />
            <div className="absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-[#3d0c18] to-[#8a1c36] opacity-90 shadow-[inset_2px_0_0_#f59e0b]" />
          </>
        )}

        {/* Subtle vertical plank sheen for Home / Mess */}
        {!isCart && !isHotel && (
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, rgba(43,22,8,0.07) 0 1px, transparent 1px 32px)",
            }}
          />
        )}

        {/* Sign Plaque (left top) */}
        <div
          className={`absolute left-2.5 top-2 z-10 flex flex-col items-center rounded-lg border-2 border-[#2b1608] px-2 py-1 shadow-[2px_2px_0_#2b1608] ${
            isCart
              ? "bg-[#e63946]"
              : isMess
              ? "bg-[#1b4332]"
              : isHotel
              ? "bg-[#b07d2b]"
              : "bg-[#7f4f24]"
          }`}
        >
          <div
            className={`rounded-sm border px-1.5 py-0.5 text-center leading-none ${
              isCart
                ? "border-[#ffd166] bg-[#2b1608]"
                : isMess
                ? "border-[#b7e4c7]/80 bg-[#081c15]"
                : isHotel
                ? "border-[#fff3d6] bg-[#4a1220]"
                : "border-[#e6c280]/70 bg-[#5c3618]"
            }`}
          >
            <span className="block text-[7px] font-extrabold tracking-[0.14em] text-[#ffd166]">
              {plaqueSub}
            </span>
            <span className="block text-[9.5px] font-extrabold tracking-wide text-[#fff3d6]">
              {plaqueTitle}
            </span>
          </div>
        </div>

        {/* Venue-specific Left Wall Props */}
        {isCart ? (
          /* Streetlamp + hanging spice pouch on Cart */
          <div className="absolute bottom-[18%] left-3 z-10 flex items-end gap-2">
            <span className="text-[28px] leading-none drop-shadow-[0_0_8px_rgba(255,209,102,0.85)]">🏮</span>
            <span className="text-[22px] leading-none">🛺</span>
          </div>
        ) : isMess ? (
          /* Spinning Mess Hall Ceiling Fan + Chalkboard Menu */
          <>
            <div className="absolute left-3 top-[46%] z-10 rounded-md border-2 border-[#2b1608] bg-[#1b4332] px-2 py-1 text-[7.5px] font-extrabold leading-tight text-[#fffaf0] shadow-[1px_2px_0_#2b1608]">
              <div>• ROAST DOSA</div>
              <div>• MUTTER PAROTTA</div>
              <div>• DEGREE COFFEE</div>
            </div>
            <div className="absolute right-[10%] top-1.5 z-10 flex flex-col items-center opacity-85">
              <div className="h-3 w-1 bg-[#2b1608]" />
              <div className="anim-fan-spin h-2 w-14 rounded-full border border-[#2b1608] bg-[#7f4f24]" />
            </div>
          </>
        ) : isHotel ? (
          /* Grand Royal Hotel Crystal Chandelier & Brass Kuthuvilakku */
          <>
            <div className="absolute right-[8%] top-0.5 z-10 flex flex-col items-center">
              <div className="h-2 w-0.5 bg-[#ffd166]" />
              <span className="anim-twinkle text-[26px] leading-none drop-shadow-[0_0_10px_rgba(255,209,102,0.9)]">
                ✨
              </span>
              <div className="flex gap-0.5 -mt-1">
                <span className="h-2 w-2 rounded-full bg-[#ffd166]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#fff3d6]" />
                <span className="h-2 w-2 rounded-full bg-[#ffd166]" />
              </div>
            </div>
            <div className="absolute bottom-[16%] left-8 z-10 text-[24px] leading-none drop-shadow-[0_0_8px_rgba(255,183,3,0.9)]">
              🪔
            </div>
          </>
        ) : (
          /* Home Kitchen Shelf: Masala Dabbas, Brass Davara-Tumbler & Pickle Jar */
          <>
            <svg
              className="absolute left-1.5 top-[42%] z-10 h-[56px] w-[108px]"
              viewBox="0 0 108 56"
              fill="none"
            >
              <rect x="10" y="42" width="6" height="12" rx="1.5" fill="#5c3618" stroke="#2b1608" strokeWidth="1.8" />
              <rect x="86" y="42" width="6" height="12" rx="1.5" fill="#5c3618" stroke="#2b1608" strokeWidth="1.8" />
              <rect x="2" y="37" width="102" height="7" rx="2.5" fill="#a46936" stroke="#2b1608" strokeWidth="2" />
              <rect x="10" y="21" width="22" height="16" rx="3" fill="#d9e2ec" stroke="#2b1608" strokeWidth="1.8" />
              <rect x="8" y="18" width="26" height="5" rx="2" fill="#bcccdc" stroke="#2b1608" strokeWidth="1.8" />
              <rect x="14" y="24" width="4" height="10" rx="1" fill="#ffffff" opacity="0.7" />
              <rect x="37" y="23" width="15" height="14" rx="3" fill="#ffb703" stroke="#2b1608" strokeWidth="1.8" />
              <rect x="39" y="19" width="11" height="4" rx="1" fill="#e63946" stroke="#2b1608" strokeWidth="1.6" />
              <path d="M58 31 C58 37, 74 37, 74 31 Z" fill="#f4b942" stroke="#2b1608" strokeWidth="1.7" />
              <rect x="61" y="22" width="10" height="11" rx="2" fill="#ffd166" stroke="#2b1608" strokeWidth="1.7" />
              <rect x="63" y="24" width="2.5" height="7" rx="1" fill="#fff8dc" opacity="0.8" />
              <path d="M79 25 Q79 21 86 21 Q93 21 93 25 L94 34 Q94 37 86 37 Q78 37 78 34 Z" fill="#f4ede4" stroke="#2b1608" strokeWidth="1.8" />
              <path d="M79 27 Q86 29 93 27 L94 34 Q94 37 86 37 Q78 37 78 34 Z" fill="#8b4513" opacity="0.85" />
              <rect x="81" y="17" width="10" height="4.5" rx="1.5" fill="#d9a066" stroke="#2b1608" strokeWidth="1.6" />
            </svg>
            <svg
              className="absolute left-[112px] top-[14%] z-10 h-[44px] w-[34px] opacity-95"
              viewBox="0 0 34 44"
              fill="none"
            >
              <rect x="2" y="3" width="30" height="4" rx="2" fill="#7f4f24" stroke="#2b1608" strokeWidth="1.5" />
              <circle cx="10" cy="5" r="2" fill="#ffd166" stroke="#2b1608" strokeWidth="1.2" />
              <line x1="10" y1="7" x2="10" y2="27" stroke="#627d98" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M5 27 C5 34, 15 34, 15 27 Z" fill="#bcccdc" stroke="#2b1608" strokeWidth="1.5" />
              <circle cx="24" cy="5" r="2" fill="#ffd166" stroke="#2b1608" strokeWidth="1.2" />
              <line x1="24" y1="7" x2="24" y2="24" stroke="#627d98" strokeWidth="2.4" strokeLinecap="round" />
              <ellipse cx="24" cy="29" rx="5" ry="6" fill="#d9e2ec" stroke="#2b1608" strokeWidth="1.5" />
              <circle cx="22.5" cy="27.5" r="0.9" fill="#2b1608" />
              <circle cx="25.5" cy="27.5" r="0.9" fill="#2b1608" />
              <circle cx="24" cy="30.5" r="0.9" fill="#2b1608" />
            </svg>
          </>
        )}

        {/* ============ CENTER ARCHED DOORWAY / STALL / SERVING PASS ============ */}
        <div
          className={`absolute bottom-0 left-[38%] z-10 h-[92%] w-[41%] max-w-[168px] overflow-hidden border-[3.5px] border-b-0 border-[#2b1608] p-[5px] pb-0 shadow-[inset_0_4px_8px_rgba(0,0,0,0.3)] ${
            isCart
              ? "rounded-t-2xl bg-[#9ca3af]"
              : isHotel
              ? "rounded-t-[54px] bg-[#c99738]"
              : isMess
              ? "rounded-t-2xl bg-[#2d6a4f]"
              : "rounded-t-[48px] bg-[#6f3f1d]"
          }`}
        >
          <div
            className={`relative h-full w-full overflow-hidden border-2 border-b-0 border-[#2b1608] ${
              isCart || isMess ? "rounded-t-xl" : "rounded-t-[42px]"
            }`}
            style={{ background: skyBg }}
          >
            {/* Striped awning for Street Cart */}
            {isCart && (
              <div
                className="absolute inset-x-0 top-0 z-20 h-[22px] border-b-2 border-[#2b1608]"
                style={{
                  background: "repeating-linear-gradient(90deg, #e63946 0 16px, #fff3d6 16px 32px)",
                }}
              >
                <div className="flex h-full items-end justify-around pb-0.5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <span
                      key={i}
                      className="anim-twinkle h-2 w-2 rounded-full bg-[#ffd166]"
                      style={{ animationDelay: `${i * 0.25}s` }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Distant backdrop silhouettes */}
            <svg
              className="absolute inset-x-0 bottom-[26%] h-[54%] w-full opacity-55"
              viewBox="0 0 160 70"
              preserveAspectRatio="none"
            >
              {!isCart && !isHotel && <circle cx="122" cy="18" r="14" fill="#fff3b0" opacity="0.9" />}
              <path d="M0 70 L0 44 L22 30 L44 44 L44 70 Z" fill={isCart ? "#0f172a" : isHotel ? "#2b0912" : "#c97b55"} />
              <path d="M36 70 L36 38 L58 26 L80 38 L80 70 Z" fill={isCart ? "#1e293b" : isHotel ? "#4a1220" : "#e2a87e"} />
              <path d="M108 70 L108 42 L134 28 L160 42 L160 70 Z" fill={isCart ? "#0f172a" : isHotel ? "#2b0912" : "#b86b4b"} />
              <path d="M96 70 Q92 42 86 24" stroke={isCart ? "#064e3b" : "#2d6a4f"} strokeWidth="3.5" fill="none" />
              <path d="M86 24 Q70 16 62 24" stroke={isCart ? "#064e3b" : "#2d6a4f"} strokeWidth="3" fill="none" />
              <path d="M86 24 Q96 10 108 18" stroke={isCart ? "#064e3b" : "#2d6a4f"} strokeWidth="3" fill="none" />
            </svg>

            {/* Veranda / Street / Dining room ledge */}
            <div
              className={`absolute inset-x-0 bottom-0 h-[34%] border-t-2 border-[#2b1608]/60 ${
                isCart ? "bg-[#475569]" : isHotel ? "bg-[#b07d2b]" : isMess ? "bg-[#a7c957]" : "bg-[#e9c46a]"
              }`}
            >
              <div className="absolute inset-x-0 bottom-0 h-[42%] bg-black/15" />
            </div>

            {/* Outside Queue: neighbours lining up! */}
            <div className="absolute inset-x-0 bottom-[6%] flex items-end justify-center gap-1 px-1">
              {Array.from({ length: showQueueCount }).map((_, idx) => (
                <div
                  key={idx}
                  className="anim-queue-bob flex flex-col items-center"
                  style={{
                    animationDelay: `${idx * 0.45}s`,
                    opacity: idx === 2 ? 0.72 : 0.94,
                    transform: `scale(${1 - idx * 0.1})`,
                  }}
                >
                  <NeighbourAvatar
                    name={QUEUE_NAMES[(idx + activeCount) % QUEUE_NAMES.length]}
                    state="waiting"
                    className="h-6 w-6 drop-shadow-[0_1px_1px_rgba(0,0,0,0.28)]"
                  />
                  <span
                    className={`-mt-0.5 h-3 w-5 rounded-t-lg border border-[#2b1608]/60 ${
                      isHotel ? "bg-[#800f2f]" : isCart ? "bg-[#e63946]" : "bg-[#457b9d]"
                    }`}
                  />
                </div>
              ))}
            </div>

            {/* Live doorway emotion echo */}
            {happyCustomer && (
              <div className="anim-chew absolute left-1/2 top-[24%] z-20 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-[#2b1608] bg-[#c8f7c5] px-1.5 py-0.5 text-[9.5px] font-extrabold text-[#1b4332] shadow-[1px_1px_0_#2b1608]">
                😋 *munch* 💖
              </div>
            )}
            {!happyCustomer && angryCustomer && (
              <div className="anim-angry-puff absolute left-1/2 top-[24%] z-20 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-[#2b1608] bg-[#fee2e2] px-1.5 py-0.5 text-[9.5px] font-extrabold text-[#991b1b]">
                😡💨 bye!
              </div>
            )}
            {!happyCustomer && !angryCustomer && fumingCustomer && (
              <div className="anim-angry-puff absolute right-2 top-[24%] z-20 text-[16px] leading-none">
                💢
              </div>
            )}

            {/* Swaying Mango-Leaf & Marigold Thoranam for Home / Mess / Hotel */}
            {!isCart && (
              <svg
                className="anim-sway absolute inset-x-0 top-0 z-20 h-[28px] w-full"
                viewBox="0 0 160 28"
                preserveAspectRatio="none"
              >
                <path d="M-2 2 Q80 18 162 2" stroke="#5c3618" strokeWidth="2.2" fill="none" />
                {[18, 42, 66, 90, 114, 138].map((x, i) => (
                  <g key={x}>
                    <path
                      d={`M${x} ${6 + (i === 2 || i === 3 ? 4 : i === 1 || i === 4 ? 2.5 : 0)} Q${x - 6} 18 ${x} 24 Q${x + 6} 18 ${x} ${6 + (i === 2 || i === 3 ? 4 : i === 1 || i === 4 ? 2.5 : 0)} Z`}
                      fill={isHotel ? "#f59e0b" : "#2a9d4a"}
                      stroke="#1b4332"
                      strokeWidth="1.2"
                    />
                    {i < 5 && (
                      <circle
                        cx={x + 12}
                        cy={7 + (i === 1 || i === 3 ? 3 : i === 2 ? 4 : 0.5)}
                        r="4"
                        fill={isHotel ? "#e63946" : i % 2 === 0 ? "#ffb703" : "#fb8500"}
                        stroke="#2b1608"
                        strokeWidth="1"
                      />
                    )}
                  </g>
                ))}
              </svg>
            )}

            <div className="absolute inset-x-0 bottom-0 h-[5px] border-t-2 border-[#2b1608] bg-[#8d5a33]" />
          </div>
        </div>

        {/* Tile Dado Band along bottom of wall */}
        <div
          className="absolute inset-x-0 bottom-0 z-0 h-[22%] border-y-2 border-[#2b1608]/75"
          style={{
            backgroundColor: feverActive
              ? "#b45309"
              : isCart
              ? "#475569"
              : isMess
              ? "#2d6a4f"
              : isHotel
              ? "#b07d2b"
              : "#0e7c7b",
            backgroundImage:
              "linear-gradient(45deg, rgba(255,243,214,0.34) 25%, transparent 25%), linear-gradient(-45deg, rgba(255,243,214,0.34) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(255,243,214,0.34) 75%), linear-gradient(-45deg, transparent 75%, rgba(255,243,214,0.34) 75%)",
            backgroundSize: "18px 18px",
            backgroundPosition: "0 0, 0 9px, 9px -9px, -9px 0px",
          }}
        />
      </div>

      {/* ============ SUNBEAM / LAMP POOL ============ */}
      <div
        className="absolute left-[31%] top-[44%] z-0 h-[52%] w-[54%] opacity-25"
        style={{
          background: isCart
            ? "linear-gradient(180deg, rgba(255,209,102,0.95) 0%, rgba(255,183,3,0) 100%)"
            : isHotel
            ? "linear-gradient(180deg, rgba(255,220,120,0.95) 0%, rgba(255,183,3,0) 100%)"
            : feverActive
            ? "linear-gradient(180deg, rgba(255,235,130,0.95) 0%, rgba(255,183,3,0) 100%)"
            : "linear-gradient(180deg, rgba(255,250,220,0.95) 0%, rgba(255,243,214,0) 100%)",
          clipPath: "polygon(18% 0%, 82% 0%, 100% 100%, 0% 100%)",
        }}
      />

      {/* ============ LOWER FLOOR (45% - 100%) ============ */}
      <div
        className="absolute inset-x-0 bottom-0 top-[45%] border-t-[3px] border-[#2b1608] transition-colors duration-700"
        style={floorBg}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(43,22,8,0.16) 0%, transparent 24%, transparent 78%, rgba(43,22,8,0.18) 100%)",
          }}
        />

        {/* Floor Welcome Kolam (Home & Hotel) */}
        {(venue === "veedu" || venue === "hotel") && (
          <svg
            className="absolute bottom-[25%] left-[6%] h-[46px] w-[108px] opacity-75"
            viewBox="0 0 108 42"
            fill="none"
          >
            <ellipse
              cx="54"
              cy="21"
              rx="44"
              ry="14"
              stroke={isHotel ? "#b07d2b" : "#fffaf0"}
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <path d="M54 6 Q68 21 54 36 Q40 21 54 6 Z" stroke={isHotel ? "#b07d2b" : "#fffaf0"} strokeWidth="2" />
            <path d="M26 21 Q54 7 82 21 Q54 35 26 21 Z" stroke={isHotel ? "#b07d2b" : "#fffaf0"} strokeWidth="2" />
            <circle cx="54" cy="21" r="3" fill={isHotel ? "#800f2f" : "#fffaf0"} />
            <circle cx="34" cy="21" r="2.2" fill={isHotel ? "#b07d2b" : "#fffaf0"} />
            <circle cx="74" cy="21" r="2.2" fill={isHotel ? "#b07d2b" : "#fffaf0"} />
          </svg>
        )}

        {/* Dashed road marking on Street Cart asphalt */}
        {isCart && (
          <div
            className="absolute bottom-[30%] left-4 right-16 h-1.5 rounded-full opacity-55"
            style={{
              background: "repeating-linear-gradient(90deg, #ffd166 0 22px, transparent 22px 40px)",
            }}
          />
        )}

        {/* Left corner plant / accent */}
        <div className="absolute bottom-[14%] left-1.5 z-0 flex flex-col items-center opacity-95">
          <span className="text-[22px] leading-none drop-shadow-[0_1px_0_rgba(43,22,8,0.4)]">
            {isCart ? "🛢️" : isHotel ? "🏛️" : "🪴"}
          </span>
        </div>

        {/* Floor runner / mat */}
        <div
          className="absolute inset-x-5 bottom-[3%] h-[15%] rounded-full border-2 border-[#2b1608]/45 opacity-85"
          style={{
            background: isHotel
              ? "linear-gradient(90deg, #800f2f 0%, #a4133c 50%, #800f2f 100%)"
              : isCart
              ? "repeating-linear-gradient(90deg, #64748b 0 18px, #334155 18px 26px)"
              : isMess
              ? "repeating-linear-gradient(90deg, #2d6a4f 0 16px, #74c69d 16px 22px)"
              : "repeating-linear-gradient(90deg, #b5651d 0 12px, #e9c46a 12px 18px, #0e7c7b 18px 26px)",
          }}
        />

        {/* Dynamic soft contact shadow directly under Namma Veetu Dog */}
        <div
          className="absolute bottom-[6%] h-[18px] w-[30%] rounded-full transition-[left] duration-300 ease-out"
          style={{
            left: `calc(${dogX}% + 8%)`,
            background:
              "radial-gradient(ellipse at center, rgba(43,22,8,0.42) 0%, rgba(43,22,8,0) 72%)",
          }}
        />
      </div>

      {/* ============ AMBIENT COOKING AROMA STEAM ============ */}
      {anyCooking && (
        <div className="pointer-events-none absolute inset-x-0 bottom-2 z-20 flex justify-around px-6">
          {[0, 0.7, 1.4, 2.1].map((delay, i) => (
            <span
              key={i}
              className="anim-aroma text-[18px] text-white/80"
              style={{ animationDelay: `${delay}s` }}
            >
              ♨️
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
