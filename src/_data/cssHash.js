// Short hash of the stylesheet, added to its URL as ?v=… so browsers fetch the
// new CSS as soon as it changes instead of using a cached copy (GitHub Pages caches for 10 min).
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

export default function () {
  return createHash("sha256").update(readFileSync("src/css/style.css")).digest("hex").slice(0, 8);
}
