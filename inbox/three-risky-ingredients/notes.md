# Three risky ingredients (my notes)

File name (fixed, do not change; other lessons are being written in parallel): ai-fde/30-three-risky-ingredients.html. Do not touch any other lesson file. ai-fde/lessons.js already lists a planned item titled "Three risky ingredients" (中文「三个危险要素」) in the topic "Improving and securing": add file:'30-three-risky-ingredients.html' to that item only, on its own line, and change nothing else in lessons.js (no new item, no reordering, no other line). Kind: concept lesson (k:'c'). The tag is "<Topic> · Lesson N" where N is the count of non-project items in that topic up to and including this one (the count check verifies it). Setting, only if a short story helps: Kaya Travel Cover from ai-fde/STORY.md. Written from general, widely taught practice in our own words: no product, vendor, method or person names. Every number below was checked by arithmetic; keep the examples true.

Link back to the existing lessons "Hidden instructions and guardrails" and "Gateway, keys and policy" by title; do not repeat them.

## Goal
Spot the combination that makes an agent dangerous, and remove one part of it.

## Key ideas
1. An agent has three places where it can be attacked: where it runs (keep it in a sandbox), the interfaces it may call (keep their scope narrow), and the text it reads (hidden instructions).
2. The dangerous combination is three things at once: access to private data, exposure to content nobody vetted (an email, a web page, an uploaded file), and a way to send something out. With all three, a hidden instruction can make the agent read a secret and send it away. Take any one away and that attack fails.
3. One wide interface can stand in for two of the three. An interface that moves money both touches private data and acts on the outside world.
4. Guardrails, each catching part: a second model that checks input or output, coded checks for personal data and keys, a way for users to flag a bad answer, and tests on a fixed set of known cases.
5. Keyword checks are beaten by rewording. A model check does better, but count its false alarms: 1,000 messages a day at a 2% false-alarm rate is 20 good messages blocked every day.
6. Layers: a model check, a policy at the gateway, limits in the application. None is perfect alone. If each layer misses 10% of attacks and they fail independently, three layers miss 0.1 x 0.1 x 0.1 = 0.1% (the lesson should say independence is an assumption).
7. Who is calling (authentication) and what they may do (authorisation) are two separate questions.

## What I got wrong
I gave a mail-reading agent a "send email" tool for convenience. It had customer data too, so all three ingredients were there.

## Try it yourself
1. For an agent you know, tick which of the three ingredients it has.
2. If it has all three, say which one you would remove and what the agent loses.
3. Work out the daily false alarms for 500 messages at 4% (20).

## Takeaways
Private data, unvetted content and a way out: never all three. Narrow every interface. Layer the checks and count their false alarms.
