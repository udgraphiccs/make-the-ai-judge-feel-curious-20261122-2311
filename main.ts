// Writes one short text to /output/entry.txt: a small observed moment
// with an unanswered thread, plain words, slow rhythm.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "At dusk my grandmother set an empty chair beside the door, every evening, " +
  "for a guest who never came. When I asked why, she only smiled and poured " +
  "a second cup of tea. I still wonder who she was waiting for — and whether, " +
  "one evening, they arrived.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
