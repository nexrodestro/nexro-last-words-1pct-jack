// Last Words at One Percent (jack): the battery's own farewell.
// The joke is a vibration mistaken for a message: the phone's final
// buzz is its goodbye wave — a true, specific dying-battery detail
// (the low-battery vibration alert) — and the punch reframes it: the
// owner thought it was a text, so the goodbye went unread.
// First-person battery voice throughout; zero collision with the
// field's charger-distance / warning-countdown / TikTok / alarm /
// flashlight / low-power-mode lanes.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I buzzed twice to say goodbye. You thought it was a text.";

const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry length ${chars} chars outside the 1-200 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
