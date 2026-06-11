---
name: keep-running
description: Keep a finished bot running on this Windows PC, so it survives closing the terminal, keeps going after a crash, and starts again when the computer reboots. Use this when the user runs /keep-running, or asks to keep a bot running, run it in the background, make it always on, restart on crash, or start on boot. Sets it up with PM2 and a Windows logon task.
---

# keep-running

Set up a bot the user already made so it runs in the background on this Windows PC: it keeps going
after the terminal is closed, restarts itself if it crashes, and comes back when the PC reboots.
Read the bot-style skill first so you know the bot's layout.

Talk to the user as if they are not a programmer. Use plain language. Be honest about the one
limit: this only runs while the PC is on and awake. For a bot that must fire on a schedule even
when the PC is off, the user needs an always-on host instead, which is a separate step.

The bot the user wants to keep running:

$ARGUMENTS

Work through these in order.

1. If no bot was named above, look in the bots/ folder (older bots may sit at the project root;
   check there too), list the bots by name, and ask which one to keep running. Wait.

2. Make sure the bot is ready: its dependencies are installed and its .env has the real secret in
   it. If the secret is still missing, stop and tell the user to add it first. This skill keeps an
   existing, working bot running; it does not set one up from scratch (make-bot does that).

3. Make sure PM2 is available. PM2 is a small tool that keeps Node programs running. If it is not
   installed, install it once for the whole machine with npm install -g pm2.

4. Start the bot under PM2 from inside the bot's folder, using its existing start script, and give
   the PM2 process the bot's name so it is easy to find later (for example,
   pm2 start npm --name <bot> -- start). PM2 restarts the bot automatically if it ever crashes.
   Then save the PM2 process list with pm2 save so it can be brought back after a reboot.

5. Make it start again when the PC restarts. On Windows, PM2's own boot setup is unreliable, so use
   Windows Task Scheduler instead: create a task that runs when the user logs in and brings the
   saved bots back with pm2 resurrect. Create this task for the user rather than asking them to
   click through Task Scheduler by hand, and keep it scoped to the current user logging in.

6. Check it worked: confirm PM2 shows the bot as online. Then tell the user, in plain language, the
   few commands they will actually use: see what is running (pm2 list), watch a bot's output
   (pm2 logs <name>), restart it (pm2 restart <name>), and stop and remove it (pm2 delete <name>).

7. Finish in plain language with no emoji: confirm the bot is now running in the background and will
   come back on login, and restate the one limit, that it only runs while this PC is on and awake.
   If the bot must run even when the PC is off, point to the always-on host route as the next step.
