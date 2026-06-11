---
name: make-bot
description: Generate a Discord automation from a plain-English description, choosing the simplest shape that fits. Use this when the user runs /make-bot, or asks to create, build, scaffold, or set up a Discord bot, a scheduled message, an announcement poster, or a "hook." Reads the task, proposes the best approach with brief pros and cons, then builds it and walks the user through setup, automating every step it can.
---

# make-bot

Generate a Discord automation from the user's plain-English description. Read the bot-style skill
first; it defines the two shapes (webhook poster and full bot), when each fits, the shared rules,
and how to guide setup. Follow it throughout.

Talk to the user as if they are not a programmer. Use plain language, explain why when it helps,
and never ask for anything technical they do not need (no channel IDs, no permission numbers, no
hand-built links). Do every step you can for them; only ask them to do the few things that must be
done by a human.

The user's description of the job:

$ARGUMENTS

The description may be given directly, or as a file (a path or an @mention). If it points to a file,
read that file and use its contents as the description.

Work through these in order.

1. If no description was given above, ask the user in one plain sentence what they want the
   automation to do, and wait.

2. Make sure you understand the job. If something essential is genuinely unclear - which channel,
   what to say, which days, what time, or the timezone - ask one short, plain question and wait.
   State any assumption you make. Remember the Cairo locale from bot-style: weekdays are Sunday
   through Thursday.

3. Decide the simplest shape that does the job, using bot-style's "when to use each". Then propose
   it before building: name the shape you recommend in plain words, give two or three short pros
   and one or two cons, and say in a line what the alternative would mean. Ask the user to confirm
   or switch, and wait. Keep this to a few lines; do not lecture. Rule of thumb: if the job is only
   posting messages into one channel, recommend the webhook poster; if it must respond, read,
   react, or work across channels, recommend the full bot.

4. Propose a short, clear, lowercase project name based on its purpose (for example,
   standup-reminder). Ask the user to confirm it or type their own, and wait.

   To save round-trips, you may present the shape proposal and the name suggestion together in one
   short message when no clarifying question is needed. Either way, do not create any files until
   both the shape and the name are confirmed.

5. Create the project at bots/<name> inside the Botter project, where <name> is the confirmed name,
   so every generated bot is grouped in one place and kept out of Botter's git history. Build the
   project inside that folder, following bot-style for the chosen shape (files, dependencies, the
   secret-only .env, minimum intents for a bot, croner with the Africa/Cairo timezone for
   scheduling). Never hardcode the secret.

6. Run npm install inside the folder so it is ready.

7. Walk the user through setup in plain language, doing everything you can for them. Follow the path
   for the chosen shape.

   Webhook poster:
   - The only manual step is creating the webhook and copying its URL. Tell the user exactly where
     to click: in Discord, open the target channel, open its settings, choose Integrations, then
     Webhooks, create a new webhook, and copy its URL.
   - When they paste the URL back, write it into .env for them.

   Full bot:
   - Tell the user to open the Discord Developer Portal and create an application, then copy two
     things and paste them back: the Application ID from the app's main page, and the bot token from
     the Bot section (where they click to reveal it). Write the token into .env for them.
   - Build the ready-to-click invite link yourself from the Application ID, with the minimum
     permissions the job needs, so they never open the OAuth2 settings. Give them the link and tell
     them to click it, choose their server, and approve.
   - In one plain sentence, tell them which abilities the bot is asking for and why.

8. Finish in plain language with no emoji: give the single command to start it (npm start, run from
   inside the folder), and remind them the secret stays in .env and is never shared or committed.

Keep everything minimal and beginner-friendly. Do not add features the user did not ask for.
