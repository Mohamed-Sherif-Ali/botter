# Botter

Botter is a Claude Code project that turns Claude Code into a focused builder for Discord bots. You
describe the bot you want in plain language, and Botter's skills handle building it, setting it up,
running it, and packaging it to hand off.

It's aimed at someone who isn't a seasoned developer. You don't write the bot code yourself; you
talk to Claude Code, and Botter supplies the know-how and conventions so the bots come out
consistent and easy to run.

## What you need

- Claude Code, with the VS Code extension. This is the engine Botter runs on.
- Node.js, to install dependencies and run the bots it creates.
- Git, for saving your work.
- A Discord account, and for full bots, the ability to add a bot to the server you're targeting.

Botter is set up for Windows (PowerShell and VS Code) and assumes the Africa/Cairo timezone, where
the weekend is Friday and Saturday, so "weekdays" means Sunday through Thursday. Tell it otherwise
if your setup differs.

## How to use it

Everything happens through Claude Code. Botter is built from skills, and each skill can be run two
ways: type its name as a slash command, like `/make-bot`, or just describe what you want and Claude
picks the right skill for you. So "I want a bot that posts a daily standup reminder" and `/make-bot`
reach the same place.

The two commands to remember:

- `/make-bot` creates a new bot from a plain description. It asks anything it needs, builds the bot,
  installs it, and walks you through getting it live.
- `/skills` lists every skill with a plain-language summary of what it does. It reads the skills as
  they are right now, so it's always the current, complete menu.

From there, other skills cover editing, running, checking, and handing off bots. Run `/skills` to
see them all.

## What it produces

Every bot Botter makes is standalone: its own folder, written in TypeScript and run with tsx so
there's no build step, with its one secret (a bot token or a webhook URL) kept in a `.env` file that
stays out of git.

Bots come in two shapes:

- A webhook poster, for send-only jobs like posting a scheduled message. Simple, no bot account
  needed.
- A full bot, for anything interactive or that needs to read what's happening in a server.

The bot-style skill holds the full house style both shapes follow. Generated bots are created under
`bots/`, one folder each, and kept out of Botter's own git history so they stay separate and
movable.

## Running and handing off

Once a bot works, Botter can keep it running and share it:

- `/keep-running` runs a bot persistently on your Windows PC, restarting it automatically. It only
  runs while your PC is on and awake.
- `/deploy-to-host` adds instructions to the bot for running on an always-on Linux host.
- `/package-bot` zips a bot up to hand to someone else, leaving your secret out of the zip.

## Project layout

- `CLAUDE.md` — the standing context Claude Code reads first. It describes how the project works.
- `README.md` — this file, for humans opening the project.
- `.claude/skills/` — the skills, one folder each, every one containing a `SKILL.md`.
- `tools/` — small helper tools, added only when a skill needs one.
- `bots/` — where generated bots are created. Kept out of git.

## How the project grows

Botter is built lean and one change at a time. Skills are added when there's a real need for them,
not ahead of time, and each change is explained plainly, tested if it can be, and committed before
moving on. CLAUDE.md holds the full working rules.
