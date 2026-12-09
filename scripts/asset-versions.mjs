// Writes src/data/asset-versions.json: { "/assets/..." | "/fonts/...": "<content hash>" }.
// asset() appends ?v=<hash>, so a file's URL changes only when its bytes change.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const root = "public";
const versions = {};
for (const entry of ["assets", "fonts"].flatMap((d) => readdirSync(join(root, d), { recursive: true, withFileTypes: true }))) {
  if (!entry.isFile() || entry.name === ".DS_Store") continue;
  const file = join(entry.parentPath, entry.name);
  const url = "/" + relative(root, file).split(sep).join("/");
  versions[url] = createHash("sha1").update(readFileSync(file)).digest("hex").slice(0, 10);
}
writeFileSync("src/data/asset-versions.json", JSON.stringify(versions, null, 2) + "\n");
console.log(`asset-versions: ${Object.keys(versions).length} files hashed`);
