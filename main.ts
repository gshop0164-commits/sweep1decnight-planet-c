// One-Star Review of Planet Earth — variant C: seasons changed with no
// changelog, and the landlord has ignored every maintenance request.
import * as fs from "node:fs";
import * as path from "node:path";

const seasonComplaint =
  "One star. Seasons changed with no changelog, no warning, and the landlord has ignored my maintenance requests for 4.5 billion years.";
const limit = 159;

const problems: string[] = [];
if (seasonComplaint.trim().length === 0) problems.push("entry is blank");
if (seasonComplaint.split("\n").length !== 1) {
  problems.push("entry spans multiple lines");
}
if (seasonComplaint.length > limit) {
  problems.push(`entry is ${seasonComplaint.length} chars, limit is ${limit}`);
}
if (problems.length > 0) {
  throw new Error("entry failed gates: " + problems.join("; "));
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = path.join(outDir, "entry.txt");
fs.writeFileSync(outFile, seasonComplaint, "utf8");
const saved = fs.readFileSync(outFile, "utf8");
if (saved !== seasonComplaint) throw new Error("entry.txt does not match the review");
console.log(`Saved ${saved.length}-character review to ${outFile} (limit ${limit})`);
