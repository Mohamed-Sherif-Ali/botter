---
name: bot-style
description: The house style for Discord bots, and the home of the shared rules every Botter bot follows. Use this skill whenever building, scaffolding, generating, or changing a Discord automation: a Discord bot, a Discord webhook poster, or a scheduled Discord message or announcement. Covers the shared rules (standalone layout, TypeScript with tsx, the secret-only .env, Cairo scheduling, saving data), the two Discord shapes and when to use each, finding channels by name, minimum intents, and how to guide Discord setup. For Telegram bots, telegram-style applies and builds on these shared rules.
---

# bot-style

The house style for Discord bots, and the place the shared rules live. The shared rules below apply
to every Botter bot, Discord or Telegram; the rest of this skill (the two shapes, finding channels
by name, intents, and Discord setup) is specific to Discord. Telegram bots follow telegram-style,
which builds on these same shared rules. A Discord result can take one of two shapes, a webhook
poster or a full bot, and this skill also says when each one fits and how to get the user set up
with as little manual work as possible.

## Shared rules (every bot, Discord or Telegram)

- Standalone and runnable on its own: its own folder, its own dependencies, its own .env. Someone
  should be able to copy the folder, add one secret, and run it.
- Node.js with TypeScript, run with tsx. No build step.
- dotenv loads the one secret from .env. croner handles anything time-based, always with an
  explicit timezone (Africa/Cairo by default) so schedules never depend on the machine's clock.
- The one secret (a bot token, or a webhook URL) lives only in .env. Never hardcode it. .env is
  git-ignored, and a .env.example with no real value shows what to fill in. .gitignore also lists
  node_modules.
- Cairo locale: the weekend is Friday and Saturday, so "weekdays" means Sunday through Thursday.
  Never assume Monday-Friday.
- Keep it minimal and beginner-friendly. Don't add features nobody asked for.

## The two shapes, and when to use each

Always choose the simplest shape that does the job.

Webhook poster - prefer this whenever the job is only to post messages into one known channel,
such as reminders, announcements, scheduled posts, or status updates.

- No discord.js, no bot account, no intents, no invite. The one secret is a webhook URL.
- Posts by sending the message to that URL with Node's built-in fetch; no library needed for it.
- Dependencies: croner and dotenv only.
- Limit: it can only post to its one channel; it cannot read messages, respond, or react.

Full bot - use when the job needs more than posting: responding to people, reading messages,
reacting, handling commands, or working across channels chosen at runtime.

- discord.js with a bot token. Request the minimum intents the job needs; if a privileged intent
  is required (presence, the member list), tell the user to enable it in the Developer Portal and
  why.
- Find any target channel by its name once connected, and stop with a clear message if the name is
  not found. Never use a pasted channel ID.
- Dependencies: discord.js, croner, dotenv.

## Suggested project layout

    my-bot/
      src/index.ts       the entry point
      package.json       dependencies and a "start" script that runs src/index.ts with tsx; private
      tsconfig.json      modern, sensible settings
      .env               the one secret (never committed)
      .env.example       shows the variable needed, with no real value
      .gitignore         lists .env and node_modules
      README.md          plain run steps

## Saving data, and being host-ready

Some bots accumulate data while they run: a tracker counting time, a counter, a leaderboard. That
data lives only in memory, so a crash, a reboot, or a move to a host would wipe it. If a bot
remembers anything across time, it must save that data to a file and load it again on startup.

- Keep the data in a simple JSON file inside the bot's folder (for example, data.json). Load it when
  the bot starts, and save it whenever it meaningfully changes and right after producing any
  scheduled report.
- Write saves safely: write to a temporary file, then replace the real one, so a crash mid-save
  cannot corrupt the data.
- This file is the bot's own data, not a secret, but it should not be committed or shared. List it
  in the bot's .gitignore, and leave it out when packaging the bot so the recipient starts fresh.
- On startup, carry on cleanly from whatever state was loaded, and account for anything already in
  progress (for example, members already sitting in a voice channel when the bot starts).

This is also what makes a bot host-ready: together with the standalone layout, the secret-only .env,
and an explicit timezone, a bot that saves and reloads its data can move to an always-on host and
survive restarts there without losing anything.

## Guiding the user through setup

Do every step that can be done for the user, and hand-hold the few that cannot, in plain,
non-technical language. Never ask for anything technical the user does not need: no channel IDs,
no permission numbers, no hand-built URLs.

- Always: once the user pastes their secret, write it into .env for them, run npm install, and give
  the exact run command.
- Webhook poster: the only manual step is creating the webhook in Discord and copying its URL. Tell
  the user exactly where to click to make one.
- Full bot: the manual steps are creating the app and copying the bot token, and clicking Authorize
  to add the bot to a server. Build the ready-to-click invite link for them so they never touch the
  OAuth2 settings by hand, and walk them through the rest step by step.
