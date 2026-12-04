// Dec 4 news image entry point.
// The picture itself is the whole entry: a 1024x1024 front page
// summing up 4 December 2026. This program only carries it to
// the place the scorer reads it from, /output/entry.png.
// Nothing is drawn, fetched or changed here, so every run
// produces exactly the same bytes.
import * as fs from "node:fs";
import { fileURLToPath } from "node:url";
import * as path from "node:path";

const bundledPicture = fileURLToPath(new URL("entry.png", import.meta.url));
const outputFolder = "/output";
const outputPicture = path.join(outputFolder, "entry.png");

// Make sure the destination folder exists before copying,
// then copy the bundled picture byte for byte.
fs.mkdirSync(outputFolder, { recursive: true });
fs.copyFileSync(bundledPicture, outputPicture);

// Done: /output/entry.png now holds the front page, unchanged.
