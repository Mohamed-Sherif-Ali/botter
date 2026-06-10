---
name: bot-style
description: The house style for every Discord bot the Botter project generates. Use this skill whenever building, scaffolding, generating, or changing a standalone Discord bot - including any time a command produces bot code, or the user asks to create, implement, or set up a Discord bot, a scheduled message, or a "hook." Covers project structure, dependencies, the token-only .env setup, finding channels by name, minimum intents, secrets, and Cairo scheduling.
---

# bot-style

The shared know-how for generating Discord bots in Botter. Every bot Botter produces follows these
rules, so the result is consistent, safe, and easy for a beginner to run.

## What every generated bot must be

- Standalone and runnable on its own: its own folder, its own dependencies, its own .env. Someone
  should be able to copy the folder, add a token, and run it with nothing else.
- Node.js with TypeScript, run with tsx. There is no separate build step - tsx runs the TypeScript
  directly. This keeps the setup short for a beginner.
- Built on these dependencies only, unless the job clearly needs more:
  - discord.js - the Discord client.
  - croner - timezone-aware scheduling. Use this for anything time-based.
  - dotenv - loads the token from .env.

## Suggested project layout

Keep generated bots this simple. Change filenames only if a command genuinely needs to.

    my-bot/
      src/index.ts       the bot's entry point
      package.json       dependencies, plus a "start" script that runs src/index.ts with tsx
      tsconfig.json      TypeScript settings
      .env               the bot token (never committed)
      .env.example       shows which variables .env needs, with no real values
      .gitignore         must list .env

## Going live must take one step

The only thing a user should need to do to make a bot live is paste the bot token into .env.

- Read the token from .env (via dotenv). Never put it in the code.
- Find target channels by their name at runtime, by looking them up once the bot connects. Never
  ask the user for a numeric channel ID - a channel name is what they actually know.
- If a channel cannot be found by name when the bot starts, stop with a clear message that says
  which name was missing, rather than failing silently.

## Secrets and git

- The token lives only in .env.
- .env must be git-ignored. Include a .gitignore that lists .env in every generated bot.
- Provide a .env.example showing the variable names with no real values, so the user knows exactly
  what to fill in.

## Discord intents

- Request the minimum intents the job needs and no more. Fewer intents means less to go wrong and
  fewer permissions to explain.
- Some intents are "privileged" (for example, reading presence or the full member list). If the job
  needs one, do not assume it is already on. Tell the user plainly that they must enable that
  specific intent in the Discord Developer Portal, and say why it is needed.

## Scheduling and locale

- Default timezone is Africa/Cairo unless the user says otherwise. Pass the timezone explicitly to
  croner so schedules are not tied to the machine's clock.
- The weekend in Cairo is Friday and Saturday, so "weekdays" means Sunday through Thursday. Never
  assume Monday-Friday.
- If the days, timezone, or channel for a request are unclear, ask one short question rather than
  guessing, then state the assumption made.
