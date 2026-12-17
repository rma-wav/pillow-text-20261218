// Your Pillow Texts You at Midnight — one line, <=140 chars, ends with a period.
// Judge criteria (in order): on-subject pillow text; funny first; pillow in
// character (complaint/nagging/tenderness from the thing you sleep on); twist
// lands quickly with the closing period as snap; fresh specific observation,
// not a well-worn sleep joke or a greeting-card line.
//
// CANDIDATES (24, 6 families). Scores: F=funny / V=pillow voice /
// T=twist speed+snap / R=freshness, each 0-5.
//
// Family A — punched/fluffed into shape, "support" double meaning:
//  A1 "Stop punching me into shape. I've supported you for eight years, and this is the thanks I get."  F5 V5 T4 R5
//  A2 "Please stop punching me into shape. I have been supportive for eight years."                     F4 V5 T3 R5
//  A3 "You punch me, fold me, then call me comfortable. We need couples therapy."                       F4 V4 T4 R4
//  A4 "Every night you beat me into shape and call it getting comfortable."                            F4 V5 T4 R4
//
// Family B — flipped to the cool side / relationship metaphor:
//  B1 "You flip me to the cool side like I won't notice you only love me when I'm cold."               F4 V5 T4 R3
//  B2 "We've been together eight years. You still flip me over when I get warm, like I'm the problem." F4 V5 T4 R3
//  B3 "I'm not cold. You just turned me over and expected a fresh start."                              F3 V4 T3 R3
//  B4 "One warm cheek and suddenly I'm face-down like yesterday's news."                               F3 V4 T4 R4
//
// Family C — drool, tears, pillowcase laundry (gross-specific):
//  C1 "We need to talk about the drool. One side of my face is still damp from Tuesday."               F5 V5 T4 R4
//  C2 "I know every secret you've cried into me, so wash my case before we discuss loyalty."           F4 V5 T4 R4
//  C3 "That stain is not a pattern. We both know what Tuesday night was."                              F4 V4 T4 R4
//  C4 "You drooled, snored, then blamed the mattress. I have receipts and they're damp."                F4 V5 T4 R3
//
// Family D — memory foam / the dent / flatness:
//  D1 "I'm memory foam. I remember every tear, every drool puddle, and the night you practiced that apology." F5 V5 T3 R5
//  D2 "Your head found the dent. Now stop rehearsing tomorrow's argument on me."                       F4 V5 T4 R4
//  D3 "I'm not flat. I'm emotionally unavailable after years of your 3 a.m. business ideas."            F4 V4 T4 R4
//  D4 "Memory foam, remember? I remember the haircut you swore looked fine."                           F4 V4 T4 R4
//
// Family E — phone scrolling / 3 a.m. thoughts beside its face:
//  E1 "You said you can't sleep without me, then scrolled for six hours beside my face."               F4 V5 T4 R3
//  E2 "Your phone is at 4%, your brain is at 100%, and somehow I'm keeping you awake."                 F4 V4 T4 R3
//  E3 "Please stop googling symptoms on my face. Neither of us is dying tonight."                      F4 V5 T4 R4
//  E4 "It's midnight. Your ex is not awake thinking about you, but I am, involuntarily."               F4 V3 T4 R3
//
// Family F — snoring, hugging, being stolen:
//  F1 "You snore directly into my ear, and I don't even have ears. Impressive."                        F3 V4 T4 R3
//  F2 "Hug me all you want, but your partner has filed a formal complaint."                            F3 V4 T3 R3
//  F3 "I was under your head, then your knees, then the floor. Pick a relationship."                   F4 V5 T4 R4
//  F4 "You stole me from your partner again. I am flattered and also evidence."                        F3 V4 T4 R3
//
// PAIRWISE TOP 5 (A1, C1, D1, B2, E3), judged on funny > voice > snap > fresh:
//  A1 vs C1: C1's damp-Tuesday image is vivid, but A1's support pun is a real
//    joke only a pillow can make; A1 wins on funny + freshness.
//  A1 vs D1: D1 is tender and specific but lists three beats before landing;
//    A1 twists in one move. A1 wins on snap.
//  A1 vs B2: cool-side flipping is the well-worn sleep joke the brief warns
//    against; punching/support is fresher. A1 wins.
//  A1 vs E3: E3 could be sent by a mattress or a partner; A1 only by a pillow.
//  C1 vs D1: C1 lands faster; D1 fresher. C1 second overall.
//  Winner: A1 family. Compression next, punchline = support pun + punched.
//
// COMPRESSION of A1, three ways:
//  1. "Stop punching me into shape. I've supported you for eight years, and this is the thanks I get." (94)
//  2. "After eight years of support, you still punch me into shape every night." (72)
//  3. "Eight years of support, and you still punch me into shape nightly." (66)
// Ship the shortest punchline-intact form: both beats (years of "support",
// still punched into shape) survive in (3); "nightly" keeps the midnight
// routine and the final period snaps on it.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "Eight years of support, and you still punch me into shape nightly.";

function validate(line: string): void {
  // Count code points, matching the gate's character limit.
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars}`);
  }
  if (!line.endsWith(".")) {
    throw new Error("entry must end with a period");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, LINE + "\n", "utf8");
}

main();
