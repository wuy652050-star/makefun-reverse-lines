import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const inputDirectory = "/input";
const outputDirectory = "/output";

function reverseLines(contents: string): string {
  if (contents.length === 0) {
    return "";
  }

  const lines = contents.replace(/\n$/, "").split("\n");
  return `${lines.reverse().join("\n")}\n`;
}

await mkdir(outputDirectory, { recursive: true });

for (const entry of await readdir(inputDirectory, { withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith(".in")) {
    continue;
  }

  const contents = await readFile(join(inputDirectory, entry.name), "utf8");
  const outputName = `${entry.name.slice(0, -3)}.out`;

  await writeFile(join(outputDirectory, outputName), reverseLines(contents), "utf8");
}
