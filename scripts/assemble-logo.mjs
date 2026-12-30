import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const parts = Array.from({ length: 5 }, (_, index) => {
  const filename = `part-${String(index + 1).padStart(2, "0")}.txt`;
  return readFileSync(new URL(`./logo-source/${filename}`, import.meta.url), "utf8").trim();
});

const image = Buffer.from(parts.join(""), "base64");
const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

if (image.length < 1000 || !image.subarray(0, 8).equals(pngSignature)) {
  throw new Error("The assembled Suprabhath brand mark is not a valid PNG.");
}

const output = fileURLToPath(new URL("../public/suprabhath-mark.png", import.meta.url));
writeFileSync(output, image);
console.log(`Prepared Suprabhath brand mark (${image.length} bytes).`);
