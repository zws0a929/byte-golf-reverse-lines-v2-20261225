import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");

const lines = text === "" ? [] : text.split("\n");
if (text.endsWith("\n")) lines.pop();

const reversed = lines.map((line) => [...line].reverse().join(""));

const output = lines.length === 0 ? "" : reversed.join("\n") + "\n";
writeFileSync("/output/" + name.slice(0, -3) + ".out", output, "utf8");
