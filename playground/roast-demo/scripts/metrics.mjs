import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() && entry.name !== "node_modules" && entry.name !== "dist" ? files(path) : entry.isFile() && /\.(ts|mjs)$/.test(entry.name) ? [path] : [];
  });
}

const sourceFiles = files("src");
const testFiles = files("tests");
const lines = (paths) => paths.reduce((total, path) => total + readFileSync(path, "utf8").split(/\r?\n/).length, 0);
const git = (args) => execFileSync("git", args, { encoding: "utf8" }).trim();

console.log(JSON.stringify({
  sourceFiles: sourceFiles.length,
  sourceLines: lines(sourceFiles),
  testFiles: testFiles.length,
  testLines: lines(testFiles),
  legacyPanelLines: readFileSync("src/ui/legacy-operations-panel.ts", "utf8").split(/\r?\n/).length,
  workingTree: git(["diff", "--stat"]),
  measuredAt: new Date().toISOString()
}, null, 2));
