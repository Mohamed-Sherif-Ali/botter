---
name: remove-bot
description: Remove a Discord or Telegram automation the user made, cleanly and safely. Use this when the user runs /remove-bot, or asks to remove, delete, or get rid of a bot or webhook poster they made. Confirms which one, deletes its folder after the user agrees, and reminds the user to delete the leftover Discord app or webhook, or the Telegram bot in BotFather, so no live credential is left behind.
---

# remove-bot

Remove a bot the user made, and make sure nothing risky is left behind. The bot may be a Discord or
a Telegram bot; read the matching style skill (discord-style for Discord, telegram-style for Telegram)
once you know which, because you need its platform and shape to clean it up properly.

Talk to the user as if they are not a programmer. Use plain language.

The bot the user wants to remove:

$ARGUMENTS

Work through these in order.

1. If no bot was named above, look in the bots/ folder (older bots may still sit at the project
   root; check there too), list the bots by name, and ask which one to remove. Wait.

2. Once the bot is identified, read it just enough to tell its platform and shape: a Discord full
   bot (discord.js and a bot token), a Discord webhook poster (a webhook URL), or a Telegram bot (a
   BotFather token, either shape).

3. Confirm before deleting anything. Tell the user the exact folder you are about to delete and
   that this cannot be undone, and ask them to confirm. Wait for a clear yes. Never delete anything
   outside that one bot folder.

4. After they confirm, delete that bot's folder.

5. Then handle the leftover credential, because deleting the folder does not turn anything off on
   the platform's side. In plain language:
   - Discord full bot: the bot's login token stays active until the application is deleted. Walk the
     user to the Discord Developer Portal, open that bot's application, and delete it there.
   - Discord webhook poster: the webhook can still post until it is deleted. Walk the user to the
     channel's settings, then Integrations, then Webhooks, and delete the one this bot used.
   - Telegram bot: the bot and its token stay alive in Telegram until the bot is deleted. Walk the
     user to BotFather, have them send /deletebot, pick this bot from the list, and confirm by typing
     the line BotFather asks for. This permanently removes the bot and kills its token. There is no
     API for this; it has to be done by hand in BotFather.

6. Finish in plain language with no emoji: confirm the folder is gone, restate the one platform-side
   step they still need to do, and if this bot was tracked in git, mention they can commit its
   removal.

Only ever remove the single bot folder the user confirmed. Never touch skills, tools, CLAUDE.md, or
anything else in the project.
