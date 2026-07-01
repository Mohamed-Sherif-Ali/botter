---
name: test-bot
description: Run a bot once, right now, so the user can see it work without waiting for its real schedule. Use this when the user runs /test-bot, or asks to test, try, or dry-run a bot, or to make it fire now instead of waiting. Confirms the bot starts cleanly and fires its action immediately, then leaves the real schedule untouched.
---

# test-bot

Let the user see a bot work right now, without waiting for its scheduled time. Read the matching
style skill (discord-style for Discord, telegram-style for Telegram) first so you know how the bot is
built.

Talk to the user as if they are not a programmer. Use plain language.

The bot the user wants to test:

$ARGUMENTS

Work through these in order.

1. If no bot was named above, look in the bots/ folder (older bots may sit at the project root;
   check there too), list the bots by name, and ask which one to test. Wait.

2. Make sure it can run: dependencies installed and the secret present in .env. If something is
   missing, say what, and stop. If the bot is plainly broken rather than just untested, check-bot
   is the better tool.

3. Run the bot and watch its startup. Confirm in plain language that it starts cleanly: it loads
   its secret, connects or gets ready to send, can reach its target channel or chat, sets up its
   schedule, and shows no errors. This alone proves the setup is sound and it will work when its
   real time comes.

4. To let the user see the actual action now (the post, the report), fire it once immediately. Do
   this without permanently changing the bot: trigger the action a single time for this test, and
   make sure the bot is left exactly as it was afterward, with its real schedule and any saved data
   untouched. Tell the user plainly that this was a one-off test fire, not a change to the schedule.

5. Stop the test run when done; it does not need to keep running. Tell the user, in plain language,
   what happened: whether the message or report appeared where it should, and that the bot's normal
   schedule is unchanged. If you used a temporary trigger, confirm you removed it.

Keep it plain and beginner-friendly. Never leave the bot modified after a test; restore it to
exactly how it was.
