---
layout: ../components/Article.astro
project: Shoot For Arts
title: What did we agree to?
description: When I book a shoot, the date, price and payment terms have to agree across my calendar, the contract and the invoice. I built Shoot For Arts to keep track of all three.
link: https://shootforarts.com/contact/book
action: See the booking flow
---

<figure>
<a href="/images/schedule.webp"><img src="/images/schedule.webp" width="1240" height="963" alt="Public portrait booking calendar with open dates, a summary and an estimated retainer." /></a>
<figcaption>Available starts reflect the package length. The summary distinguishes the retainer from the remaining balance. No appointment has been reserved at this point.</figcaption>
</figure>

## One request, two drafts

A client might agree to pay the balance when the photos are ready. That’s a condition, not a date. If I put a fixed deadline on the invoice, I’ve changed the deal.

I built an AI-assisted editor that extracts the details of a request and prepares both drafts. I can compare corrections before applying them. The backend checks the amounts and payment terms, rejects an outdated approval and saves the approved pair in one PostgreSQL transaction. I tested this workflow locally with synthetic requests. Sending and signing are separate steps.

## Keeping the signed version intact

Once someone signs, I need to reproduce exactly what they saw. I render the PDF from a snapshot of the wording, dates and signatures captured at signing. A revision gets its own history entry and leaves the signed copy alone.

I checked pagination and signature placement across 29 synthetic agreements totalling 106 pages. The local Chrome checks compared print previews with downloads where available.

<figure>
<a href="/images/booking.webp"><img src="/images/booking.webp" alt="Public Shoot For Arts booking form with session choices and an empty booking summary." width="1300" height="841" /></a>
<figcaption>A client starts with the type of shoot. The selected package sets the duration that the scheduler needs to fit.</figcaption>
</figure>

## A calendar can be out of date

A visitor might leave the booking tab open while they check with a friend. By the time they come back, someone else could have booked part of that interval. Even two different start times can overlap if one shoot runs long enough.

I moved the reservation decision into PostgreSQL. The React interface shows candidate times. When someone starts checkout, the backend checks availability again and asks the database to reserve the interval. Direct bookings and invoice checkout use the same check. In a test with two concurrent requests for the same slot, only one succeeded.

That gives me a place to resolve competing requests before taking payment. There’s a cost to holding a slot. Someone who closes the tab can block another client, so the hold has to expire. Before releasing it, the system needs to check whether a payment is still in progress.

## A notification can arrive twice

Stripe can deliver the same event more than once. If every delivery reduced the invoice balance, a single deposit could look like two payments.

I record the payment and update the invoice in one PostgreSQL transaction. If processing stops partway through, the next delivery can retry without counting a completed payment twice. I tested both checkout paths with Stripe’s sandbox and replayed the event. Each path ended with one cleared deposit, one booking and the expected outstanding balance.

## What a cheque changes

A cheque in hand should pause reminders, but it shouldn’t reduce the outstanding balance until it clears. I track pending receipts separately from cleared payments and save the accepted payment methods on each invoice. Changing my defaults leaves existing instructions intact.

## What I verified in production

I enabled database-backed photography scheduling and prepayment in production. In a controlled calendar check, creating a reservation removed the interval from public availability. Moving it and cancelling it updated the connected calendar.

I tested payment success, expiry and duplicate delivery in Stripe’s sandbox. I haven’t verified a complete paid client booking through the new flow in production. The separate meeting scheduler was still disabled at the last documented rollout.

## Where the guarantee ends

The database can settle conflicts between bookings that go through it. It can’t make a separate calendar service participate in the same transaction. An outside appointment can still arrive between an availability check and a calendar update.

That boundary changed how I test scheduling. I check what happens when two requests overlap, when a checkout stalls and when a payment notification repeats. Then I look at the calendar and the money together. A confirmation screen alone can’t tell me whether I owe somebody a refund.
