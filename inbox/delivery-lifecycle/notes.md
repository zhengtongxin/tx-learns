# Delivery lifecycle (my notes)

File name (fixed, do not change; other lessons are being written in parallel): ai-fde/26-delivery-lifecycle.html. Do not touch any other lesson file. ai-fde/lessons.js already lists a planned item titled "Delivery lifecycle" (中文「交付生命周期」) in the topic "The FDE’s job": add file:'26-delivery-lifecycle.html' to that item only, on its own line, and change nothing else in lessons.js (no new item, no reordering, no other line). Kind: concept lesson (k:'c'). The tag is "<Topic> · Lesson N" where N is the count of non-project items in that topic up to and including this one (the count check verifies it). Setting, only if a short story helps: Kaya Travel Cover from ai-fde/STORY.md. Written from general, widely taught practice in our own words: no product, vendor, method or person names. Every number below was checked by arithmetic; keep the examples true.

## Goal
Know the phases an AI project at a customer goes through, and what the forward-deployed engineer does in each one.

## Key ideas
1. Five phases: discovery, research, development, implementation, maintenance. The engineer sits between the business team and the technical team in all five, not only while code is written.
2. Discovery produces three things: a list of use cases, a baseline (how the work is done today, measured) and success criteria agreed before any build.
3. Rank the use cases with one simple score: reach x impact x confidence / effort. Example: sorting claims reaches 200 claims a week, impact 2, confidence 0.8, effort 4 weeks: 200 x 2 x 0.8 / 4 = 80. Drafting reply letters reaches 50 a week, impact 3, confidence 0.5, effort 2 weeks: 50 x 3 x 0.5 / 2 = 37.5. Sorting goes first.
4. The bar for a worthwhile project keeps rising: first plain automation, then making people faster, then doing something competitors cannot.
5. Research is uncertain, so walk in with a plan B and a plan C (a simpler model, a narrower task, a human step).
6. Success criteria are agreed at the start and measured again at handover, against the same baseline. Baseline 12 minutes a claim, target 8: a result of 9 minutes is 25% faster (3 / 12) and still misses the target by 1 minute.

## What I got wrong
I started building before anyone had measured today's process, so at the end nobody could say whether it was better.

## Try it yourself
1. Score three ideas from your own work with reach x impact x confidence / effort.
2. Write one baseline number and one success criterion for the top idea.
3. Write a plan B for the riskiest part.

## Takeaways
Measure before you build. Rank ideas with one score. Agree what success means at the start. Always carry a plan B.
