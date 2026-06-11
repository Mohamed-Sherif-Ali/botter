---
name: list-bots
description: Show an overview of every bot the user has made. Use this when the user runs /list-bots, or asks what bots they have, which ones exist, or which are running. Lists each bot's name, its shape, what it does, and whether it is currently running.
---

# list-bots

Give the user a quick, plain overview of the bots they have made. Read the bot-style skill first so
you can tell the two shapes apart.

Talk to the user as if they are not a programmer. Use plain language.

$ARGUMENTS

Work through these in order.

1. Find the bots: look in the bots/ folder, and also at the project root for any older bots made
   before the bots/ folder existed.

2. For each bot, work out, without changing anything:
   - its name (the folder name),
   - its shape: a webhook poster (uses a webhook URL) or a full bot (uses discord.js and a token),
   - in one short line, what it does, taken from its README or code,
   - whether it is currently running. If PM2 is in use, check pm2 list; if a bot is not under PM2,
     just say it is not running in the background.

3. Show the user a simple list, one bot per line, with its name, shape, what it does, and its
   running state. Keep it short and scannable; do not dump code or settings. If the user asked to
   narrow the list (for example, only the running ones), show just those.

4. If there are no bots yet, say so plainly and mention they can make one with make-bot.

This skill only reads; it never changes, starts, stops, or removes anything.
