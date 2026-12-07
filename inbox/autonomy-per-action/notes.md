# Autonomy per action (my notes)

File name (fixed, do not change; other lessons are being written in parallel): ai-fde/29-autonomy-per-action.html. Do not touch any other lesson file. ai-fde/lessons.js already lists a planned item titled "Autonomy per action" (中文「按动作定自主权」) in the topic "Pausing and working in parallel": add file:'29-autonomy-per-action.html' to that item only, on its own line, and change nothing else in lessons.js (no new item, no reordering, no other line). Kind: concept lesson (k:'c'). The tag is "<Topic> · Lesson N" where N is the count of non-project items in that topic up to and including this one (the count check verifies it). Setting, only if a short story helps: Kaya Travel Cover from ai-fde/STORY.md. Written from general, widely taught practice in our own words: no product, vendor, method or person names. Every number below was checked by arithmetic; keep the examples true.

## Goal
Decide, action by action, what an agent may do alone, what needs a person's approval and what it must never do.

## Key ideas
1. Autonomy is not one setting for the whole agent. Sort each action into three groups: automatic, approval above a threshold, prohibited.
2. Example for a claims agent: reading a claim is automatic; paying out is automatic up to S$200 and needs approval above it; changing a customer's bank details is prohibited. With 100 claims a week of which 30 are above S$200, a person approves 30 and 70 go straight through (70%).
3. What to weigh for each action: the customer's risk appetite, what happens if it is wrong, whether the result can be checked, whether it can be undone, security, privacy and intellectual property.
4. Build the control into the product, not into a policy document: a review screen, an audit trail of who approved what, and a planned delay before an action that cannot be undone.
5. Ask a person above a risk threshold, on a low confidence score, or before anything irreversible. Design that person's step: what they see, what they can do, what is recorded. Too many requests cause decision fatigue; if 9 of 10 requests are approved without change, the threshold is probably too low.
6. When a company runs many agents, keep an inventory of them like any other software (owner, purpose, permissions), not a staff list.

## What I got wrong
I set one approval rule for everything, and the reviewers stopped reading after a day.

## Try it yourself
1. List five actions of an agent you know and sort them into the three groups.
2. Pick a threshold for one of them and estimate how many approvals a week it creates.
3. Describe the review screen in three lines.

## Takeaways
Set autonomy per action. Three groups: automatic, approve above a threshold, never. Build review and audit into the product. Keep approvals few enough to be read.
