# Sizing an open model (my notes)

File name (fixed, do not change; other lessons are being written in parallel): ai-fde/27-sizing-an-open-model.html. Do not touch any other lesson file. ai-fde/lessons.js already lists a planned item titled "Sizing an open model" (中文「估算开源模型」) in the topic "Picking the model for the job": add file:'27-sizing-an-open-model.html' to that item only, on its own line, and change nothing else in lessons.js (no new item, no reordering, no other line). Kind: concept lesson (k:'c'). The tag is "<Topic> · Lesson N" where N is the count of non-project items in that topic up to and including this one (the count check verifies it). Setting, only if a short story helps: Kaya Travel Cover from ai-fde/STORY.md. Written from general, widely taught practice in our own words: no product, vendor, method or person names. Every number below was checked by arithmetic; keep the examples true.

## Goal
Read an open-weight model's name and work out whether it fits on a machine and how fast it is likely to be.

## Key ideas
1. Open-weight means the weights can be downloaded. Open-source means the training data and code are public too. Why run one yourself: privacy, control, fine-tuning. You still pay for compute and for someone to look after it.
2. A dense model uses every parameter for every token. A mixture-of-experts model picks a few "experts" per token. A model labelled 35B with 3B active computes like a 3B model (fast) but all 35B must still fit in memory.
3. Quantisation stores each weight with fewer bits. 8-bit loses little quality, 4-bit loses more. Some models are trained to be quantised, which loses less.
4. Rule of thumb: memory in GB = billions of parameters x bits / 8, plus room for the context. 8B at 4-bit: 8 x 4 / 8 = 4 GB. 35B at 4-bit: 35 x 4 / 8 = 17.5 GB. 35B at 8-bit: 35 x 8 / 8 = 35 GB. So the 35B model at 4-bit fits a 24 GB machine with 6.5 GB left for context; at 8-bit it does not.
5. Distillation: a small model trained to copy a larger one's answers.
6. Two hardware numbers matter: memory decides what fits, memory bandwidth decides how fast it runs.
7. Sending data to a model provider deserves the same security review as any other vendor; running locally removes that review but adds the running cost.

## What I got wrong
I read "3B active" as "needs 3 GB" and the model would not load.

## Try it yourself
1. Work out the memory for a 12B model at 4-bit and at 8-bit (6 GB and 12 GB).
2. Which of the two fits an 8 GB laptop with 1.5 GB kept for context? (4-bit: 6 + 1.5 = 7.5 GB fits; 8-bit does not.)
3. Say in one sentence why a mixture-of-experts model can be fast and still large.

## Takeaways
Parameters x bits / 8 gives the GB. Active parameters set the speed, total parameters set the memory. Fewer bits save memory and cost some quality. Test on the customer's task before choosing.
