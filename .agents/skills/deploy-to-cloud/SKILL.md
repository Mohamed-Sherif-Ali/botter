---
name: deploy-to-cloud
description: Put a finished bot live 24/7 on a managed cloud host the user owns and pays for, with its secret kept in the host's secret store, never in the code. Use this when the user runs /deploy-to-cloud, or asks to host a bot online, run it 24/7, deploy it to the cloud, or take it off their own PC. Unlike deploy-to-host, which writes a guide for someone else's server, this deploys the user's own bot to a managed platform for them.
---

# deploy-to-cloud

Get a bot the user already made running around the clock on a managed cloud host that the user owns,
so it no longer depends on their PC being on. The host is theirs and they pay for it; Botter runs no
servers. Read the bot-style base and the bot's platform style skill first so you know its layout and
its secret.

Talk to the user as if they are not a programmer. Use plain language. Be honest that the host is the
user's own paid account, and that running a bot there costs money (usually a small monthly or
usage-based amount); say so before they commit. Never enter the user's payment details or passwords;
have the user sign in to their own account themselves.

The bot the user wants to put online:

$ARGUMENTS

Work through these in order.

1. If no bot was named above, look in the bots/ folder, list the bots by name, and ask which one to
   deploy. Wait. Make sure it runs locally first: its dependencies install and it starts cleanly. If
   it does not, stop and point the user to check-bot. Only deploy a working bot.

2. Pick the host. Default to Railway: it has the simplest path for a beginner, a command-line tool
   that deploys the local folder directly, a built-in place to store secrets, and no need for a web
   server or Docker. If the user wants a free always-on option, note Fly.io (free small VMs, but it
   needs a Dockerfile and is more technical). If they want a fixed low monthly cost, note Render as a
   background worker (its free tier sleeps, so a bot needs the paid tier). Confirm the host first.

3. Make sure the bot runs as a long-running worker, not a web server: it just runs its start script
   and stays connected, with no open port. Confirm the start script is correct for the host.

4. Get the host's command-line tool ready and have the user sign in to their own account with it
   (for Railway, install the Railway CLI and run its login, which opens the browser for them to
   approve). The account and any payment details are the user's; do not enter them.

5. Create the project on the host from inside the bot's folder and deploy the code to it (for
   Railway, link a new project and run its deploy command, which uploads the current folder). Do not
   send the .env file or node_modules; the host installs dependencies itself, and the secret is set
   in the next step.

6. Set the secret safely. The secret never goes into the deployed code or any committed file. Put it
   in the host's own environment-variable store instead (for Railway, set it as a variable on the
   service). Set every value the bot reads from .env: the token, and for Telegram the chat ID. The
   host injects these at runtime, exactly as .env does locally.

7. Confirm it is live. Read the host's logs and check the bot starts cleanly and connects, the same
   healthy startup test-bot looks for. Tell the user the bot now runs 24/7 on the host, independently
   of their PC.

8. Finish in plain language with no emoji: confirm the bot is live, say where to see its logs and
   restart it on the host, restate that the secret lives only in the host's secret store, and give a
   realistic note on cost so there are no billing surprises. If the bot saves data to a file, warn
   that a plain redeploy can wipe that file, and that keeping data across deploys needs the host's
   persistent storage; flag this rather than guessing the setup.

Keep it minimal and beginner-friendly. Never enter the user's payment details, and never put the
secret anywhere but the host's secret store.
