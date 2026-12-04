// Entry program for the news-image-20261204 bounty.
// Copies the bundled newspaper front page to /output/entry.png.
// Deterministic: byte-for-byte copy, no network, no randomness,
// so repeated runs write identical bytes to /output/entry.png.
// The bundled image is the verified 1024x1024 front page for 4 December 2026.
import { copyFileSync, mkdirSync } from "node:fs";

const source = new URL("./entry.png", import.meta.url);
const target = "/output/entry.png";
mkdirSync("/output", { recursive: true });
copyFileSync(source, target);
