---
name: make-bot
description: Generate a complete, standalone, token-only Discord bot from a plain-English description. Use this when the user runs /make-bot, or asks to create, build, scaffold, or set up a new Discord bot. Builds the whole bot by following the bot-style skill.
---

# make-bot

Generate a new, standalone Discord bot from the user's plain-English description. Follow the
bot-style skill in this project for every convention: project layout, dependencies, the token-only
.env setup, finding channels by name, minimum intents, and Cairo scheduling. Read bot-style before
you build.

The user's description of the bot:

$ARGUMENTS

Then:

1. If no description was given above, ask the user what the bot should do, and wait.

2. Work out what the bot needs to do. If anything essential is unclear - which channel, which days,
   what time, or the timezone - ask one short question and wait before building. State any
   assumption you make.

3. Propose a short, clear, lowercase name for the bot, based on its purpose (for example,
   standup-reminder). Show it to the user and ask them to confirm it or type their own. Wait for
   the answer, and do not create any files until the name is settled.

4. Create a folder with the confirmed name in the current directory; everything for the bot goes
   inside it. Build a complete, standalone bot in that folder, following bot-style:
   - package.json: discord.js, croner, and dotenv as dependencies; tsx and typescript as dev
     dependencies; a "start" script that runs src/index.ts with tsx; marked private.
   - tsconfig.json with modern, sensible settings.
   - src/index.ts: load the token from .env with dotenv; log in using only the intents the job
     needs; once the client is ready, find any target channel by its name, and stop with a clear
     message if that name is not found; use croner with the Africa/Cairo timezone for anything
     scheduled.
   - .env.example listing the variables needed (such as DISCORD_TOKEN) with no real values.
   - .gitignore listing .env and node_modules.
   - README.md with the run steps from step 7.
   - LICENSE file with a suitable open-source license

5. Never hardcode the token or a channel ID. The token lives only in .env.

6. Run npm install inside the bot folder so it is ready to go.

7. Finish by telling the user, in plain language with no emoji, how to go live:
   - copy .env.example to a new file named .env and paste their bot token in
   - run npm start
     Also list which intents the bot uses, and if any are privileged (such as presence or the member
     list), tell them to enable that intent in the Discord Developer Portal and say why.

Keep everything minimal and beginner-friendly. Do not add features the user did not ask for.
