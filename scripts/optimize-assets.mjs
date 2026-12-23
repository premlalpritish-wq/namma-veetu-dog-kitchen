import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC_DIR = path.resolve("Namma+Veetu+Dog+Kitchen/assets");
const OUT_DIR = path.resolve("src/assets");

const ASSETS = [
  { src: "24e19384eb6bbcb6-dog_chef_cutout.png", out: "dog_chef.webp", size: 640, quality: 88 },
  { src: "125404f3cea5d2ed-food_dosa.png", out: "food_dosa.webp", size: 320, quality: 86 },
  { src: "62b075e09809731a-food_idli.png", out: "food_idli.webp", size: 320, quality: 86 },
  { src: "b936f04cf5e57c2f-food_coffee.png", out: "food_coffee.webp", size: 320, quality: 86 },
  { src: "538f2d4a7ab38c28-food_maggi.png", out: "food_maggi.webp", size: 320, quality: 86 },
  { src: "2cf3dd0a6b4f1749-food_omelette.png", out: "food_omelette.webp", size: 320, quality: 86 },
  { src: "e68ebeabc0ad7f48-food_parotta.png", out: "food_parotta.webp", size: 320, quality: 86 },
];

fs.mkdirSync(OUT_DIR, { recursive: true });

let totalIn = 0;
let totalOut = 0;

for (const item of ASSETS) {
  const inputPath = path.join(SRC_DIR, item.src);
  const outputPath = path.join(OUT_DIR, item.out);

  const inStat = fs.statSync(inputPath);
  totalIn += inStat.size;

  await sharp(inputPath)
    .resize(item.size, item.size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ quality: item.quality, alphaQuality: 90, effort: 5 })
    .toFile(outputPath);

  const outStat = fs.statSync(outputPath);
  totalOut += outStat.size;
  console.log(
    `${item.out}: ${(inStat.size / 1024).toFixed(1)} KiB -> ${(outStat.size / 1024).toFixed(1)} KiB (${((1 - outStat.size / inStat.size) * 100).toFixed(1)}% smaller)`
  );
}

console.log(
  `\nTotal (7 unique assets): ${(totalIn / 1024 / 1024).toFixed(2)} MiB -> ${(totalOut / 1024).toFixed(1)} KiB (${((1 - totalOut / totalIn) * 100).toFixed(1)}% reduction)`
);
