# Botter test checklist

Run this to confirm Botter works end to end. Most of it needs only a normal PC; the VPS and cloud
sections (7 and 8) need a Linux server and a managed cloud account, so save those for when the host
owner is ready. Tick each box only when you have seen it work, not just assumed it.

Use throwaway bots for testing and remove them with /remove-bot when done. Where a step needs a real
secret, use one you can revoke afterward.

## 1. Project sanity (PC only)

- [ ] The Botter folder opens in VS Code with the Claude Code extension running.
- [ ] /skills lists every skill, grouped, with a plain summary of each.
- [ ] Node.js and git are installed (node -v and git --version both return a version).

## 2. Build flow, Discord (PC + a Discord server you control)

- [ ] /make-bot with a posting job recommends the webhook poster, suggests a name, and waits for
      your confirmation before building anything.
- [ ] Webhook poster: it builds under bots/<name>, walks you through making the webhook, writes the
      URL into .env for you, and npm start runs it with no errors.
- [ ] /make-bot with an interactive job (reads or replies) recommends the full bot.
- [ ] Full bot: it gives a ready-to-click invite link, names the intents and why, writes the token
      into .env, and on start it connects and finds the target channel by name.

## 3. Build flow, Telegram (PC + Telegram)

- [ ] Telegram poster: /make-bot builds it, walks you through BotFather to get the token, helps you
      get the chat ID, writes both into .env, and npm start runs cleanly.
- [ ] Telegram full bot: builds, and if it must read all group messages, it tells you to turn off
      privacy mode in BotFather and why.
- [ ] A built Telegram bot actually posts to or responds in the target chat.

## 4. House style and secrets (check on each bot you build)

- [ ] The bot is standalone under bots/<name>: its own package.json, tsconfig.json, src/index.ts,
      .env.example, .gitignore, README.
- [ ] It runs with tsx (no build step) via npm start.
- [ ] The only secret is in .env; .env.example has placeholders only; nothing secret is hardcoded.
- [ ] .gitignore lists .env and node_modules; git ls-files for the bot shows no .env.
- [ ] Schedules use the Africa/Cairo timezone (a 9am job fires at 9am Cairo, not machine time).

## 5. Stateful bot and persistence (PC only)

- [ ] Build a bot that keeps a tally or count. It writes its data to a JSON file in its folder.
- [ ] Stop and restart it: the data is reloaded, not reset.
- [ ] The data file is in .gitignore and is left out of a /package-bot zip.

## 6. Lifecycle skills (PC only)

- [ ] /edit-bot makes a small change (e.g. the time or message) without rewriting the rest, and the
      bot still runs.
- [ ] /edit-bot asked to give a poster a reply feature proposes switching to a full bot first,
      rather than forcing it.
- [ ] /test-bot fires the action once now, then leaves the schedule and saved data exactly as they
      were.
- [ ] /check-bot correctly diagnoses a broken bot: try a wrong-kind secret, a missing npm install,
      and a wrong channel name or chat ID, on both platforms.
- [ ] /rotate-secret replaces a secret and the bot comes back on the new one, with the old one dead:
      test a Discord token (Reset Token), a Discord webhook (delete + recreate), and a Telegram token
      (/revoke). The secret is never printed.
- [ ] /list-bots shows each bot's name, platform, shape, what it does, and whether it is running.
- [ ] /package-bot produces a zip with the code, config, README and .env.example, and without .env,
      node_modules, or any data file. A teammate can unzip, npm install, add the secret, and run it.
- [ ] /security-check flags problems on a deliberately bad bot (committed .env, hardcoded secret,
      loose dependency, secret logged) and passes a clean one.
- [ ] /remove-bot deletes only the named bot's folder after confirming, and reminds you to delete the
      Discord app or webhook, or the Telegram bot in BotFather.

## 7. Run on a VPS (needs a Linux server + SSH)

- [ ] /deploy-to-host writes a "Deploying to an always-on host" section into the bot's README.
- [ ] Following that guide on the VPS: files copied over, Node installed, npm install run, .env
      created with the secret (not committed), bot started under PM2.
- [ ] pm2 save and pm2 startup are set; after a server reboot the bot comes back by itself.
- [ ] With your own PC off, the bot still posts on schedule (proves it is truly independent).
- [ ] If the bot saves data, the data file persists across a restart and a redeploy on the server.

## 8. Deploy to managed cloud (needs a cloud account, e.g. Railway)

- [ ] /deploy-to-cloud confirms the host and is honest that it is your paid account.
- [ ] It has you sign in to your own account; it never enters your payment details.
- [ ] It deploys the bot's folder without sending .env or node_modules.
- [ ] The secret is set in the host's environment-variable store, not in the deployed code.
- [ ] The host's logs show the bot start cleanly and connect.
- [ ] With your PC off, the bot runs 24/7 on the host.
- [ ] You were told the rough cost, and (for a stateful bot) warned about persistent storage.

## 9. Sign-off (the golden path)

- [ ] One real bot has gone the whole way: described in plain English, built, set up, run, tested
      with /test-bot, and left running, either via /keep-running, a VPS, or the cloud, and it posted
      on its real schedule in the real server or chat.
- [ ] No secret was ever committed to git or printed to a log anywhere in the run.
- [ ] All throwaway test bots and their Discord apps, webhooks, or Telegram bots have been cleaned up.

When every box is ticked, Botter does what it claims, end to end, on both platforms and all three
ways of running a bot.
