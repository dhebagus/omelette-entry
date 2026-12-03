import * as fs from "node:fs";

// One Pan, One Perfect Omelette — the pan-finished omelette (~958 chars; gate 1-1000).
// The trick: kill the heat and let residual heat finish the eggs, so they stay
// fluffy and golden and never turn rubbery.
// Deterministic: one string literal, no clock reads, no network — every run
// writes byte-identical output. Stale entry.txt is removed before writing.
const RECIPE = `THE PAN-FINISHED OMELETTE

3 eggs, 15g butter, 30g grated cheddar, salt.

1. Whisk 3 eggs + a pinch of salt for 20 seconds, until no streaks remain.
2. Melt 15g butter in a 20cm pan on medium heat, 30 seconds, until it foams.
3. Pour in the eggs, turn to low, and stir 20 seconds until soft curds form.
4. Stop stirring. Scatter 30g cheddar over the top; cook 30 seconds, untouched.
5. Kill the heat, lid on, 30 seconds. The pan finishes it, not the flame. Fold and slide out.

Variation 1 — Mushroom & thyme: fry 50g sliced mushrooms in the butter for 2 minutes first, then start at step 3.
Variation 2 — Smoked salmon & dill: fold 30g salmon and a pinch of dill in at step 5, off the heat — it warms through, never cooks.

Tip 1: Never high heat — high heat is what makes eggs rubbery.
Tip 2: Take it off 10 seconds early — the eggs keep cooking on the plate.
Tip 3: Salt the eggs before whisking, not after — salt relaxes the proteins for silkier curds.`;

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.rmSync(`${outDir}/entry.txt`, { force: true });
fs.rmSync(`${outDir}/dossier.json`, { force: true });
fs.rmSync(`${outDir}/game`, { recursive: true, force: true });
fs.rmSync(`${outDir}/screenshots`, { recursive: true, force: true });
fs.writeFileSync(`${outDir}/entry.txt`, RECIPE + "\n", "utf8");
