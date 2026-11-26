import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// Punchline last: the tow truck takes the encore, not the band.
const ENTRY = "The Parking Meters, 'Money for Nothing,' took $4.75 from Marcus, expired mid-solo on March 3rd, and the tow truck took the encore.";

mkdirSync("/output", { recursive: true });
const target = "/output/entry.txt";
writeFileSync(target, ENTRY, "utf8");
chmodSync(target, 0o644);
