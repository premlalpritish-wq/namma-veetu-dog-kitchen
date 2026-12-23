import { useEffect, useRef, useState } from "react";
import { X, Share2, Download } from "lucide-react";
import { DAILY_SHARE_CHILLIES, DOG_IMG, venueById } from "../game/data";
import type { OutfitId, VenueId } from "../game/types";

interface ShareScorecardModalProps {
  venueId: VenueId;
  outfit: OutfitId;
  day: number;
  isEndless: boolean;
  rupees: number;
  served: number;
  bestCombo: number;
  stars: number;
  over: boolean;
  shareRewardAvailable: boolean;
  onShareSuccess: () => void;
  onClose: () => void;
}

function getShareUrlLabel(): string {
  try {
    const host = window.location.host;
    if (!host || host.includes("localhost") || host.includes("127.0.0.1")) {
      return "nammaveetudog.play";
    }
    const cleanPath = window.location.pathname.replace(/\/+$/, "");
    return cleanPath && cleanPath !== "/" ? `${host}${cleanPath}` : host;
  } catch {
    return "nammaveetudog.play";
  }
}

function drawOutfit(
  ctx: CanvasRenderingContext2D,
  outfit: OutfitId,
  dogX: number,
  dogY: number,
  size: number,
  hideCrown: boolean
) {
  if (outfit === "classic") return;

  ctx.save();
  if (outfit === "chef_hat") {
    const w = size * 0.34;
    const h = size * 0.21;
    const cx = dogX + size * 0.53;
    const topY = dogY - size * 0.12;
    ctx.translate(cx, topY + h / 2);
    ctx.rotate(-0.05);
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#2b1608";
    ctx.lineWidth = 7;
    ctx.lineJoin = "round";
    // Puff
    ctx.beginPath();
    ctx.arc(-w * 0.26, -h * 0.08, w * 0.22, 0, Math.PI * 2);
    ctx.arc(0, -h * 0.22, w * 0.26, 0, Math.PI * 2);
    ctx.arc(w * 0.26, -h * 0.08, w * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Clean interior cover + brim
    ctx.beginPath();
    ctx.arc(-w * 0.26, -h * 0.08, w * 0.2, 0, Math.PI * 2);
    ctx.arc(0, -h * 0.22, w * 0.24, 0, Math.PI * 2);
    ctx.arc(w * 0.26, -h * 0.08, w * 0.2, 0, Math.PI * 2);
    ctx.fill();
    roundRect(ctx, -w * 0.36, h * 0.04, w * 0.72, h * 0.32, 10);
    ctx.fillStyle = "#fffaf0";
    ctx.fill();
    ctx.stroke();
  } else if (outfit === "shades") {
    const w = size * 0.32;
    const h = size * 0.11;
    const cx = dogX + size * 0.53;
    const cy = dogY + size * 0.19;
    ctx.strokeStyle = "#2b1608";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.55, cy - h * 0.2);
    ctx.lineTo(cx + w * 0.55, cy - h * 0.2);
    ctx.stroke();
    ctx.fillStyle = "#18181b";
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 5;
    roundRect(ctx, cx - w * 0.44, cy - h * 0.45, w * 0.38, h * 0.9, 14);
    ctx.fill();
    ctx.stroke();
    roundRect(ctx, cx + w * 0.06, cy - h * 0.45, w * 0.38, h * 0.9, 14);
    ctx.fill();
    ctx.stroke();
  } else if (outfit === "festival") {
    const cx = dogX + size * 0.5;
    const cy = dogY + size * 0.39;
    const flowers = [
      { dx: -size * 0.13, dy: -size * 0.03, c: "#ffb703" },
      { dx: -size * 0.08, dy: size * 0.01, c: "#fb8500" },
      { dx: -size * 0.03, dy: size * 0.03, c: "#fffaf0" },
      { dx: size * 0.03, dy: size * 0.03, c: "#ffb703" },
      { dx: size * 0.08, dy: size * 0.01, c: "#fb8500" },
      { dx: size * 0.13, dy: -size * 0.03, c: "#fffaf0" },
    ];
    for (const f of flowers) {
      ctx.beginPath();
      ctx.arc(cx + f.dx, cy + f.dy, 18, 0, Math.PI * 2);
      ctx.fillStyle = f.c;
      ctx.fill();
      ctx.strokeStyle = "#2b1608";
      ctx.lineWidth = 4;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(cx, cy + size * 0.045, 11, 0, Math.PI * 2);
    ctx.fillStyle = "#e63946";
    ctx.fill();
    ctx.stroke();
  } else if (outfit === "royal" && !hideCrown) {
    const cx = dogX + size * 0.53;
    const topY = dogY - size * 0.1;
    const w = size * 0.32;
    const h = size * 0.19;
    ctx.translate(cx, topY + h * 0.5);
    ctx.rotate(-0.05);
    ctx.fillStyle = "#ffd166";
    ctx.strokeStyle = "#2b1608";
    ctx.lineWidth = 7;
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(-w * 0.42, h * 0.35);
    ctx.lineTo(-w * 0.5, -h * 0.25);
    ctx.lineTo(-w * 0.18, h * 0.05);
    ctx.lineTo(0, -h * 0.48);
    ctx.lineTo(w * 0.18, h * 0.05);
    ctx.lineTo(w * 0.5, -h * 0.25);
    ctx.lineTo(w * 0.42, h * 0.35);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#e63946";
    ctx.beginPath();
    ctx.arc(0, h * 0.08, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

export function ShareScorecardModal({
  venueId,
  outfit,
  day,
  isEndless,
  rupees,
  served,
  bestCombo,
  stars,
  over,
  shareRewardAvailable,
  onShareSuccess,
  onClose,
}: ShareScorecardModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [dataUrl, setDataUrl] = useState("");
  const [status, setStatus] = useState("");
  const venue = venueById(venueId);
  const urlLabel = getShareUrlLabel();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 1080;
    const H = 1920;
    canvas.width = W;
    canvas.height = H;

    const draw = (dogImg?: HTMLImageElement) => {
      // Crisp 1080×1920 vibrant vertical Story backdrop
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      if (over) {
        grad.addColorStop(0, "#10233d");
        grad.addColorStop(0.6, "#1e3a5f");
        grad.addColorStop(1, "#334155");
      } else {
        grad.addColorStop(0, "#ffb703");
        grad.addColorStop(0.55, "#ffd166");
        grad.addColorStop(1, "#fff3d6");
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Decorative rotating-style sunburst rays for victory
      const centerX = W / 2;
      const dogCenterY = 820;
      if (!over) {
        ctx.save();
        ctx.translate(centerX, dogCenterY);
        for (let i = 0; i < 12; i++) {
          ctx.rotate(Math.PI / 6);
          ctx.fillStyle = i % 2 === 0 ? "rgba(255, 250, 220, 0.28)" : "rgba(255, 250, 220, 0)";
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.arc(0, 0, 620, 0, Math.PI / 12);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      } else {
        // Cool storm vignette behind heartbroken dog
        const storm = ctx.createRadialGradient(centerX, dogCenterY, 80, centerX, dogCenterY, 500);
        storm.addColorStop(0, "rgba(96, 165, 250, 0.35)");
        storm.addColorStop(1, "rgba(15, 23, 42, 0)");
        ctx.fillStyle = storm;
        ctx.fillRect(0, 320, W, 980);
      }

      // Bold comic border frame
      ctx.strokeStyle = "#2b1608";
      ctx.lineWidth = 20;
      ctx.strokeRect(42, 42, W - 84, H - 84);

      // Venue badge
      ctx.fillStyle = "#2b1608";
      roundRect(ctx, 180, 118, W - 360, 106, 53);
      ctx.fill();
      ctx.fillStyle = "#ffd166";
      ctx.font = "800 46px 'Baloo 2', system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(
        `${venue.emoji} ${venue.name.toUpperCase()} · ${isEndless ? "ENDLESS" : `DAY ${day}`}`,
        W / 2,
        188
      );

      // Headline
      ctx.fillStyle = over ? "#fffaf0" : "#2b1608";
      ctx.font = "800 92px 'Baloo 2', system-ui, sans-serif";
      ctx.fillText(over ? "PAAVAM DOG 🥺" : "VERA LEVEL SHIFT! 🔥", W / 2, 344);

      // Stars row
      ctx.font = "800 102px 'Baloo 2', system-ui, sans-serif";
      ctx.fillText(
        "⭐".repeat(Math.max(0, stars)) + "☆".repeat(Math.max(0, 3 - stars)),
        W / 2,
        476
      );

      // Dog portrait + emotion mood effects + equipped outfit
      const dogSize = 540;
      const dogX = (W - dogSize) / 2;
      const dogY = 560;
      if (dogImg) {
        ctx.save();
        if (over) ctx.filter = "brightness(0.86) saturate(0.62)";
        ctx.drawImage(dogImg, dogX, dogY, dogSize, dogSize);
        ctx.restore();
        drawOutfit(ctx, outfit, dogX, dogY, dogSize, !over && stars === 3);
      }

      if (over) {
        // Heartbroken raincloud (clear of hat/crown) + falling teardrops + broken heart
        ctx.font = "800 130px system-ui, sans-serif";
        ctx.fillText("🌧️", dogX + 60, dogY + 115);
        ctx.font = "800 58px system-ui, sans-serif";
        ctx.fillText("💧", dogX + 195, dogY + 195);
        ctx.fillText("💧", dogX + 365, dogY + 235);
        ctx.fillText("💔", dogX + dogSize - 25, dogY + 150);
      } else {
        // Victory sparkles + 3-star crown
        if (stars === 3) {
          ctx.font = "800 112px system-ui, sans-serif";
          ctx.fillText("👑", W / 2 + 12, 550);
        }
        ctx.font = "800 78px system-ui, sans-serif";
        ctx.fillText("⭐", dogX + 20, dogY + 140);
        ctx.fillText("💖", dogX + dogSize - 20, dogY + 150);
        ctx.fillText("✨", dogX + 10, dogY + 370);
        ctx.fillText("🎉", dogX + dogSize - 10, dogY + 360);
      }

      // Hero ₹ earned card
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#2b1608";
      ctx.lineWidth = 12;
      roundRect(ctx, 108, 1135, W - 216, 270, 56);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#78350f";
      ctx.font = "800 44px 'Baloo 2', system-ui, sans-serif";
      ctx.fillText(isEndless ? "ENDLESS RUN EARNINGS" : "EARNED IN 90 SECONDS", W / 2, 1218);

      ctx.fillStyle = "#2a9d4a";
      ctx.font = "800 144px 'Baloo 2', system-ui, sans-serif";
      ctx.fillText(`₹${rupees}`, W / 2, 1362);

      // Stats line
      ctx.fillStyle = over ? "#f8fafc" : "#2b1608";
      ctx.font = "800 54px 'Baloo 2', system-ui, sans-serif";
      ctx.fillText(`😋 ${served} Fed   ·   🔥 x${bestCombo} Combo`, W / 2, 1498);

      // Funny Tanglish caption
      ctx.fillStyle = over ? "#cbd5e1" : "#5c3618";
      ctx.font = "700 44px 'Baloo 2', system-ui, sans-serif";
      ctx.fillText(
        over
          ? "Aiyo! Burned Paatti's dosa — save him!"
          : "Auto Anna & Food Vlogger gave 5 stars!",
        W / 2,
        1584
      );

      // Attribution + Live Play URL CTA Footer
      ctx.fillStyle = "#e63946";
      ctx.strokeStyle = "#2b1608";
      ctx.lineWidth = 10;
      roundRect(ctx, 118, 1638, W - 236, 178, 52);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#fff3d6";
      ctx.font = "800 48px 'Baloo 2', system-ui, sans-serif";
      ctx.fillText("NAMMA VEETU DOG KITCHEN", W / 2, 1712);

      ctx.fillStyle = "#ffd166";
      ctx.font = "800 40px 'Baloo 2', system-ui, sans-serif";
      ctx.fillText(`▶ PLAY FREE: ${urlLabel}`, W / 2, 1776);

      setDataUrl(canvas.toDataURL("image/png"));
    };

    const img = new Image();
    img.onload = () => draw(img);
    img.onerror = () => draw();
    img.src = DOG_IMG;
  }, [venue.emoji, venue.name, outfit, day, isEndless, rupees, served, bestCombo, stars, over, urlLabel]);

  async function handleShare() {
    if (!dataUrl) return;
    const shareText = over
      ? `Aiyo! I made Namma Veetu Dog cry at ${venue.name} (₹${rupees}) 🥺 Play free: https://${urlLabel}`
      : `Earned ₹${rupees} with ${served} fed & x${bestCombo} combo at ${venue.name}! 🔥 Beat me: https://${urlLabel}`;

    try {
      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], "dog-kitchen-score.png", { type: "image/png" });
      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ title: "Namma Veetu Dog Kitchen", text: shareText, files: [file] });
        setStatus("Shared! 🎉");
        onShareSuccess();
        return;
      }
    } catch {
      /* fallback to download */
    }

    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `dog-kitchen-day${day}-${rupees}.png`;
    a.click();
    setStatus("1080p Story saved! Share on WhatsApp/IG 📸");
    onShareSuccess();
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Share your shift scorecard"
      className="fixed inset-0 z-[60] overflow-y-auto bg-black/75 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]"
    >
      <div className="flex min-h-full items-center justify-center">
        <div className="chunk anim-pop w-full max-w-[360px] rounded-3xl bg-[var(--cream)] p-4 text-center">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-[20px] font-extrabold leading-none">📤 Share Your Shift</h2>
              <p className="text-[11px] font-bold text-neutral-600">1080×1920 Story PNG ready</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close share scorecard"
              className="chunk-sm flex h-8 w-8 items-center justify-center rounded-full bg-white"
            >
              <X size={18} strokeWidth={3} />
            </button>
          </div>

          <canvas ref={canvasRef} className="hidden" />

          {dataUrl && (
            <img
              src={dataUrl}
              alt="Shift scorecard preview"
              className="chunk-sm mx-auto mt-3 h-[340px] w-auto rounded-2xl object-contain"
            />
          )}

          {status && (
            <p className="mt-2 rounded-xl bg-[#c8f7c5] px-2.5 py-1 text-[12px] font-extrabold text-[#1b4332]">
              {status}
            </p>
          )}

          <button
            type="button"
            onClick={() => void handleShare()}
            className="chunk mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--leaf)] py-2.5 text-[16.5px] font-extrabold text-white"
          >
            <Share2 size={18} strokeWidth={2.8} />
            {shareRewardAvailable ? `Share & Get +${DAILY_SHARE_CHILLIES} 🌶️` : "Share / Save 1080p Story"}
            <Download size={16} strokeWidth={2.8} className="opacity-80" />
          </button>
        </div>
      </div>
    </div>
  );
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
