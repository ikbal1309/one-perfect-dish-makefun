// One Perfect Dish: The Indonesian Recipe Bounty — the hand-in program.
// https://make.fun/bounty/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3
//
// The bounty asks for one concrete Indonesian recipe, amounts and steps
// included, that a judge model compares two at a time on clarity,
// authenticity and how badly the reader wants to cook the dish. This
// program writes exactly one recipe to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt locally).
//
// The dish: rendang daging sapi from Minangkabau — Indonesia's most
// famous slow-cooked dish, and the one a home cook most wants to get
// right. The recipe gives exact amounts for 4 servings, a ground spice
// paste (bumbu halus) as the authentic base, heat levels and timings at
// every step, and doneness cues a first-time cook can check by eye:
// the coconut milk reduced, the oil split out, the beef dark brown and
// tender. A short sensory close — lemongrass and kaffir lime filling
// the kitchen, the gravy thick and oily, better the next day — is the
// payoff that makes the reader want to cook it this week. The text is
// a constant, so every run writes byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one Indonesian recipe, 1-1000 characters.
const RECIPE =
  "RENDANG DAGING SAPI — Minangkabau, 4 porsi.\n" +
  "\n" +
  "Bahan: 500 g daging sapi (sandung lamur, potong 4 cm), 500 ml santan kental, 100 g cabai merah keriting, 8 bawang merah, 4 bawang putih, 3 cm jahe, 3 cm lengkuas, 2 batang serai (geprek), 3 daun jeruk, 1 daun kunyit, 1 sdt ketumbar, 1/2 sdt jintan, 1 sdt garam, 1 sdt gula merah, 2 asam kandis.\n" +
  "\n" +
  "Cara: 1. Haluskan cabai, bawang, jahe, lengkuas, ketumbar, jintan. 2. Tumis bumbu, serai, dan daun 5 menit api sedang sampai harum. 3. Masukkan daging dan santan, didihkan. 4. Masak api kecil 2,5-3 jam, aduk tiap 15 menit, sampai santan menyusut, minyak keluar, dan daging empuk cokelat gelap. Kalau masih berkuah, itu kalio — lanjutkan sampai kering. 5. Diamkan 15 menit, sajikan dengan nasi hangat.\n" +
  "\n" +
  "Aroma serai dan daun jeruk memenuhi dapur; daging empuk berserat, kuah mengental berminyak, pedas gurih yang makin enak keesokan hari.";

// The gate the house scorer enforces: UTF-8 text of 1 to 1000
// characters, not only white space.
function validate(text: string): void {
  if (text.length < 1 || text.length > 1000) {
    throw new Error(
      `entry must be 1-1000 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

function main(): void {
  const text = RECIPE;
  validate(text);

  // The grader hands us /output; outside the grader, MAKEFUN_OUTPUT_DIR
  // lets us point the same program at a scratch folder instead.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the gate counts every character.
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
