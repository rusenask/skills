// Verifies the mix by measurement, since you cannot listen:
//   - integrated loudness and true peak (ebur128),
//   - RMS per section of the cue sheet (is each act where the arc wants it?),
//   - every gate window is digital silence,
//   - every cue time has an onset (energy jumps right after the cue).
//   node scripts/measure.ts [public/soundtrack.wav | out/film.mp4]
import { spawnSync } from "node:child_process";
import { CUE, PREROLL, SECTIONS } from "../src/cues.ts";

const input = process.argv[2] ?? "public/soundtrack.wav";
const SR = 48000;

const eb = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", input, "-af", "ebur128=peak=true", "-f", "null", "-"], { encoding: "utf8" }).stderr;
const I = eb.match(/I:\s+(-?[\d.]+) LUFS/g)?.pop();
const P = eb.match(/Peak:\s+(-?[\d.]+) dBFS/g)?.pop();
console.log(`integrated ${I?.replace(/\s+/g, " ")} · true peak ${P?.replace(/\s+/g, " ")}  (target -12 LUFS, ≤ -1 dBTP)`);

const raw = spawnSync("ffmpeg", ["-v", "error", "-i", input, "-f", "f32le", "-ac", "1", "-ar", String(SR), "-"], { maxBuffer: 1 << 30 }).stdout;
const x = new Float32Array(raw.buffer, raw.byteOffset, Math.floor(raw.byteLength / 4));
const idx = (s: number) => Math.max(0, Math.min(x.length, Math.round((s + PREROLL) * SR)));
const db = (v: number) => (v <= 1e-9 ? "-inf" : (20 * Math.log10(v)).toFixed(1));
const rms = (a: number, b: number) => {
  const i0 = idx(a), i1 = idx(b);
  let acc = 0;
  for (let i = i0; i < i1; i++) acc += x[i] * x[i];
  return Math.sqrt(acc / Math.max(1, i1 - i0));
};
const peak = (a: number, b: number) => {
  let m = 0;
  for (let i = idx(a); i < idx(b); i++) m = Math.max(m, Math.abs(x[i]));
  return m;
};

console.log("\nsection            RMS dBFS");
for (const [name, [a, b]] of Object.entries(SECTIONS)) console.log(`${name.padEnd(18)} ${db(rms(a, b)).padStart(7)}`);

// Gates: any [a, b] pair under a key containing "gate" must be digital silence.
// Post-bus sounds (a heartbeat, a breath) are allowed only if you meant them.
const gates = Object.entries(CUE).filter(([k, v]) => /gate/i.test(k) && Array.isArray(v) && v.length === 2) as [string, readonly number[]][];
for (const [k, [a, b]] of gates) {
  const p = peak(a + 0.01, b - 0.01);
  console.log(`\ngate ${k} ${a}–${b}s peak ${db(p)} dBFS ${p < 0.001 ? "✓ silent" : "✗ not silent — post-bus sounds play here; intended?"}`);
}

// Onsets: energy in the 60 ms after each cue vs the 120 ms before it.
const times: [string, number][] = [];
for (const [k, v] of Object.entries(CUE)) {
  // Exits (keys ending in "Out") and gates are not onsets.
  if (/Out$|gate/i.test(k)) continue;
  if (typeof v === "number") times.push([k, v]);
  else if (Array.isArray(v)) v.forEach((t, i) => typeof t === "number" && times.push([`${k}[${i}]`, t]));
}
console.log("\ncue                  time    jump dB");
for (const [k, t] of times.sort((a, b) => a[1] - b[1])) {
  const jump = 20 * Math.log10((rms(t, t + 0.06) + 1e-9) / (rms(t - 0.12, t) + 1e-9));
  console.log(`${k.padEnd(20)} ${t.toFixed(2).padStart(6)}  ${jump.toFixed(1).padStart(6)}${jump < 1 ? "   ← no audible hit" : ""}`);
}
