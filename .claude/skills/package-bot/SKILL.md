---
name: package-bot
description: Package a finished bot into a clean zip for handing to someone else to run or host. Use this when the user runs /package-bot, or asks to zip, package, export, or share a bot so another person can deploy it. Produces a zip with the code and config but no secrets and no installed dependencies.
---

# package-bot

Package a bot the user already made into a single zip that another person can unzip and run. Read
the bot-style skill first so you know which files a bot has.

Talk to the user as if they are not a programmer. Use plain language.

The bot the user wants to package:

$ARGUMENTS

Work through these in order.

1. If no bot was named above, look in the bots/ folder (older bots may sit at the project root;
   check there too), list the bots by name, and ask which one to package. Wait.

2. Build a zip of that bot containing only what the recipient needs to run it: the source code,
   package.json, tsconfig.json, .env.example, the README, and .gitignore. Leave out three things:
   - the .env file, because it holds the secret token and a secret must never travel in a zip,
   - the node_modules folder, because the recipient reinstalls it,
   - any runtime files the bot created while running (logs, saved tallies, or other state), because
     the recipient should start fresh.
     A plain zip would include everything in the folder, so build the file list deliberately rather
     than zipping the whole folder as-is.

3. Put the zip in a dist/ folder inside the project (create the folder if needed), named after the
   bot, and tell the user the exact path to it.

4. Finish in plain language with no emoji:
   - confirm what the zip contains and, just as importantly, that it does not contain the token,
   - remind the user to send the token to the recipient through a safe, separate channel, never
     inside the zip,
   - in one or two lines, restate how the recipient runs it: unzip, run npm install, copy
     .env.example to .env and add the token, then npm start (and on a host, keep it running with a
     process manager),
   - mention the zip is a throwaway they can delete after sending and should not commit.

Keep it minimal and beginner-friendly. Never include a secret in the package.
