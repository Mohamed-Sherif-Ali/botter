---
name: edit-bot
description: Change an existing Discord or Telegram automation from a plain-English description. Use this when the user runs /edit-bot, or asks to change, edit, update, tweak, fix, or add a feature to a bot or poster they already made. Finds the bot under bots/, applies the change following the matching style skill, and guides any extra setup.
---

# edit-bot

Change a bot the user already made, from a plain-English description. The bot may be a Discord or a
Telegram bot; once you know which, read the matching style skill (discord-style for Discord,
telegram-style for Telegram) and keep every convention it sets. Read it before changing anything.

Talk to the user as if they are not a programmer. Use plain language and never ask for anything
technical they do not need.

The user's requested change:

$ARGUMENTS

Work through these in order.

1. If no change was described above, ask the user in one plain sentence what they want to change,
   and wait.

2. Find which bot to change. Look in the bots/ folder (older bots may still sit at the project
   root; check there too if needed).
   - If the user named a bot, use it.
   - If there is only one bot, use it and say which one you are changing.
   - If there are several and the user did not say which, list them by name and ask which one.
     Wait until the bot is clear.

3. Read that bot's current code and settings so you understand what it does now, which platform it
   is (Discord or Telegram), and which shape it is (a poster or a full bot). Read the matching
   style skill.

4. Check the change fits the current shape, using the style skill's "when to use each". If the
   change needs abilities the current shape cannot do (for example, asking a poster to reply to
   messages), do not force it: explain this in plain words, propose switching to the other shape
   with a short pro and con, and wait for the user to confirm before rebuilding.

5. Make the smallest change that satisfies the request. Keep everything else exactly as it was; do
   not rewrite or reformat parts you were not asked to touch. Keep following the style skill.

6. If the change adds a new dependency, run npm install in the bot's folder. If it needs a new
   secret, a new channel or chat, or a new permission, walk the user through it the same way
   make-bot does for the bot's platform: write secrets into .env for them; for a Discord full bot,
   build any invite link yourself and say which intent to enable and why; for a Telegram bot, help
   get the chat ID and, if it must read all group messages, turn off privacy mode in BotFather.

7. Finish in plain language with no emoji: say what you changed in a sentence or two, and how to
   see it, which is to stop the bot if it is running (Ctrl+C) and start it again with npm start
   from inside the bot's folder.

Keep changes minimal and beginner-friendly. Do not add anything the user did not ask for.
