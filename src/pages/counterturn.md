---
layout: ../components/Article.astro
project: Counterturn
title: Can I replay a decision?
description: Counterturn is a deterministic simulator for booking and inventory systems. I can replay a failure from a checkpoint, change a recovery policy and trace who gets a slot, a shipment or a refund.
link: https://github.com/validayo/counterturn
action: Source code
---

<figure>
<a href="/images/counterturn.webp"><img src="/images/timelines.webp" alt="Counterturn comparing the original booking timeline with the branch that spaces out retries." width="1758" height="511" /></a>
<figcaption>Follow the worker rows. The left branch exhausts its attempts before the outage ends. On the right, some attempts survive long enough to issue refunds. Open the image to see the full workbench.</figcaption>
</figure>

I started with a booking service that loses access to its database for 500 milliseconds. Eight workers have 48 payments to reconcile. They retry so quickly that by 360 milliseconds, they’ve used every attempt. The database is still down.

What if I could go back to the first timeout and change just the delay between retries?

## Branch at the first timeout

I built Counterturn as a local workbench. A React and TypeScript interface sends a recipe to a Python service. An isolated process runs the simulation with a virtual clock. Events at the same time have a stable order, so I can rebuild the same history up to a checkpoint.

At five milliseconds, eight attempts are already in flight. Restarting with a different policy would give me a different past. Instead, the branch keeps the work already underway, the retries already spent and the original expiry times. The new rule applies to future decisions.

I kept the retry budget fixed and switched from a one-millisecond delay to exponential backoff starting at 60 milliseconds.

| Simulated outcome   | Fixed delay |  Backoff |
| ------------------- | ----------: | -------: |
| End of run          |      360 ms | 1,024 ms |
| Payments reconciled |           0 |       48 |
| Refunds settled     |           0 |       48 |
| Bookings confirmed  |           0 |        0 |

The longer gaps left some attempts available when the database came back. But reservations lasted just 150 milliseconds. By then the only way to settle every payment was to refund it.

## Replaying less work

I wanted to try a whole set of recovery strategies from the same checkpoint. My first version started a process for every candidate. Most of the wait was startup and initialization.

Now one isolated worker verifies the history up to the checkpoint once per search. Each candidate gets its own copy of that state. A search can try up to 24 candidates and has five seconds to finish. Cancelling it stops the worker and leaves completed results visible.

In a local Chromium benchmark, the median time to display 18 booking strategies fell from **3.53 seconds to 352 milliseconds**. I measured three searches per version after a warmup. All 48 results I checked across initial branches, nested branches and inventory searches matched individual reconstruction byte for byte.

## Scaling the simulation

The inventory simulator used to sum every active reservation after each event. The first large run timed out. I started maintaining totals per item as reservations changed and kept the checks against the event journal.

In three offline runs, the simulator processed 101,924 scheduled events in a median of 1.87 seconds. Those events included cancellations and worker activity. The simulated orders produced 23,079 shipments.

## Could I trust the forecast?

Replaying a simulation tells me whether I’ve made it repeatable. To find out how well it predicted another system, I ran a separate study with PostgreSQL on its own clock.

I used separate inputs for calibration, model selection and evaluation. The selected timing model distinguished deciding who gets a slot, committing the transaction and returning control to a worker. I froze the forecasts and scoring rules before collecting the held-out results.

There were 72 booking observations. I set aside 12 deliberately missed checkpoints as controls. Another 12 had no retries and couldn’t complete, so they counted toward group scoring but had no complete timing comparison.

All 48 complete forecasts fell within my 20% tolerance for 95th-percentile latency. Median absolute relative error was 7.51% with fresh connections and 2.75% with warm ones. Yet in **23 of those 48 cases**, my forecast disagreed with PostgreSQL about who got a slot or how much money was refunded.

<figure>
<a href="/images/validation.webp"><img loading="lazy" src="/images/validation.webp" alt="Validation view of a failed priority forecast compared with the independently recorded booking result." width="1720" height="968" /></a>
<figcaption>In this archived case, I predicted six confirmations. PostgreSQL recorded seven. The two p95 times were only about 1.25 milliseconds apart.</figcaption>
</figure>

I set the decision rule before running the study. A policy recommendation required all 20 groups to pass. Eighteen passed, so I withheld the recommendation. In a separate inventory study, all 24 runs met the safety and completion checks, but only four matched the simulated final state exactly.

## Where I’d use it

I’d use a branch to isolate a failure or compare the consequences of changing a rule. I wouldn’t use it to pick a live retry policy. The inputs are synthetic, the sample is small and the clock can’t fully reproduce the way workers compete for database locks. A branch you create has no independent validation of its own.

See the [technical walkthrough](/counterturn/watch/#technical) or check the counts in the <a href="https://github.com/validayo/counterturn/blob/v0.1.0/docs/evidence.md" target="_blank" rel="noopener noreferrer">study design and scoring rules<svg class="arrow" width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><use href="#direction-arrow" transform="rotate(-45 10 10)"></use></svg><span class="sr"> (opens in a new tab)</span></a>.
