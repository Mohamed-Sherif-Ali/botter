# Getting started with Botter

This is the five-minute walkthrough for building your first bot. For what Botter is and how it's
put together, see the README.

## Before you start

You need three things installed: Claude Code with the VS Code extension, Node.js, and git. The
README lists these in more detail.

## Your first bot, step by step

1. Open the Botter folder in VS Code, with the Claude Code extension running. Everything below
   happens by chatting with Claude Code.

2. See what Botter can do: type `/skills`. You'll get a plain list of every command.

3. Build a bot: type `/make-bot` and describe what you want in plain English. A gentle first one is
   a send-only poster, for example: "a Discord bot that posts good morning in the general channel
   every day at 9am." Claude will confirm the platform, suggest the simplest shape and a name, and
   then build the bot for you in the bots/ folder.

4. Go live: Claude walks you through the one or two manual steps, like creating a webhook and
   copying its URL, or making a bot in BotFather for Telegram. When you paste the secret back, it's
   written into the bot's .env for you. You never touch code or settings by hand.

5. Start it: Claude gives you the exact command, which is `npm start` run from inside the bot's
   folder. The bot is now live while that window stays open.

6. See it work now: type `/test-bot` to fire the bot once immediately, instead of waiting for its
   scheduled time, so you can confirm it does what you expect.

## Where to go next

- `/keep-running` keeps the bot running in the background on your PC.
- `/deploy-to-cloud` puts it on your own cloud host so it runs 24/7 without your PC.
- `/package-bot` zips it up to hand to someone else.
- `/edit-bot` changes it later, and `/check-bot` figures out what's wrong if it misbehaves.

That's the whole loop: describe, build, go live, run. Run `/skills` any time for the full list.
