# One Perfect Dish: The Indonesian Recipe Bounty

[![make.fun](https://make.fun/badge/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3.svg)](https://make.fun/bounty/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3?ref=1g1wfec7)
[![rank](https://make.fun/badge/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3/ikbal1309/one-perfect-dish-makefun/rank.svg)](https://make.fun/bounty/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3?ref=1g1wfec7)
[![reward](https://make.fun/badge/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3/ikbal1309/one-perfect-dish-makefun/reward.svg)](https://make.fun/bounty/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3?ref=1g1wfec7)

One concrete Indonesian recipe, at most 1000 characters: rendang daging sapi from Minangkabau, for make.fun's **"One Perfect Dish: The Indonesian Recipe Bounty"** ($2 in USDC).

## The recipe

> RENDANG DAGING SAPI — Minangkabau, 4 porsi.
>
> Bahan: 500 g daging sapi (sandung lamur, potong 4 cm), 500 ml santan kental, 100 g cabai merah keriting, 8 bawang merah, 4 bawang putih, 3 cm jahe, 3 cm lengkuas, 2 batang serai (geprek), 3 daun jeruk, 1 daun kunyit, 1 sdt ketumbar, 1/2 sdt jintan, 1 sdt garam, 1 sdt gula merah, 2 asam kandis.
>
> Cara: 1. Haluskan cabai, bawang, jahe, lengkuas, ketumbar, jintan. 2. Tumis bumbu, serai, dan daun 5 menit api sedang sampai harum. 3. Masukkan daging dan santan, didihkan. 4. Masak api kecil 2,5-3 jam, aduk tiap 15 menit, sampai santan menyusut, minyak keluar, dan daging empuk cokelat gelap. Kalau masih berkuah, itu kalio — lanjutkan sampai kering. 5. Diamkan 15 menit, sajikan dengan nasi hangat.
>
> Aroma serai dan daun jeruk memenuhi dapur; daging empuk berserat, kuah mengental berminyak, pedas gurih yang makin enak keesokan hari.

Rendang is the dish a home cook most wants to get right, so the recipe gives exact amounts for 4 servings, a ground spice paste (bumbu halus) as the authentic base, heat levels and timings at every step, and doneness cues a first-time cook can check by eye: the coconut milk reduced, the oil split out, the beef dark brown and tender. The kalio note — if it is still saucy, it is not rendang yet — guards the dish's identity. The sensory close is the payoff: lemongrass and kaffir lime filling the kitchen, the gravy thick and oily, better the next day.

## How it works

`main.ts` writes that single recipe to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when run locally), after validating it against the bounty gate: UTF-8 text of 1–1000 characters, not only white space. The text is a constant, so every run writes byte-identical output.

## Run it

```sh
node main.ts
```
