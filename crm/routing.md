[Case study](../README.md)  /  [Document index](../INDEX.md)

# CRM automation, overdue orders and measurement

**One customer should receive one consistent answer.** When stock and finance both need checking, one order coordinator owns the update. When a buyer books while a quote reminder is waiting, cancel the reminder before it leaves the queue.

Yash Bodhare · Marketing operations design · Mumbai and Thane · 29 December 2026  
The records below belong to an independent dealership simulation. Response times and workflow rules are proposed for testing.

[Customer messages](messages.md) · [Campaign measurement](../measurement/experiments.md) · [Paid search tracking](../campaigns/search-operations.md)

## Seven orders that need an update

As of 30 November 2026, seven Bolero bookings had passed their promised handover dates with no delivery or cancellation recorded. Assign the oldest cases first. A missing date tells the team which record to check. The buyer’s actual reason for waiting is unknown.

| Order | Outlet | Days overdue | First internal check |
|---|---|---:|---|
| ORD-01198 | T02 | 80 | Vehicle allocation |
| ORD-01230 | M01 | 73 | Loan clearance |
| ORD-01231 | T02 | 71 | Vehicle allocation |
| ORD-01254 | M01 | 67 | Vehicle allocation. Self-funded purchase. |
| ORD-01250 | M02 | 52 | Vehicle allocation |
| ORD-01199 | M01 | 46 | Vehicle allocation and loan clearance |
| ORD-01203 | T02 | 43 | Loan clearance |

**Work ORD-01199.** M01 recorded a booking on 28 September with handover due on 15 October. The allocation and loan-clearance fields are blank. Open one case and request both checks in parallel. The outlet manager assigns a coordinator, who verifies the order and permitted contact route and agrees a next update time with the buyer. If either check remains unresolved, keep the case open and update the buyer at that time. Escalate a missed update to the manager.

Count one overdue order, two checks and one customer update obligation. A coordinator can close the exception with verified delivery, cancellation or a documented correction. A revised promise keeps the original date in the history and the order under active monitoring.

[Enquiry records](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/data/enquiries.csv) · [Order records](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/data/orders.csv) · [Field definitions](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/field_dictionary.csv)

## What the CRM needs to know

Link every new enquiry to its source and outlet. A second call about the same purchase updates that opportunity. Keep separate purchases distinct. If the identity match is uncertain, leave the records separate for review.

| Record | Minimum fields to retain |
|---|---|
| Buyer and contact preferences | Internal buyer key, chosen language, channel, purpose, permission status, source, evidence time, expiry and withdrawal. |
| Opportunity | Enquiry ID, outlet, model, variant, first source, latest route, current question, stage, assigned adviser and next agreed action. |
| Quotation | Quote ID, version, components, issue date, expiry, verified link, buyer’s requested follow-up time and reply state. |
| Booking and support | Order ID, funding type, allocation, finance check, original and revised promises, handover, cancellation, complaint status and coordinator. |
| Communication history | Event ID, purpose, channel, template or reply window, due time, decision, reason, provider receipt and response. |
| Experiment | Eligible buyer key, assignment time, group, quote version, 30-day cutoff, linked delivered contribution and extra service cost. |

The sample files lack buyer-level identity, permission, message histories and quote expiry. These are proposed additions. Limit staff access by role, keep contact details inside the restricted CRM and set a retention period for each purpose. Keep customer identifiers, finance documents and message text out of public analytics.

## How the automation should behave

**On a change** · Update the current state, cancel obsolete jobs and create at most one active task for the same buyer, opportunity, purpose and agreed contact. Store the latest quote version on the task. A revised quote invalidates the earlier draft.

**Before dispatch** · Recheck the buyer’s latest state, permission for this purpose and channel, time, open issues, quote validity, template eligibility and prior receipts. A new reply hands control to the adviser. Block automatically if a required check is missing. A contact restriction never deletes the internal service obligation.

**On retry** · Reuse the original event key. If a provider timed out, reconcile its receipt before retrying. Log the decision and reason, including blocked attempts. Keep one shared reminder limit across phone, email and WhatsApp.

**After a booking or withdrawal** · Cancel sales reminders immediately and update permitted advertising exclusions. If audience synchronisation fails, pause the affected campaign until exclusions are verified. Keep only the records needed to respect the buyer’s request.

### Acceptance examples

| Situation | Expected result |
|---|---|
| The buyer booked one minute before a reminder was due. | Cancel the draft and open the order task. |
| A phone lead shared a number but never selected WhatsApp. | Keep WhatsApp off. A telephone conversation cannot open its reply window. |
| The latest inbound WhatsApp message is 24 hours old. | Require the correct approved template and current permission. Hold if either is absent. |
| The buyer writes “Please stop” while the job is queued. | Apply suppression before dispatch. Confirm no second-channel reminder remains. |
| An earlier quote link is still queued after a revision. | Invalidate the old link. Require the correct version and a current reason to contact. |
| A message succeeds but the provider callback arrives twice. | Record one completion and no duplicate follow-up. |
| A self-funded booking has a blank loan-clearance date. | Skip the loan check. Review other outstanding conditions. |
| A cancellation and a delivery appear on one order. | Quarantine the conflicting record for reconciliation. Suppress automated messages. |
| An owner reports a missing document after handover. | Give customer care one case and pause promotional and referral requests. |

**AI-assisted triage** · With approved, de-identified text, ask a classifier for the buyer’s request, urgency, proposed route and supporting words. For “गाडी कधी मिळणार? पुन्हा ऑफर पाठवू नका”, flag a delivery question and a request to stop offers. Apply the promotional block immediately and ask a person to confirm scope. Keep the service issue active. An AI draft cannot grant permission, authorise a refund or commit to a delivery date.

## Test whether a clearer quote helps

**Why this test** · Six of ten T01 phone bookings cancelled by day 30. No recorded cancellation reason proves a quote problem. Review the quote versions and buyer accounts first. If timing or allocation explains the problem, fix it operationally. Correct errors in every quote immediately.

**Who enters** · Prospectively include new, contactable T01 Bolero phone enquirers who request a quote, remain unbooked and permit the study communication. Resolve duplicate buyers before assignment. Historical records cannot establish eligibility.

**What changes** · Randomly assign each eligible buyer once, 50/50, before the first quote. Both groups receive the same accurate estimate, necessary disclosures, prices, availability checks and agreed follow-up. The treatment adds a short first-page summary of included costs, optional items, validity and pending confirmations. Keep the landing page and advertising unchanged.

**Sample summary** · “Your estimate covers [items]. You selected [extras]. It is valid until [date]. We still need to check [item]. Your next update is due by [time].”

**Primary outcome** · Compare average delivered dealer contribution per assigned buyer through day 30 from assignment. Include all assigned buyers. A verified non-delivery within the window contributes zero. Flag missing finance or identity matches as unresolved. Wait until the last buyer has 30 days of follow-up and reconcile outstanding records before judging the result.

**Commercial decision** · Multiply the difference in group means by the treatment group size. Deduct additional staff, messaging and setup costs once. Review uncertainty, complaints, opt-outs and cancellations before expanding. With few eligible buyers, start by checking comprehension and process reliability. Set the minimum worthwhile improvement, required sample and stopping criteria before drawing a commercial conclusion.

### What the analyst reviews

| Review | Measure and denominator | Decision |
|---|---|---|
| Daily | Updates completed on time divided by promised updates due. Include missed updates. | Escalate overdue work. |
| Daily | Duplicate messages and unauthorised sends, each counted separately. | Investigate any occurrence and stop the affected sequence. |
| Weekly | Buyers booking within 30 days divided by assigned buyers. Track cancellations per booking separately. | Check whether more bookings survive through delivery. |
| Weekly | Unique opt-outs and complaints per distinct contacted buyer by purpose. | Review targeting, frequency and copy. |
| Monthly | Owners completing a first service in the agreed window divided by eligible owners whose full window has elapsed. | Review missed appointments, service access and missing records. |
| At maturity | Net additional contribution after costs, with uncertainty and unmatched records. | Expand cautiously, revise or retain an inconclusive result. |

Show counts with every rate. Use “unavailable” for a missing denominator or one equal to zero. The historical extract cannot measure message response, owner retention or campaign lift.

[Marketing Analyst portfolio](../README.md)

---

[Back to the case](../README.md) · [Explore the evidence](../analysis/README.md)
