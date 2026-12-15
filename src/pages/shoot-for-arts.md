---
layout: ../components/Article.astro
project: Shoot For Arts
title: Who gets the last open hour?
description: When two people see the same opening on my photography calendar, both can be looking at accurate information. I still have only one camera operator. It’s me.
link: https://shootforarts.com/contact/book
action: See the booking flow
---

<figure>
<a href="/images/schedule.webp"><img src="/images/schedule.webp" width="1240" height="963" alt="Public portrait booking calendar with open dates, a summary and an estimated retainer." /></a>
<figcaption>Available starts reflect the package length. The summary distinguishes the retainer from the remaining balance. No appointment has been reserved at this point.</figcaption>
</figure>

I built Shoot For Arts to run my photography business. On the public site, clients can choose a service and package, see available times and review a price estimate. My admin tools connect the calendar to contracts, invoices and payment records. I also use them to organize galleries.

<figure>
<a href="/images/booking.webp"><img src="/images/booking.webp" alt="Public Shoot For Arts booking form with session choices and an empty booking summary." width="1300" height="841" /></a>
<figcaption>A client starts with the type of shoot. The selected package sets the duration that the scheduler needs to fit.</figcaption>
</figure>

## A calendar can be out of date

A visitor might leave the booking tab open while they check with a friend. By the time they come back, someone else could have booked part of that interval. Even two different start times can overlap if one shoot runs long enough.

I moved the reservation decision into PostgreSQL. The React interface shows candidate times. When someone starts checkout, the backend checks availability again and asks the database to reserve the interval. Direct bookings and invoice checkout go through the same decision.

That gives me a place to resolve competing requests before taking payment. There’s a cost to holding a slot. Someone who closes the tab can block another client, so the hold has to expire. Before releasing it, the system needs to check whether a payment is still in progress.

## A notification can arrive twice

Stripe can deliver the same event more than once. If every delivery reduced the invoice balance, a single deposit could look like two payments.

I made the payment update idempotent. The backend recognizes an event it has already processed and keeps the payment record, reservation and balance consistent. I tested both checkout paths with Stripe’s sandbox and replayed the event. Each path ended with one cleared deposit, one booking and the expected outstanding balance.

## What a cheque changes

A cheque introduces a different problem. Once I have it in hand, I don’t want to send a reminder asking for the money again. I also can’t count it as paid until it clears.

I separated the amount reserved by a pending receipt from the amount credited to the invoice. A pending cheque pauses reminders. Only a cleared receipt reduces the balance. I also save the accepted payment methods on each invoice, so editing my defaults won’t quietly change the instructions a client already received.

## What I verified in production

I enabled database-backed photography scheduling and prepayment in production. In a controlled calendar check, creating a reservation removed the interval from public availability. Moving it and cancelling it updated the connected calendar.

I tested payment success, expiry and duplicate delivery in Stripe’s sandbox. I haven’t verified a complete paid client booking through the new flow in production. The separate meeting scheduler was still disabled at the last documented rollout.

## Where the guarantee ends

The database can settle conflicts between bookings that go through it. It can’t make a separate calendar service participate in the same transaction. An outside appointment can still arrive between an availability check and a calendar update.

That boundary changed how I test scheduling. I check what happens when two requests overlap, when a checkout stalls and when a payment notification repeats. Then I look at the calendar and the money together. A confirmation screen alone can’t tell me whether I owe somebody a refund.
