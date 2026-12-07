# Agent design traps (my notes)

File name (fixed, do not change; other lessons are being written in parallel): ai-fde/28-agent-design-traps.html. Do not touch any other lesson file. ai-fde/lessons.js already lists a planned item titled "Agent design traps" (中文「智能体设计陷阱」) in the topic "Harness engineering": add file:'28-agent-design-traps.html' to that item only, on its own line, and change nothing else in lessons.js (no new item, no reordering, no other line). Kind: concept lesson (k:'c'). The tag is "<Topic> · Lesson N" where N is the count of non-project items in that topic up to and including this one (the count check verifies it). Setting, only if a short story helps: Kaya Travel Cover from ai-fde/STORY.md. Written from general, widely taught practice in our own words: no product, vendor, method or person names. Every number below was checked by arithmetic; keep the examples true.

## Goal
Avoid the three common mistakes when designing an agent system, and know when a second agent is worth adding.

## Key ideas
1. Trap one: "an agent for X". Starting from the wish to have an agent, not from a business problem that can be measured.
2. Trap two: human-like agents. Giving agents job titles and an org chart because a team of people would have them. Agents are software; design by context, cost and permissions.
3. Trap three: plausible-looking output. It reads well, so it is assumed right. Only a measurement against a baseline says so.
4. Start with a baseline that uses no agent at all (a rule, or one model call), then one agent. Add another only when it measurably improves the result. Example: baseline 70 of 100 right, one agent 82, two agents 83 at twice the cost: 1 more right answer per 100 for double the spend is not worth it.
5. Good reasons for a sub-agent: a fresh context for a noisy sub-task, an independent check, a cheaper model for easy work, work in parallel, or permissions kept apart.
6. Business rules belong in code, often as a tool, and so does a workflow whose steps never change.
7. Order of effort: first the data and the measurement, then the system design, and only then agent roles and protocols.
8. Words: a team is a few agents on one task; a swarm is many copies of one agent in parallel; a fleet is every agent a company runs. A protocol for agents from different teams is for crossing team boundaries; between your own agents a tool call is simpler.

## What I got wrong
I drew five agents on a whiteboard before measuring what one could do. One agent with two tools matched it.

## Try it yourself
1. Take a design with several agents and name the reason each one exists from the list in point 5. Remove any with no reason.
2. Write the no-agent baseline for a task you know.
3. Move one business rule out of a prompt and into code.

## Takeaways
Start from a measurable problem. One agent first. Add agents for a named reason and keep them only if the numbers improve. Rules go in code.
