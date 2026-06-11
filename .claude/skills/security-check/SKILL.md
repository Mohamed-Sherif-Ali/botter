---
name: security-check
description: Audit a bot for the security mistakes that matter most before it goes live or gets handed to someone else: leaked or committed secrets, more permissions than it needs, risky handling of user input, and weak dependency hygiene. Use this when the user runs /security-check, or asks whether a bot is safe, secure, or ready to deploy or sell. Reports findings in plain language, fixes the safe ones, and walks the user through the rest.
---

# security-check

Check a bot for the security problems that actually bite small bots, and tell the user plainly what
to fix. Read the bot-style base and the bot's platform style skill first so you know what a correct,
minimal setup looks like.

Talk to the user as if they are not a programmer. Use plain language; explain why each finding
matters, not just that it exists. Do not change behaviour while auditing; only fix the specific safe
things below, and only after saying what you are doing.

The bot the user wants checked:

$ARGUMENTS

Work through these in order, and at the end give a short plain-language summary grouped by how
urgent each finding is.

1. If no bot was named above, look in the bots/ folder, list the bots by name, and ask which one to
   check. Wait. Note its platform and shape so the permission checks below apply correctly.

2. Secrets, the most important check. A leaked secret is the worst thing that can happen to a bot.
   - Is the .env file listed in .gitignore? If not, that is how secrets get committed by accident.
   - Is .env actually tracked by git right now (check with git ls-files)? Was a secret ever
     committed in the past (scan the git history for the .env file or for token-shaped strings)? If
     either is true, treat the secret as leaked: it lives in git history even if deleted now, so it
     must be rotated, not just removed. Send the user to rotate-secret, and explain why deleting the
     file is not enough.
   - Is any real secret hardcoded in the source instead of read from .env? A token or webhook URL
     pasted into the code is the same as committing it.
   - Does .env.example contain only placeholders, no real values?
   - Does the code print or log the secret anywhere (for example, logging the token or the whole
     environment)? Secrets must never reach the logs, especially on a shared host.

3. Least privilege: the bot should ask for no more power than its job needs.
   - Discord full bot: are the requested intents the minimum for the job, with any privileged one
     actually used? Is the invite link's permission set minimal? Flag anything broad it does not use.
   - Telegram: is privacy mode left on unless the bot genuinely needs to read all group messages?
     Turning it off is a real expansion of what the bot can see, so it should be deliberate.
   - A poster (either platform) should hold only its send-only secret and nothing more.

4. Handling of incoming input (full bots only). If the bot acts on what users send, make sure it
   never feeds that text into something dangerous: running a shell command, evaluating code, reading
   or writing a file path built from the message, or building a query from it. Beginner bots usually
   do none of this; if this one does, flag it clearly, because that is how a bot gets taken over.

5. Dependency hygiene.
   - Are dependencies pinned to specific versions rather than loose wildcards, so a deploy cannot
     silently pull different code?
   - Run npm audit in the bot's folder and report anything serious in plain terms.
   - Does the bot carry only the dependencies its shape needs (for example, a poster should not
     depend on discord.js or grammY)?

6. Data file hygiene, if the bot saves data. The data file should be git-ignored and left out of any
   package, so one person's saved data never ships to someone else.

7. Fix and report. Offer to do the safe fixes yourself: add .env or a data file to .gitignore, pin a
   loose dependency, remove a line that logs a secret. For anything that needs the user or a
   judgement call, rotating a leaked secret, narrowing intents, turning privacy mode back on, walk
   them through it. End with a short summary: what is fine, what you fixed, and what still needs them,
   ordered most urgent first.

Keep it plain and beginner-friendly. When unsure whether something is a real risk, say so honestly
rather than raising false alarms or glossing over it.
