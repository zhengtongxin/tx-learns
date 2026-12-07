# Running in production (my notes)

File name (fixed, do not change; other lessons are being written in parallel): ai-fde/32-running-in-production.html. Do not touch any other lesson file. ai-fde/lessons.js already lists a planned item titled "Running in production" (中文「在生产环境运行」) in the topic "Handing it over": add file:'32-running-in-production.html' to that item only, on its own line, and change nothing else in lessons.js (no new item, no reordering, no other line). Kind: concept lesson (k:'c'). The tag is "<Topic> · Lesson N" where N is the count of non-project items in that topic up to and including this one (the count check verifies it). Setting, only if a short story helps: Kaya Travel Cover from ai-fde/STORY.md. Written from general, widely taught practice in our own words: no product, vendor, method or person names. Every number below was checked by arithmetic; keep the examples true.

Link back to "An agent on a managed runtime" and "Pause for approval and resume" by title; do not repeat them.

## Goal
Know what an agent needs around it before it runs for real at a customer.

## Key ideas
1. Three places it can run: the customer's own infrastructure, a managed agent runtime, or the model provider's own platform. More managed means less to operate and less control.
2. Six things to settle before go-live: settings kept outside the code, a secrets vault for keys, who is allowed to call it, limits (rate and spend), logs, and cost tracking.
3. Long-running work: do not hold the request open. Reply at once with a job id, keep working, and let the application ask for the result. A job of 4 minutes polled every 10 seconds is 240 / 10 = 24 polls; polled every 30 seconds it is 8.
4. Durable execution: save progress outside the process after each step, so a new process can carry on from the last saved step by its id. After a crash the step that was running starts again, so an action with an outside effect must be safe to repeat (check the system of record first, or use a key that makes a repeat a no-op). Going back to a saved step does not undo what already happened outside.
5. At a customer, ask their IT team for an account with only the permissions the work needs; never work from an all-powerful account.
6. Cloud hygiene: two-step sign-in on the main account, a narrow working account, spend alerts (an alert warns, it does not stop the spending), and tearing down what you no longer use. A test server at S$0.50 an hour left on for 30 days costs 0.5 x 24 x 30 = S$360.

## What I got wrong
I left a test environment running over a holiday. The alert emailed me; it did not switch anything off.

## Try it yourself
1. Go through the six go-live items for an agent you know and mark which are done.
2. Change one slow call into "reply now, poll later" on paper: what does the first reply contain?
3. Work out the monthly cost of something you leave running.

## Takeaways
Settle settings, secrets, access, limits, logs and cost before go-live. Reply at once for long work. Save progress outside the process and make actions safe to repeat. Ask for narrow permissions and tear things down.
