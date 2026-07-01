---
name: skills
description: List all of Botter's skills with a plain-language summary of what each one does. Use this when the user runs /skills, or asks what Botter can do, what commands or skills exist, what each one is for, or which command they should use.
---

# skills

Give the user a clear, plain-language menu of everything Botter can do. Read each skill in the
.agents/skills/ folder so the list is always current and never goes stale as skills are added or
changed.

Talk to the user as if they are not a programmer. Use plain language.

$ARGUMENTS

Work through these in order.

1. Read every SKILL.md in the .agents/skills/ folder. From each, take its name and turn its
   description into one short, plain sentence about what it does and when you would use it. Do not
   paste the raw description; say it the way you would explain it to a beginner.

2. Show the user a clear, grouped list that reads like a simple menu. Group the skills by what they
   are for, for example: making and changing bots, running and deploying them, and fixing or
   checking them. Within each group, one line per skill: its command (like /make-bot) and the plain
   one-sentence summary.

3. Leave bot-style out of the main menu, or mention it once at the end as the shared rulebook the
   others follow, since the user never runs it directly.

4. If the user asked which skill fits a specific task, point them to the right one in a sentence,
   and remind them they can also just describe what they want in plain English and the right skill
   will be used automatically.

This skill only reads; it never changes anything.
