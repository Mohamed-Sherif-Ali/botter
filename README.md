# Botter

Botter turns Claude Code into a focused builder for Discord and Telegram bots. You describe the bot
you want in plain English, and Botter's skills build it, set it up, run it, and package it to hand
off. There is no bot code to write yourself and no framework to learn.

It is aimed at people who are not seasoned developers. You talk to Claude Code, and Botter supplies
the know-how and a consistent house style, so every bot comes out standalone, safe, and easy to run.

## What you need

- **Claude Code** with the VS Code extension. This is the engine Botter runs on.
- **Node.js** 18 or newer, to install dependencies and run the bots Botter creates.
- **Git**, for saving your work.
- **An account on the platform you target.** For Discord you create a bot or webhook in Discord; for
  Telegram you create a bot by chatting with BotFather. Botter walks you through either.

Botter is set up for Windows (PowerShell and VS Code) and assumes the Africa/Cairo timezone, where
the weekend is Friday and Saturday, so "weekdays" means Sunday through Thursday. Tell it if your
setup differs.

## Install

Botter itself has nothing to compile; it is a folder of skills and conventions that Claude Code
reads. To set it up:

1. Get the project onto your machine (or download the ZIP from GitHub and open the folder):

   ```
   git clone https://github.com/Mohamed-Sherif-Ali/botter.git
   cd botter
   ```

2. Open the folder in VS Code with the Claude Code extension running.

3. In Claude Code, type `/skills`. If you get the menu of commands, you are ready.

Node.js is used per bot, not by Botter itself: each bot Botter generates gets its own dependencies
installed with `npm` when it is built.

## How to use

Everything happens by chatting with Claude Code. Each skill can be used two ways: type its name as a
slash command, like `/make-bot`, or just describe what you want and Botter picks the right skill. So
"I want a bot that posts a daily standup reminder" and `/make-bot` reach the same place.

A first bot, start to finish:

1. **Build it.** Type `/make-bot` and describe what you want, for example: "a Discord bot that posts
   good morning in the general channel every day at 9am." Botter confirms the platform, suggests the
   simplest shape and a name, and builds the bot under `bots/`.

2. **Go live.** Botter walks you through the one or two manual steps, like creating a webhook and
   copying its URL, or making a bot in BotFather. When you paste the secret back, it is written into
   the bot's `.env` for you. You never edit code or config by hand.

3. **Start it.** Botter gives you the exact command, `npm start`, run from inside the bot's folder.
   The bot is live while that window stays open.

4. **See it work now.** Type `/test-bot` to fire the bot once immediately, instead of waiting for its
   scheduled time, so you can confirm it does what you expect.

From there, other skills cover editing, checking, keeping it running, and handing it off. Type
`/skills` any time for the full, current list.

## Commands

Botter is built entirely from skills. The main ones:

**Make and change bots**

- `/make-bot` — build a new bot from a plain description.
- `/edit-bot` — change a bot you already made.
- `/remove-bot` — delete a bot and its leftover credential safely.

**Run and check**

- `/test-bot` — fire a bot once now to see it work.
- `/check-bot` — figure out why a bot is not working and how to fix it.
- `/list-bots` — show every bot you have and which are running.
- `/security-check` — audit a bot for leaked secrets and other risks before it goes live.
- `/rotate-secret` — replace a bot's token or webhook URL safely.

**Keep running and hand off**

- `/keep-running` — keep a bot running in the background on your Windows PC.
- `/deploy-to-cloud` — put a bot on your own managed cloud host so it runs 24/7.
- `/deploy-to-host` — write a deploy guide for running a bot on an always-on server.
- `/package-bot` — zip a bot to hand to someone else, leaving your secret out.

`/skills` lists every skill with a plain summary and is always current. `bot-style`, `discord-style`,
and `telegram-style` are the shared house rules the others follow; you never run them directly.

## What it produces

Every bot Botter makes is standalone: its own folder under `bots/`, written in TypeScript and run
with tsx so there is no build step, with its one secret (a bot token or a webhook URL) kept in a
`.env` file that stays out of git.

Bots come in two shapes:

- A **poster**, for send-only jobs like a scheduled message or announcement.
- A **full bot**, for anything interactive or that needs to read what is happening.

They target one of two platforms, Discord or Telegram. The shared conventions live in `bot-style`,
and each platform's specifics live in `discord-style` or `telegram-style`. Generated bots are kept
out of Botter's own git history so they stay separate and easy to move.

## Working with other agents

Botter's context lives in `CLAUDE.md` for Claude Code and in `AGENTS.md` for agents that follow the
AGENTS convention (for example, Codex). Both point at the same skills in `.claude/skills/`, so Botter
works the same way whichever you use.

## Project layout

- `CLAUDE.md` — the standing context Claude Code reads first.
- `AGENTS.md` — the same context for agents that read `AGENTS.md`.
- `README.md` — this file.
- `.claude/skills/` — the skills, one folder each, every one containing a `SKILL.md`.
- `tools/` — small helper tools, added only when a skill needs one.
- `bots/` — where generated bots are created. Kept out of git.

## License

Released under the MIT License. See [LICENSE](LICENSE).
