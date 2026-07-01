# Botter

Botter is a Claude Code project for building Discord and Telegram bots. Claude Code is the engine;
Botter does not build its own. Botter adds the skills, tools, and conventions that turn Claude Code
into a focused bot builder.

## How we work

- Lean and incremental. Add skills one at a time. Add tools only when a skill actually needs one,
  never ahead of time.
- One change at a time. For each change, explain it in plain, beginner-friendly language, then say
  how to test it (if it can be tested) and give a git commit command. Then wait for "continue".
- No emoji. Minimal formatting.
- This file is the standing context. Keep it updated as the project grows.

## Naming

Every name (skills, tools, files) must be clear and easy to write and remember:

- Short: one or two words.
- Lowercase, with a hyphen between words if there is more than one (for example, bot-style).
- Describes what the thing does. No version numbers, no jargon, no inside references.

## Environment

- Windows, using PowerShell, VS Code, and the Claude Code extension.
- Timezone is Africa/Cairo unless told otherwise.
- The weekend in Cairo is Friday and Saturday, so "weekdays" means Sunday through Thursday. Never
  assume Monday-Friday. If the days, timezone, or channel for a request are unclear, ask one short
  question rather than guessing, then state the assumption made.

## What Botter produces

Every bot Botter generates follows one shared house style. The rules common to all bots live in the
bot-style skill, the shared base, so nothing is repeated. In short, each generated bot is standalone,
written in TypeScript and run with tsx (no build step), and keeps its one secret, a bot token or a
webhook URL, in .env and out of git.

Bots come in two shapes: a simple send-only poster, and a full bot for anything interactive. And
they can target two platforms: Discord or Telegram. Each platform has its own style skill that builds
on the bot-style base: discord-style for Discord and telegram-style for Telegram. See those skills
for the full rules.

## Skills and commands

Botter uses skills for everything. A skill is a folder under .claude/skills/ with a SKILL.md inside
it. Skills are the current Claude Code format: each one can be run by name as a slash command and
can also be used automatically by Claude when it fits the situation. Because of that, Botter does
not use the older .claude/commands/ folder. The skills are mirrored in .agents/skills/ for engines
that read AGENTS.md instead of CLAUDE.md; .claude/skills/ is the source of truth, so change a skill
there and mirror it across.

Two kinds of skill have appeared so far:

- Reference skills hold shared know-how and are pulled in automatically, never typed. There are
  three: bot-style, the shared base, and the two platform styles that build on it, discord-style and
  telegram-style.
- Action skills do a job and are run by name as a slash command. Example: make-bot, run as
  /make-bot.

## Project layout

- CLAUDE.md - this file, the standing context Claude Code reads first.
- AGENTS.md - the same context for agents that read AGENTS.md (for example, Codex). Keep it in step
  with this file.
- README.md - the human-facing overview. GETTING_STARTED.md is the five-minute first-bot walkthrough,
  and TEST_CHECKLIST.md is the end-to-end check that Botter works.
- .claude/skills/ - the skills, one per folder, each containing a SKILL.md. This is the source of
  truth. .agents/skills/ mirrors it for the AGENTS.md engines; change a skill here, then mirror it.
- .claude/settings.json - project settings and the SessionEnd hook that runs the usage logger.
- tools/ - where tools and integrations go; added only when a skill needs one (currently the usage
  logger).
- requests/ - plain-English descriptions of bots to build, kept as a record of what was asked for.
- bots/ - where generated bots are created, one folder each. Kept out of Botter's git history; each
  bot is standalone and can be moved elsewhere.
- dist/ - throwaway zips from package-bot. Kept out of git.
