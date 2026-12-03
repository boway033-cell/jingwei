import { assertCorpus, learningPaths, seedEntries } from "../lib/content/index";
import { searchEntries } from "../lib/search";
import { parseEntry } from "../lib/schema";

assertCorpus();

let failed = 0;
for (const entry of seedEntries) {
  const parsed = parseEntry(entry);
  if (!parsed.entry) {
    failed += 1;
    console.error(`schema ${entry.kind}:${entry.slug}`);
    for (const issue of parsed.issues) console.error("  " + issue);
  }
}

const cases: [string, string][] = [
  ["民族志", "ethnography"],
  ["涂尔干", "durkheim"],
  ["习性", "bourdieu"],
  ["Weber", "weber"],
  ["差序格局", "fei"],
  ["常人", "ethnomethodology"],
  ["风险社会", "risk-society"],
  ["地图绘制", "social-mapping"],
  ["交叉性", "intersectionality"],
  ["杜波依斯", "dubois"],
];

for (const [query, slug] of cases) {
  const hits = searchEntries(seedEntries, query);
  const found = hits.some((hit) => hit.entry.slug === slug);
  if (!found) {
    failed += 1;
    console.error(`search ${query} -> ${hits.slice(0, 5).map((hit) => hit.entry.slug).join(", ")}`);
  } else {
    console.log(`ok ${query} -> ${hits[0].entry.slug}`);
  }
}

console.log(`entries ${seedEntries.length} paths ${learningPaths.length}`);
if (failed) process.exit(1);
