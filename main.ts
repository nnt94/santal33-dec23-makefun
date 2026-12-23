// Santal 33 at the Kitchen Table: A Beginner's Perfume Recipe
// make.fun entry "One Jam Jar, No Lab Coat: Beginner Santal 33, 100g".
//
// Live verify 15:09 VN 23/12/2026: accepting submissions, status
// open, entry fee null (detail and quota), can_submit true,
// entries_made 0, submissionCount 38, paid places 3, pot $2.00,
// deadline 17:00 VN 26/12/2026. Contract (kit RULES.txt): main.ts
// writes one UTF-8 text of 1-1000 characters to /output/entry.txt.
// The text is one beginner DIY recipe inspired by the publicly
// known Santal 33 notes (sandalwood, cardamom, iris, violet,
// ambrox, leather, papyrus, cedar): grams per ingredient for a
// 100 gram batch, simple mixing and maceration steps, a curing
// time, and a clear patch-test warning. Judge weighs the
// on-subject recipe first, then buildable proportions, then
// beginner-friendly steps and the safety warning.
//
// Field scan: 41 readable titles at build time, nearly all plain
// restatements of the bounty title ("Santal 33 at the Kitchen
// Table", "...100g beginner batch", "Creamy Sandalwood Suede",
// "Cowboy Cabin Cardamom"). So the title and angle here are the
// kitchen itself: one jam jar, a kitchen scale, no lab coat --
// tools a beginner already owns, named up front. A sibling entry
// in this batch takes the top/heart/base formula angle; this one
// deliberately does not structure by note pyramid, it structures
// by what you do at the table, in order.
//
// Proportion thinking (fragrance load 16.5g in 83.5g alcohol =
// a 16.5% eau de parfum strength, strong but normal for a woody,
// and gentler on a beginner's skin than pushing to 20%+):
// sandalwood is the headline, so a synthetic sandalwood (cheap,
// consistent, no endangered-wood guilt) leads at 5.0g, backed by
// cedarwood oil for dry wood and Iso E Super for the soft woody
// diffusion Santal 33 is known for. Ambroxan 2.0g gives the
// warm skin-like amber; it is a powder, so the steps dissolve it
// first in warm alcohol or a beginner gets grit. Cardamom oil
// 1.0g is the spicy sparkle -- more turns medicinal. Beta-ionone
// 1.8g does iris and violet in one buyable bottle (real orris
// butter costs more than the rest combined); a whisper of violet
// leaf absolute 0.15g adds the green edge. Cypriol 0.75g stands
// in for papyrus (dry, earthy, paper-like), and a ready leather
// accord 0.3g keeps the suede hint without handling raw birch
// tar. Every ingredient is a single named bottle a beginner can
// order; nothing needs diluting from a neat hazardous material
// except by the gram amounts given.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Grams for a 100 g batch. The code sums them and refuses to
// write an entry whose batch does not total exactly 100 g.
const batch: Array<[string, number]> = [
  ["Polysantol (sandalwood)", 5.0],
  ["cedarwood oil", 2.5],
  ["Iso E Super", 3.0],
  ["ambroxan", 2.0],
  ["beta-ionone (iris/violet)", 1.8],
  ["cardamom oil", 1.0],
  ["cypriol (papyrus)", 0.75],
  ["leather accord", 0.3],
  ["violet leaf absolute", 0.15],
  ["perfumer's alcohol 96%", 83.5],
];

const total = batch.reduce((sum, [, grams]) => sum + grams, 0);
if (Math.abs(total - 100) > 0.001) {
  throw new Error(`batch totals ${total} g, must be exactly 100 g`);
}

const list = batch
  .map(([name, grams]) => `${name} ${grams.toFixed(2).replace(/0$/, "")}g`)
  .join(", ");

// Revision pass (23/12/2026): the first draft ran 1258
// characters, over the 1000 gate, so the entry text was rewritten
// tighter rather than dropping content: tools folded into one
// short line, ingredient names shortened to the bottle label a
// beginner actually orders ("Polysantol (sandalwood)"), steps cut
// to the order that matters (ambroxan dissolved first, bright
// notes last), and the maceration note kept because "it smells
// harsh at first" is the exact moment beginners throw a good
// batch away. The patch-test warning stayed full-length: it is
// scored, and it is the part that keeps a first batch safe.
const entry = [
  "One Jam Jar, No Lab Coat: Beginner Santal 33 (100g)",
  "Tools: jam jar, 0.01g scale, pipettes, dark spray bottle.",
  `Weigh into the jar: ${list}.`,
  "Stir the ambroxan into the alcohol first; stand the jar in warm (not hot) water 10 min until clear. Add sandalwood, cedar, Iso E Super, cypriol, leather; swirl. Add beta-ionone, cardamom, violet leaf last. Lid on, shake 30 seconds.",
  "Macerate sealed in a dark cupboard 3-4 weeks, shaking daily week one. Harsh at first is normal; creamy sandalwood arrives near week three. Decant to the dark bottle, rest 2 days, wear.",
  "Patch-test warning: dab inside your elbow, wait 24 hours; if it reddens, itches or burns, wash off and do not use. Keep from eyes, broken skin, children and flames. External use only.",
].join("\n");

// Gate: UTF-8 text of 1 to 1000 characters, not only white space.
const LIMIT = 1000;
if (entry.trim().length < 1 || entry.length > LIMIT) {
  throw new Error(`entry is ${entry.length} characters, gate allows 1-${LIMIT}`);
}
for (const must of ["100g", "macerat", "Patch-test", "sandalwood", "cardamom", "ambroxan", "cedar"]) {
  if (!entry.toLowerCase().includes(must.toLowerCase())) {
    throw new Error(`entry is missing required element: ${must}`);
  }
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/${LIMIT} characters, batch ${total} g -> ${out})`);
