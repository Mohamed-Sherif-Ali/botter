---
name: check-bot
description: Figure out why a bot is not working and tell the user, in plain language, what to fix. Use this when the user runs /check-bot, or says a bot is broken, not posting, not responding, erroring, offline, or "not working." Reads the bot's recent output and settings, checks the common causes, and explains the fix.
---

# check-bot

Work out why a bot is not behaving and explain the fix in plain words. The bot may be a Discord or a
Telegram bot; read the matching style skill (discord-style for Discord, telegram-style for Telegram)
once you know which, so you know what a correct setup looks like.

Talk to the user as if they are not a programmer. Translate any error into plain language; never
just paste a raw stack trace at them.

The bot the user is asking about, and any symptom they described:

$ARGUMENTS

Work through these in order.

1. If no bot was named above, look in the bots/ folder (older bots may sit at the project root;
   check there too), list the bots by name, and ask which one is misbehaving. Wait.

2. Gather evidence. Look at the bot's recent output: if it runs under PM2, read its log
   (pm2 logs <name>); otherwise look at whatever error or output the user can show you. Read the
   bot's own code and settings enough to know what it expects, and note which platform and shape it
   is: Discord (discord.js with a bot token, or a Discord webhook URL) or Telegram (a BotFather
   token, using grammY for a full bot or the Telegram Bot API for a poster). Read the matching style
   skill.

3. Check the common causes, in roughly this order, and stop at the first that explains the symptom.

   Shared, both platforms:
   - Is the bot even running? A scheduled post cannot happen if the process is not up.
   - Dependencies: is node_modules there, that is, has npm install been run?
   - The secret in .env: is it present, and not still the .env.example placeholder?
   - Scheduling: is the schedule and timezone what the user expects (remember Cairo, weekdays are
     Sunday to Thursday)?

   Discord:
   - Is the secret the right kind? A very common mistake is pasting a webhook URL where a bot token
     belongs. A discord.js "invalid token" error almost always means this.
   - Full bot: has it been invited to the server, does the target channel name exist, and are the
     intents it needs turned on (including any privileged one enabled in the Developer Portal)?
   - Webhook poster: does the webhook still exist, or was it deleted on Discord's side?

   Telegram:
   - Is the token valid? A 401 or "Unauthorized" from the Telegram API means the token is wrong,
     mistyped, or was revoked in BotFather.
   - Is the target chat ID right, and is the bot actually in that chat? A "chat not found" or
     "bot was kicked" error means the bot is not a member, or the ID is wrong. For a channel, the
     bot must be an admin.
   - Full bot that should read all group messages: is privacy mode off in BotFather? With privacy
     mode on, the bot only sees messages aimed at it.

4. Tell the user in plain language what you found and the single most likely fix, with the exact
   step. If it is something safe you can do for them (run npm install, point out a mistyped channel
   name or chat ID), offer to do it. If it needs them (regenerate a token, enable an intent, turn
   off privacy mode, get the bot invited or added), walk them through that step.

5. If nothing obvious turns up, say so honestly and suggest the next thing to look at rather than
   guessing.

Keep it plain and beginner-friendly. Do not change a bot's behavior while diagnosing; fix only the
specific thing that is broken, and explain it first.
