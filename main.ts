import { mkdirSync, writeFileSync } from "node:fs";

// LOCK-3 FORMULA — Best AI Video Formula for Animation (Milo & the Rain Lantern).
// One deterministic text: prompt template + workflow + tool chain + exact
// settings, locking character, sound and visual quality across every scene.
// Gate: /output/entry.txt must be 1-1000 UTF-8 characters, non-whitespace.
const ENTRY = `LOCK-3 FORMULA — Milo & the Rain Lantern
CHAR SHEET (paste verbatim, every scene): 'Milo, small orange tabby, big green eyes, blue knitted scarf, Pixar-style 3D.' Seed 424242 + ref image Milo.png in every prompt.
TEMPLATE: [SHEET] + [ACTION] + [SETTING] + 'soft warm light, 9:16, 24fps'. NEG: 'blurry, extra limbs, morphing face, style drift'.
TOOLS: Kling 2.1 video; ElevenLabs voice 'Milo-warm' (same voice ID, all scenes); CapCut mix.
WORKFLOW: 1 sheet+ref 2 lock seed 3 generate 5s/scene 4 voice 5 mix 6 QC vs ref.
SOUND (layered bed): rain -18dB, piano 60bpm, same meow voice; S2 score +6dB, friends silent (one voice only).
QUALITY: 1080x1920, 24fps, motion 0.35, CFG 7, steps 30, camera push-in, no cuts.
SCENES (TEMPLATE filled): S1: walks alone, rainy street, lantern unlit. S2: lantern glows gold, rain turns to sparkles. S3: shares light with friends under one umbrella.
CARRY: same sheet+seed+ref+voice every scene; if Milo drifts, regenerate with seed 424242 — never edit the sheet.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
