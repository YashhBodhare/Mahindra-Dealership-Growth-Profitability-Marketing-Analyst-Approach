[Case study](../README.md)  /  [Document index](../INDEX.md)

# Break-even analysis and experiment design

> **Sensitivity exercise.** The ₹1 lakh example tests the break-even rule. The [proposed T02 pilot](../campaigns/paid-media.md) has a separate ₹14,000 ceiling. The current recommendation is ₹0 in additional advertising.

**Use extra dealer contribution after all additional costs to decide whether to expand.** A click, an enquiry, a confirmed booking and a delivered vehicle answer different questions. Keep each one visible.

[Case evidence](../research/diagnosis.md) · [Campaign brief](../strategy/offer.md) · All campaign numbers below are illustrative.

## How many additional deliveries cover the cost?

Use ₹50,000 as the Bolero contribution per delivery from the [simulated model economics](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/sql/results/model_economics.csv). A hypothetical ₹1,00,000 all-in test would cover its cost at **two additional deliveries**. Three would leave ₹50,000 after test costs. If contribution fell to ₹40,000, two would leave a ₹20,000 shortfall.

Change the cost, contribution and number of genuinely additional deliveries. The calculation assumes a constant contribution per extra vehicle, no displaced sales and no pull-forward. It is a planning exercise.

▶ [How many additional deliveries cover the cost?](../tools/break-even.html) · Offline demo

**Spend discipline.** The example might comprise ₹60,000 in media, ₹15,000 for creative, ₹10,000 for measurement and ₹15,000 for extra staff time. None is authorised. The quote-format experiment would use its own actual costs. Never subtract costs already reflected in dealer contribution twice.

**A common trap.** A platform might credit eight sales to a campaign. If seven of those buyers would have purchased anyway, just one is additional. Under the ₹1 lakh example the business loses ₹50,000 despite eight attributed deliveries. A valid comparison is needed to estimate the additional sale.

## A measurement plan a BA can test

| Observable action | Record and source | What counts |
|---|---|---|
| Page seen or quote started | Web analytics, page and session | Diagnostic activity. Repeated views are possible. |
| Call button tapped | Web event or Business Profile | Intent to call. Keep separate from successful contact. |
| Connected sales call | Permitted call log and CRM match | Confirm sales purpose, exclude missed and service calls. |
| Enquiry accepted | CRM opportunity and successful form response | Count a distinct opportunity once. Use `generate_lead` only on a verified success. |
| Qualified | CRM criteria and time, `qualify_lead` if configured | Contact established, relevant vehicle need and serviceable location under one agreed rule. |
| Drive requested, confirmed, attended | Scheduling system | Three distinct states. Record reschedules and missed drives. |
| Quote, booking, cancellation | Quote version and order ID | Keep original dates, amendments and any recorded reason. |
| Delivery and contribution | Handover proof and finance ledger | Count unique delivered orders. Reconcile reversals and missing values. |

**Measurement architecture.** Tag approved external campaign links, collect site events with a reviewed tag setup, retain permissioned source matches in the CRM and reconcile sales to finance. Use GA4 for behaviour, the CRM for opportunity status and finance for commercial results. The main report can be assembled with SQL and Power BI or Excel. Protect all personal information.

**Campaign example**  `utm_source=google&utm_medium=cpc&utm_campaign=thane_bolero_quote&utm_content=breakdown_a`

Keep the medium and campaign names consistent. Record landing page, campaign ID, date, outlet, model and creative. Preserve legitimate click IDs during redirects where permitted. Store first known discovery source and latest contact route separately. Use a unique non-personal event ID for deduplication. Keep contact details and customer identifiers out of URLs, analytics parameters and public files.

**Data model.** Maintain one row per campaign, outlet and day for spend, one per interaction for events, one per opportunity for enquiries, one per order for outcomes and one per eligible buyer for experiment assignment. Aggregate spend separately before comparing it with outcomes. Three calls about one quote must never triple the media cost or the number of buyers.

[Campaign parameters](https://support.google.com/analytics/answer/10917952?hl=en) · [GA4 event reference](https://developers.google.com/analytics/devguides/collection/ga4/reference/events) · [Protecting personal information](https://support.google.com/analytics/answer/6366371?hl=en) · [Google Ads lead conversion setup](https://support.google.com/google-ads/answer/11347292?hl=en)

### Acceptance checks

| Given | When | Expected result |
|---|---|---|
| A buyer clicks a number | The call goes unanswered | Log the tap and missed call. Connected calls and qualified leads stay unchanged. |
| A quote form times out | The same request is retried successfully | One accepted opportunity and one lead event. |
| A previously referred buyer calls | An adviser updates the record | Retain the referral as discovery source and phone as the contact route. |
| A time is requested | No slot or vehicle is confirmed | Show “Request received”. No appointment confirmation is issued. |
| Permission is withdrawn | A queued promotion is checked | Suppress the send and retain a minimal audit record. |
| A delivery has no matched invoice | The performance report refreshes | Flag the missing contribution. Do not replace it with zero. |
| One booked order cancels | Two platforms claim the conversion | Keep the cancellation in the CRM. Show platform credit separately from delivered orders. |

## Read the dashboard in this order

| Question | Metric | Interpretation |
|---|---|---|
| Can buyers discover the offer? | Organic clicks ÷ impressions, map actions and sampled AI citations | Diagnose discovery by surface. Keep sources separate. |
| Are ads attracting attention efficiently? | Click-through rate = clicks ÷ impressions. Cost per click = media spend ÷ clicks. | Compare within the same intent and placement. |
| Are those leads useful? | Media spend ÷ unique enquiries and media spend ÷ qualified enquiries | Report qualification rule, geography and unknown-source share. |
| Do appointments happen? | Attended drives ÷ confirmed drives due by cutoff | Avoid penalising appointments still in the future. |
| Where do buyers drop out? | Bookings ÷ enquiries, cancellations ÷ bookings and deliveries ÷ enquiries | Show counts, common clock, open orders and fully observed cohorts. |
| Was the money well spent? | Attributed vehicle revenue ÷ ad spend is ROAS. Incremental contribution less incremental cost is the net business impact. | High revenue can hide a thin dealer contribution or purchases that would have happened anyway. |

Use weighted totals from underlying counts. A zero denominator returns “not available”. Show a small-sample warning and the actual counts. Label channel, model, outlet, month, cohort maturity, missing source share and the date last reconciled.

**Operating rhythm.** Check spend pacing, invalid leads, pending replies and outages daily during a pilot. Each week, compare search terms, reach, frequency, creative response, lead quality and available slots. At the agreed maturity date, review incremental contribution, cancellations, complaints and uncertainty. Pacing compares spend to the planned spend curve for that date. Stop overspending while investigating gaps.

## Two tests for two different decisions

### Does a clearer quote help?

**Evidence required.** The [T01 review](../research/diagnosis.md) must first support recurring misunderstanding. Correct any inaccurate or noncompliant information in both arms immediately. If finance delays explain the drop-off, route to finance.

**Who enters.** A newly eligible, contactable, unbooked phone enquirer requesting a Bolero estimate, with the required permission. Freeze eligibility before exposure. Assign the same buyer only once, before providing the summary. Randomly assign equal probabilities to standard service or standard service with the extra written summary. Keep terms, response time and underlying disclosures equivalent.

**Primary outcome.** Compare mean delivered dealer contribution per assigned buyer over 30 days from assignment. Include every assigned buyer in the original group. A verified non-delivery contributes zero. Unmatched records remain unresolved. Booking rate, cancellations per booking and comprehension help explain the outcome. Restricting the main comparison to people who booked would select on behaviour the test can change.

**Calculation.** Multiply the difference between treatment and control means by the number assigned to treatment. Subtract the extra cost of delivering the intervention to that group. Include incremental setup cost once. Check uncertainty and re-run at 60 days for reversals, displaced models and buyers who simply purchased sooner.

**Feasibility.** T01 recorded only 25 phone enquiries in three months, before the eligibility checks. Ten bookings cannot establish effectiveness. Start with a comprehension and delivery-process rehearsal. Before an outcome trial, set a minimum economically useful difference, estimate baseline variation and required sample size, and predefine the stopping date. Extend time or include comparable outlets with stratified assignment if the same process can be delivered consistently. Monitor advisers mixing the two scripts.

### Does extra media create demand?

Use this test only after confirming the outlet can serve additional demand. Where eligible and adequately powered, compare a randomly withheld audience with an audience eligible for additional ads. Define the comparison population before ads run. Count outcomes even for people who never clicked. A quote-format test among existing enquirers cannot answer this question.

If only geographic comparisons are possible, inspect pre-period trends, overlap, differences in supply and local promotions. Four outlets alone provide a weak basis for a location experiment. Report directional evidence or an inconclusive result when the design cannot support a causal claim. [Google Ads conversion lift](https://support.google.com/google-ads/answer/14102450?hl=en)

## Decision record

| Decision | Evidence needed |
|---|---|
| Pause | Incorrect offer, broken tracking, contact-permission failure, unavailable stock or material customer harm. |
| Repair or change scope | An operational bottleneck, a demonstrably confusing message or unusable data. Record the owner and retest. |
| Continue within the existing cap | Safe implementation and a pre-agreed review not yet reached. Make uncertainty and open outcomes visible. |
| Expand cautiously | Credible positive net contribution at the agreed evidence threshold, acceptable complaints and cancellations, and enough capacity. Confirm the result transfers to another outlet. |

Record the question, data cutoff, eligibility, comparison size, estimated effect and uncertainty, cost, exceptions, decision owner, response and next review date. If the experiment remains hypothetical, present the design and expected calculation only.

[Marketing Analyst case study](../README.md)

---

[Back to the case](../README.md) · [Explore the evidence](../analysis/README.md)
