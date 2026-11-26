import * as fs from "fs";

const line =
  "I bought a $60 umbrella rated for 100km/h winds, and it broke on Tuesday in a breeze my grandmother calls 'a bit fresh'.";

if (line.length > 140) {
  console.error("line exceeds 140 characters:", line.length);
  process.exit(1);
}

const outPath = "/output/entry.txt";
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(outPath, line + "\n", "utf8");
fs.chmodSync(outPath, 0o644);
console.log(line);
console.log("chars:", line.length);
