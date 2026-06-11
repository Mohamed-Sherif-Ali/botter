---
name: rotate-secret
description: Replace a bot's token or webhook URL safely, whether it leaked or you just want a fresh one. Use this when the user runs /rotate-secret, or says a token or webhook leaked, was exposed, or needs changing, resetting, or rotating. Regenerates it on the platform's side, updates the .env, restarts the bot, and makes sure the old secret is dead.
---

# rotate-secret

Replace a bot's one secret safely and make sure the old one can no longer be used. The bot may be a
Discord or a Telegram bot; read the matching style skill (discord-style for Discord, telegram-style for
Telegram) once you know which, so you know what kind of secret it uses.

Talk to the user as if they are not a programmer. Use plain language. Never print or repeat the
secret itself; only write it into .env when the user pastes it.

The bot whose secret to rotate, and whether it leaked:

$ARGUMENTS

Work through these in order.

1. If no bot was named above, look in the bots/ folder (older bots may sit at the project root;
   check there too), list the bots by name, and ask which one's secret to rotate. Wait.

2. Work out the platform and which kind of secret the bot uses: a Discord bot token (full bot), a
   Discord webhook URL (webhook poster), or a Telegram BotFather token (either Telegram shape). The
   steps differ.

3. If the secret leaked, the priority is to kill the exposed one quickly. Say so, and treat speed
   as more important than avoiding a few minutes of downtime.

4. Regenerate the secret on the platform's side, walking the user through it in plain language:
   - Discord full bot: open the Discord Developer Portal, open this bot's application, go to the Bot
     section, and click Reset Token. This instantly kills the old token and gives a new one, so the
     bot will be down until the new token is in place. Have them copy the new token.
   - Discord webhook poster: webhooks cannot be reset in place. If it leaked, delete the old webhook
     now (channel settings, Integrations, Webhooks) so the exposed URL dies, then create a new
     webhook and copy its URL. If it did not leak and you want zero downtime, create the new webhook
     first, then delete the old one after the switch.
   - Telegram (either shape): open BotFather, send /revoke and pick this bot (or use /mybots, select
     the bot, then API Token, then Revoke current token). This instantly kills the old token and
     gives a new one, so the bot will be down until the new token is in place. Have them copy the
     new token.

5. When the user pastes the new secret, write it into .env for them, replacing the old value. Never
   display it.

6. Restart the bot so it uses the new secret: if it runs under PM2, restart it there
   (pm2 restart <name>); otherwise stop it and start it again with npm start from the bot's folder.

7. Make sure the old secret is truly dead: for a Discord full bot or a Telegram bot, Reset Token or
   /revoke already did that; for a Discord webhook, confirm the old webhook has been deleted.

8. Finish in plain language with no emoji: confirm the bot is back up on the new secret and the old
   one no longer works, and remind the user never to paste a token or webhook URL anywhere, since
   that is what makes rotating necessary.

Keep it plain and beginner-friendly. Never include or show the secret anywhere except writing it
into .env.
