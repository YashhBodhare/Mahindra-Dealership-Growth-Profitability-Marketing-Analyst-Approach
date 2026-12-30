[Case study](../README.md)  /  [Document index](../INDEX.md)

# Thane booking histories and interview guide

**At Thane outlet T01, six of seven cancelled orders from September enquiries lacked a recorded allocation.** At the same early point, two days after booking, all five eventual deliveries also lacked a recorded allocation. The field can prompt an update. It cannot identify a buyer who will cancel.

[Return to the customer journey](../research/journey.md) · [Earlier September review](order-review.md)

- **Scope.** Simulated Bolero enquiries opened August–October 2026. The first enquiry starts the 30-day performance window. Booking starts a separate clock for studying the timing of updates.

- **Evidence.** Dates come from the [enquiry records](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/data/enquiries.csv) and [orders](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/data/orders.csv). The promised date is the stored date. The case has no version history of buyer communications and no cancellation reasons.

- **Decision.** Keep sales follow-up, post-booking service and research separate. Verify the current status and the buyer’s preferences before any contact in a live setting.

## What the T01 team could know

The September group contains 12 bookings across all routes. The original phone review covers ten bookings across all three months. Three orders occur in both groups, leaving **19 distinct bookings**. These overlapping reviews should never be added together as separate losses.

### September enquiries

Dates are in 2026. A dash means no date recorded. The last column counts calendar days from booking to the stated event.

| Order | Priority | Booked | Allocated | Promised | Outcome |
|---|---|---|---|---|---|
| ORD-01204 | Features | 4 Sep | 5 Sep | 19 Sep | Cancelled · 4 days |
| ORD-01233 | Availability | 9 Sep | — | 16 Sep | Cancelled · 6 days |
| ORD-01159 | Availability | 10 Sep | 16 Sep | 21 Sep | Delivered · 6 days |
| ORD-01205 | Space | 16 Sep | — | 5 Oct | Cancelled · 6 days |
| ORD-01221 | Running cost | 17 Sep | 23 Sep | 26 Sep | Delivered · 10 days |
| ORD-01182 | Features | 22 Sep | — | 8 Oct | Cancelled · 6 days |
| ORD-01179 | Features | 23 Sep | 30 Sep | 7 Oct | Delivered · 9 days |
| ORD-01258 | Features | 25 Sep | 9 Oct | 18 Oct | Delivered · 18 days |
| ORD-01249 | Availability | 28 Sep | — | 10 Oct | Cancelled · 3 days |
| ORD-01164 | Space | 30 Sep | 6 Oct | 14 Oct | Delivered · 10 days |
| ORD-01259 | Space | 1 Oct | — | 13 Oct | Cancelled · 9 days |
| ORD-01215 | Monthly payment | 30 Sep | — | 7 Oct | Cancelled · 6 days |

All seven cancellations preceded the stored promise. The elapsed days in ascending order were 3, 4, 6, 6, 6, 6 and 9. The middle value was six days. ORD-01204 was the only order allocated by the end of day two. Its buyer cancelled on day four.

A later allocation requires an order to stay active long enough. Looking only at final status gives completed orders more opportunity to receive an allocation. In this simulation the [generator](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/generate.py#L141-L154) also creates allocation dates differently by outcome. Never read a causal stock effect from the comparison.

**Two contrasting cases.** ORD-01233 received loan clearance on 10 September and cancelled on 15 September. ORD-01159 cleared finance, received its allocation and reached handover on 16 September. Both listed availability. Check what each was told before the sixth day after booking. A missing allocation date does not reveal what the buyer heard.

### Phone enquiries outside September

| Order | First enquiry | Priority | Booked | Outcome |
|---|---|---|---|---|
| ORD-01177 | 12 Aug | Space | 16 Aug | Cancelled 19 Aug |
| ORD-01201 | 22 Aug | Features | 24 Aug | Delivered 13 Sep |
| ORD-01191 | 23 Aug | Running cost | 27 Aug | Cancelled 5 Sep |
| ORD-01172 | 30 Aug | Availability | 2 Sep | Delivered 11 Sep |
| ORD-01227 | 4 Oct | Availability | 8 Oct | Cancelled 18 Oct |
| ORD-01158 | 24 Oct | Availability | 27 Oct | Delivered 20 Nov |
| ORD-01253 | 25 Oct | Space | 29 Oct | Delivered 18 Nov |

Add the three September phone bookings ORD-01204, ORD-01233 and ORD-01182 to these seven. The resulting ten phone bookings include six cancellations and four deliveries. The combined set of 19 orders has ten cancellations and nine deliveries. It deliberately overrepresents cases under investigation. Use the complete T01 population to calculate the outlet rate.

## The eight T01 phone quotes without a booking

| Enquiry | First priority | Quote | Loss date | Recorded outcome |
|---|---|---|---|---|
| ENQ-04036 | Running cost | 15 Aug | 19 Aug | No reason recorded |
| ENQ-03966 | Running cost | 11 Sep | 15 Sep | Timing |
| ENQ-04189 | Space | 10 Sep | 13 Sep | Alternative offer |
| ENQ-04031 | Availability | 14 Sep | — | Still open |
| ENQ-04122 | Space | 23 Sep | 25 Sep | Timing |
| ENQ-04244 | Availability | 24 Sep | 2 Oct | Vehicle availability |
| ENQ-04172 | Running cost | 1 Oct | 18 Oct | Monthly payment |
| ENQ-04084 | Running cost | 4 Oct | 16 Oct | Vehicle availability |

ENQ-04172 first raised running cost. The recorded closure reason was monthly payment. A practical interview prompt is “What mattered most when you first enquired, and what mattered by the time you decided?” Ask about changed priorities before proposing a solution. ENQ-04031 stayed open. A blank loss date gives no permission to contact the buyer.

## When is an order actually late?

Across all four outlets, 21 bookings were pending 30 days after the original enquiry. Compare the stored promise with each record’s individual deadline first. Then look forward only for this follow-up check through 30 November 2026.

| Promise at day 30 | Orders | Delivered by cutoff | On time or early | Late | Still waiting |
|---|---:|---:|---:|---:|---:|
| Already past | 7 | 0 | 0 | 0 | 7 |
| Still ahead | 14 | 14 | 8 | 6 | 0 |

Eight of the 14 later handovers met their promised dates. Six did not. These later deliveries stay outside the original 56 day-30 deliveries. Separating these clocks protects the performance comparison and identifies who needs escalation.

## A proposed buyer interview

Use these as case exercises. Real research would require permissioned equivalents of cancelled and delivered orders, quoted buyers who left and those still weighing their options. Include phone and digital enquiries, plus people who skipped the drive. Avoid using the same person twice. Offer the buyer their preferred language.

- **Discovery.** Where did you first encounter this vehicle or offer?

- **Decision.** What were you trying to settle when you approached the showroom?

- **Comparison.** What helped you decide whether to visit or request a quote?

- **Understanding.** What did the estimate cover in your own words?

- **Booking.** What did you think was confirmed at that point?

- **Turning point.** What happened next that affected your decision, if anything?

- **Counterexample.** What, if anything, would have left your decision unchanged?

Start with recall. Ask to see the dated message only afterwards and only with permission. Compare what was said, what was understood and what actually happened. Keep disagreement visible.

| Example research entry | How to record it |
|---|---|
| Evidence | ORD-01233, loan cleared 10 Sep, cancelled 15 Sep, handover promised 16 Sep. |
| Missing information | What was communicated about reservation, who communicated it and when. |
| Neutral probe | What did the last update lead you to expect? |
| Disconfirming evidence | Buyer understood the status and withdrew for an unrelated reason. |
| Decision rule | Test wording if independent accounts and dated messages support misunderstanding. Route missed promises to operations. Keep unresolved causes unknown. |

For a future customer relationship management (CRM) record, capture the original priority, current question, quoted variant, quote version, promised date history, next update, assigned adviser and permission by channel. Store the customer’s explanation separately from the analyst’s interpretation. Keep unbooked loss and booked cancellation codes distinct. Remove identifiers before portfolio use.

## Reproduce the case selection

These SQLite 3.55.0 queries ran on 28 December 2026 using the [same checked data and view definitions](quote-outcomes.md). The dates and outcomes shown above are selected fields from the returned records. Date differences use calendar days. A delivery on its promised date counts as on time.

### September or phone orders · 19 distinct rows

```sql
SELECT l.order_id,l.lead_source,l.preference,l.opened_on,
 e.quote_on,l.booked_on,o.finance_cleared_on,o.allocated_on,
 o.promised_on,l.cancelled_on,l.delivered_on
FROM v_leads l JOIN orders o ON o.order_id=l.order_id
 JOIN enquiries e ON e.enquiry_id=l.enquiry_id
WHERE l.model='Bolero' AND l.outlet='T01' AND l.booked_30=1
 AND (l.opened_on LIKE '2026-09%' OR l.lead_source='Phone')
ORDER BY l.opened_on,l.order_id;
```

### Pending orders by promise · two rows

```sql
SELECT CASE WHEN o.promised_on > l.enquiry_deadline THEN 'Future'
 WHEN o.promised_on <= l.enquiry_deadline THEN 'Due'
 ELSE 'Unknown' END AS promise,
 COUNT(*) AS n,COUNT(l.delivered_on) AS handed_over,
 SUM(CASE WHEN l.delivered_on<=o.promised_on THEN 1 ELSE 0 END) AS on_time,
 SUM(CASE WHEN l.delivered_on>o.promised_on THEN 1 ELSE 0 END) AS late,
 SUM(CASE WHEN l.status_at_cutoff='Booked' THEN 1 ELSE 0 END) AS waiting
FROM v_leads l JOIN orders o ON l.order_id=o.order_id
WHERE l.model='Bolero' AND l.booked_30=1
 AND l.cancelled_30=0 AND l.delivered_30=0 GROUP BY 1;
```

### Unbooked phone quotes · eight rows

```sql
SELECT l.enquiry_id,l.preference,l.opened_on,e.quote_on,l.lost_on,
 l.loss_reason,l.status_at_cutoff
FROM v_leads l JOIN enquiries e ON l.enquiry_id=e.enquiry_id
WHERE l.outlet='T01' AND l.model='Bolero'
 AND l.lead_source='Phone' AND l.quoted_30=1 AND l.booked_30=0
ORDER BY l.opened_on;
```

---

[Back to the case](../README.md) · [Explore the evidence](../analysis/README.md)
