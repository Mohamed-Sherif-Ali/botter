// tools/usage-logger.mjs
// Runs automatically on Claude Code's SessionEnd. Reads the session transcript,
// totals the token usage, works out how long the session ran, and appends one
// timestamped line to .claude/logs/usage.log. Any problem just exits quietly so
// it can never disturb Claude Code's shutdown.

import { readFileSync, mkdirSync, appendFileSync } from "node:fs";
import { join, dirname } from "node:path";

async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString("utf8");
}

const fmt = (n) => n.toLocaleString("en-US");

function formatDuration(ms) {
  if (!Number.isFinite(ms) || ms < 0) return "unknown";
  const total = Math.round(ms / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const parts = [];
  if (h) parts.push(`${h}h`);
  if (m) parts.push(`${m}m`);
  parts.push(`${s}s`);
  return parts.join(" ");
}

function localStamp(date) {
  const pad = (x) => String(x).padStart(2, "0");
  return (
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ` +
    `${pad(date.getHours())}:${pad(date.getMinutes())}`
  );
}

async function main() {
  const raw = await readStdin();
  const input = raw ? JSON.parse(raw) : {};

  const transcriptPath = input.transcript_path;
  if (!transcriptPath) return;

  const projectDir =
    process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();

  const lines = readFileSync(transcriptPath, "utf8")
    .split("\n")
    .filter((l) => l.trim() !== "");

  let inputTokens = 0;
  let outputTokens = 0;
  let firstTime = null;
  let lastTime = null;

  for (const line of lines) {
    let entry;
    try {
      entry = JSON.parse(line);
    } catch {
      continue; // skip any line that isn't clean JSON
    }

    const usage = entry?.message?.usage || entry?.usage;
    if (usage) {
      inputTokens += usage.input_tokens || 0;
      outputTokens += usage.output_tokens || 0;
    }

    const t = entry?.timestamp ? Date.parse(entry.timestamp) : NaN;
    if (Number.isFinite(t)) {
      if (firstTime === null || t < firstTime) firstTime = t;
      if (lastTime === null || t > lastTime) lastTime = t;
    }
  }

  const total = inputTokens + outputTokens;
  const duration =
    firstTime !== null && lastTime !== null
      ? formatDuration(lastTime - firstTime)
      : "unknown";
  const session = input.session_id || "unknown";

  const logLine =
    `[${localStamp(new Date())}] | ${duration} | in ${fmt(inputTokens)} | ` +
    `out ${fmt(outputTokens)} | total ${fmt(total)} | session ${session}\n`;

  const logPath = join(projectDir, ".claude", "logs", "usage.log");
  mkdirSync(dirname(logPath), { recursive: true });
  appendFileSync(logPath, logLine);
}

main().catch(() => process.exit(0));
