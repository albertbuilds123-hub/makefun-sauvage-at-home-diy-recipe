// Sauvage at Home: one DIY recipe (inspired-by formula, 816 chars, gate 1-1000).
import * as fs from "node:fs";

const LINE = "DIY Sauvage-style eau de toilette (inspired-by, not the commercial formula). In a 100 ml amber glass bottle combine: bergamot essential oil 12 drops, Sichuan pepper CO2 extract 4 drops, lavender oil 10 drops, star anise oil 3 drops, ambroxan 0.4 g pre-dissolved in 5 ml perfumer's alcohol, vanilla absolute 0.3 g. Add 70 ml perfumer's alcohol (190 proof), cap and shake 30 seconds. Macerate 4 weeks in a cool dark cupboard, shaking weekly, then chill 24 hours and filter through a coffee filter. Top up with alcohol to 100 ml total - a 15% fragrance load, an eau de toilette. Safety: patch-test the diluted blend on your inner arm and wait 24 hours; work away from flames in a ventilated room, as alcohol is flammable; label the bottle and store upright, out of reach of children; never apply undiluted oils to skin.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 1000) {
  throw new Error(`entry length ${LINE.length} outside 1-1000`);
}
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
