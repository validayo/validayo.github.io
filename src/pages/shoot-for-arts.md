---
layout: ../components/Article.astro
project: Shoot For Arts
title: One shoot, two documents
description: I run Shoot For Arts, a photography business. When I change a quote, I need the contract and invoice to agree without ever changing what a client already signed.
link: https://shootforarts.com/
action: Visit Shoot For Arts
---

<figure>
<a href="/images/schedule.webp"><img src="/images/schedule.webp" width="1020" height="823" alt="Document Assistant proposing a $5,500 total and two $2,750 payments, with controls to discard or apply the change." /></a>
<figcaption>A correction in my editor using a synthetic conference brief. Changing the quote from $5,000 to $5,500 also changes the retainer and balance. I can inspect the changes before applying them.</figcaption>
</figure>

## From a request to a pair of drafts

“Pay the balance when the photos are ready” is a condition. A fixed deadline on the invoice would change the deal.

I used the OpenAI API to extract the parties, services, prices and payment terms from a request into editable fields. The backend checks the proposed amounts against the quote and flags conflicting terms. I can correct a field, compare the wording or undo the edit.

A proposed edit needs my approval. The server checks that the drafts still match the version I reviewed. It saves the pair in one PostgreSQL transaction and records a receipt so retrying a save can’t create a second pair. Sending and signing are separate decisions.

<figure>
<a href="/images/document-pair.webp"><img loading="lazy" src="/images/document-pair.webp" width="1020" height="970" alt="The revised synthetic agreement with a 50% retainer due on booking and the balance due when the work is ready for delivery." /></a>
<figcaption>After I apply the correction, the invoice and agreement are still drafts. The summary shows when each payment is due.</figcaption>
</figure>

## What survives a revision

A signature belongs to a particular version. I preserve the wording, dates and signature marks at signing and render the PDF deterministically from that snapshot. A revision links back to its signed predecessor and gets its own audit entry. Downloads use the stored signed file and verify its contents.

I checked 29 synthetic agreements spanning 106 pages. Short clauses stay together when they fit, long sections can flow onto the next page, and the original signatures survive export. For a separate set of seven print and download comparisons, the file bytes matched in every pair.

A timing bug turned up in a test for simultaneous revisions. The test assumed the first request would finish first, but either could finish generating its token first. I changed the assertion to check the rule that mattered. Exactly one revision could succeed, and the signed original had to remain unchanged.

## Two clients, one time slot

A calendar can be accurate when a client opens it and stale by checkout. Two sessions can also overlap even when their start times differ.

I moved reservation decisions into PostgreSQL. Both direct bookings and invoice checkout use the same overlap check. In a test with two independent connections competing for one slot, only one reservation succeeded.

<figure>
<a href="/images/booking.webp"><img loading="lazy" src="/images/booking.webp" alt="Public booking form showing session options before a client selects a time." width="1300" height="841" /></a>
<figcaption>The package determines how much time the reservation needs. A price estimate alone doesn’t hold the slot.</figcaption>
</figure>

## What happens when Stripe retries

A webhook can arrive twice. It can also arrive again after a crash, when the server has received the event but hasn’t finished applying the payment.

I moved reconciliation into one transaction that records the payment, updates the invoice and marks the event complete. A retry can finish interrupted work without crediting the same deposit twice. A late failure notification can’t reverse an already settled attempt.

I replayed signed Stripe events in the sandbox for invoice checkout and booking checkout. Each path ended with one cleared deposit, one reservation and the expected outstanding balance.

## Editing a large gallery

I want to rearrange a whole collection without loading thousands of thumbnails at once. I kept selections across pages, limited the editor to 48 photo cards per page and removed inactive collections from the DOM. I can undo a move or preview a layout before publishing.

With 5,000 synthetic photos in a local Chrome test, the longest initial main-thread task dropped from 1,417 ms to 80 ms. That measures one source of browser freezes. Switching categories in a small gallery was slightly slower.

## What I deployed and how I checked it

I deployed and enabled the document assistant for admin use. Saving requires my approval. I tested extraction, corrections and paired saves with synthetic requests in an isolated environment. A clean database exposed missing permissions, so I added a migration and tested that the editor could reopen saved records.

Photography scheduling and prepayment are live. In a controlled production check, a reservation removed the interval from public availability. Moving and cancelling it updated the connected calendar. The payment replay results above come from the sandbox.

## Where the guarantee ends

The database can settle conflicts between bookings that go through it. It can’t make a separate calendar service participate in the same transaction. An outside appointment can still arrive between an availability check and a calendar update.

That boundary changed how I test scheduling. I check what happens when two requests overlap, when a checkout stalls and when a payment notification repeats. Then I look at the calendar and the money together. A confirmation screen alone can’t tell me whether I owe somebody a refund.
