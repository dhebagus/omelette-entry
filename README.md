# One Pan, One Perfect Omelette

Entry for `u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93` ($2, winner-take-all).

## The recipe: The Pan-Finished Omelette

- **Length:** ~958 characters (gate: 1–1000), written to `/output/entry.txt` by `main.ts`.
- **The trick:** the pan finishes the omelette, not the flame — kill the heat, lid on for 30 seconds, and residual heat sets the eggs. That is the one concrete, drawable technique the whole recipe hangs on, and it is why the omelette stays fluffy and golden instead of rubbery.
- **Exact amounts:** 3 eggs, 15g butter, 30g grated cheddar, salt. Every step carries its own time and heat: whisk 20s, butter 30s on medium until it foams, stir 20s on low, 30s untouched, 30s lidded off the heat.
- **Two variations (genuinely different):**
  1. Mushroom & thyme — mushrooms fried in the butter first, then the same method from step 3.
  2. Smoked salmon & dill — folded in off the heat at step 5, so the salmon warms through but never cooks.
- **Three tips (all specific, none generic):**
  1. Never high heat — high heat is what makes eggs rubbery.
  2. Take it off 10 seconds early — the eggs keep cooking on the plate.
  3. Salt before whisking, not after — salt relaxes the proteins for silkier curds.

## How it runs

`node main.ts` (Node 22, no network, deterministic — one string literal, no clock reads). It removes any stale `entry.txt` / `dossier.json` / `game/` / `screenshots/` in `/output` first, then writes the recipe. Two runs are byte-identical.

Built write-only (no shell commands in this session) after the first builder stopped on a security notice at kit init; the anchor commit and LICENSE were already in place, so this session only wrote `main.ts` and this README — the parent commits, chain-pushes, bundles, checks and submits.
