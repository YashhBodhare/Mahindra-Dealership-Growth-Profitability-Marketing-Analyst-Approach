[Case study](../README.md)  /  [Document index](../INDEX.md)

# Where the dealership loses buyers

**Investigate a loss of booked buyers at T01 before paying to attract more.** T01 generated more Bolero bookings than any other outlet. It also lost more of them. The useful question is what buyers learned between choosing a vehicle and deciding to cancel.

Independent simulation · Four fictional outlets · August–October 2026 · Observed through 30 November 2026

## The commercial context

The [group analysis](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach) shows ₹109.38 crore in net vehicle sales, ₹8.19 crore in dealer contribution and ₹3.60 crore in profit before tax. The group delivered 900 vehicles against 1,080 planned. The 180-unit gap stays fixed under both model allocations. Which model looks furthest behind depends on how the target is divided.

| Model | Delivered | Gap A | Gap B | Contribution per delivery |
|---|---:|---:|---:|---:|
| XUV 3XO | 300 | 40 | 30 | ₹65,000 |
| Scorpio N | 240 | 60 | 30 | ₹1,10,000 |
| XUV 7XO | 180 | 50 | 60 | ₹1,20,000 |
| Thar OG | 120 | 30 | 30 | ₹95,000 |
| Bolero | 60 | 0 | 30 | ₹50,000 |

Gap means target less deliveries. Plan A is illustrative. Plan B retains the earlier simulated mix. Contribution is net vehicle sales less acquisition cost, plus incentives and ancillary contribution, less variable cost, before fixed overhead. The per-vehicle amount measures earnings available to cover other costs. The buyer pays a different amount. [Model assumptions](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/results/comparison.csv) · [Financial calculation](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/sql/results/model_economics.csv)

**How to prioritise.** Bolero fell from 72 to 60 deliveries, yet met Plan A. Scorpio N has the biggest gap under A and contributed ₹69 lakh more than XUV 3XO despite 60 fewer sales. XUV 7XO has the largest gap under B, but 108 of 368 outlet-days opened without stock. Ask for the actual targets and capacity before ranking marketing opportunities. A model-level stock reading cannot confirm a particular variant or colour.

## Two ways to count a delivery

The sales ledger counts all 900 handovers in the three calendar months. The enquiry analysis follows 4,100 new enquiries for 30 days from first contact initiation, including qualifying November deliveries. These are different populations. [Reconciliation](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/sql/results/delivery_bridge.csv)

**900 − 148 earlier enquiries − 46 after the deadline + 68 timely November handovers = 774 deliveries** within the enquiry window. The earlier Business Analyst example followed a separate XUV 3XO sample. Its 16 deliveries among 60 mature enquiries stay outside this comparison.

## Where the Bolero journey changes

Of 390 new enquiries, 352 reached contact, 292 qualified, 230 received a quote and 98 booked by day 30. There were also 215 test drives. Buyers could skip that stage. Of the 98 bookings, 56 reached delivery, 21 cancelled and 21 remained open. Of those open orders, 14 subsequently reached delivery by the cutoff. [Booking outcomes](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/sql/results/booking_outcomes.csv) · [Source data](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/tree/main/scenario/data)

| Group | Booked per enquiry | Cancelled per booking | Delivered per enquiry |
|---|---:|---:|---:|
| T01 | 30 / 108 · 27.8% | 11 / 30 · 36.7% | 14 / 108 · 13.0% |
| M01, M02 and T02 | 68 / 282 · 24.1% | 10 / 68 · 14.7% | 42 / 282 · 14.9% |
| All outlets | 98 / 390 · 25.1% | 21 / 98 · 21.4% | 56 / 390 · 14.4% |

T01 had a 3.7 percentage point advantage in bookings per enquiry but a 22.0 point disadvantage in cancellations per booking. Five of its bookings were open at day 30. Across the group, the Bolero cancellation gap against the other four models fell from 10.20 points to 2.99 when T01 was excluded from both sides. [Outlet comparison](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/sql/results/outlet_cancellations.csv) · [Sensitivity check](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/sql/results/outlet_sensitivity.csv)

## A closer look at the phone records

| Source and outlet | Enquiries | Booked | Cancelled | Delivered | Open |
|---|---:|---:|---:|---:|---:|
| Phone at T01 | 25 | 10 | 6 | 4 | 0 |
| Phone elsewhere | 48 | 10 | 1 | 8 | 1 |
| Other sources at T01 | 83 | 20 | 5 | 10 | 5 |
| Other sources elsewhere | 234 | 58 | 9 | 34 | 15 |

**A useful countercheck.** Phone enquiries reached delivery at 4/25 at T01 and 8/48 elsewhere, or 16.0% and 16.7%. The dramatic 60% versus 10% cancellation comparison describes just ten bookings on each side. Switching the denominator changes the story. A policy that discouraged bookings could even improve cancellation rates while leaving deliveries unchanged.

The six [cancelled phone orders](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/sql/results/cancelled_orders.csv) at T01 fell through 3–10 days after booking. Five cancellations came before the recorded promise date. In three cases, the records show a vehicle had been allocated. Neither a blanket late-delivery explanation nor a claim that ads misled buyers follows from these events.

| Simulated record | Observable sequence | Question to resolve |
|---|---|---|
| ORD-01177 | Allocated on 17 August, cancelled on 19 August, promised for 29 August. | Was finance still pending? What did the buyer expect when booking? |
| ORD-01227 | Finance and allocation recorded on 9 October. Promised for 17 October and cancelled on 18 October. | Did the buyer receive an updated date? Was an alternative offered? |
| ORD-01172 | Promised for 9 September, delivered on 11 September. | What allowed a buyer to proceed despite a later handover? |

[Order dates](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/data/orders.csv) · [Enquiries](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/data/enquiries.csv) · [SQL definitions](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/sql/views.sql)

### Reproduce the split

Run this read-only query after creating the [case database and views](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/sql/README.md). The view starts the clock on the original enquiry date and includes the date 30 calendar days later. One row represents one enquiry.

```sql
SELECT
  CASE WHEN outlet = 'T01' THEN 'T01' ELSE 'Elsewhere' END AS location_group,
  CASE WHEN lead_source = 'Phone' THEN 'Phone' ELSE 'Other' END AS source_group,
  COUNT(*) AS enquiries,
  SUM(booked_30) AS booked,
  SUM(cancelled_30) AS cancelled,
  SUM(delivered_30) AS delivered,
  SUM(booked_30 - cancelled_30 - delivered_30) AS open_at_day_30
FROM v_leads
WHERE model = 'Bolero'
GROUP BY 1, 2
ORDER BY 2 DESC, 1 DESC;
```

Check that the four rows add to 390 and that cancelled, delivered and open sum to 98 bookings. Compare against the individual order dates before changing the window. Small subgroups selected after inspection suggest questions for fresh data.

## Research before creative work

The field labelled Phone captures how an enquiry arrived. It leaves the original discovery channel unknown. A map, a paid ad, a friend or a roadside sign could all produce a phone call. Digital also combines unknown sources. No reliable cost per acquisition or ad return can be inferred.

**Records to review.** Start with all ten T01 phone bookings, including deliveries. Compare the five other T01 cancellations and the ten phone bookings elsewhere. Use the same fields for each. Record month, buyer need, variant, quote version, price components, finance and allocation dates, promise changes, final status and the buyer’s own explanation if available. Keep blanks unknown. Use only synthetic examples in the portfolio.

**Interview guide for a permitted study**

- How did you first hear about the vehicle or showroom?

- What mattered most when you chose to enquire?

- What did you understand was included in the amount quoted?

- What did you expect would happen after booking?

- What changed between the day you booked and your final decision?

- What, if anything, would have made the decision easier?

Interview buyers who proceeded as well as those who cancelled. Ask about alternatives only after the open questions. Use the preferred language, distinguish exact statements from staff interpretations and record refusals separately. No interviews are represented as completed.

**Coding rule.** Distinguish price components, monthly affordability, vehicle fit, variant availability, timing, competing offer, contact experience and unknown. Keep evidence type and confidence beside the code. Compare two reviewers on an initial sample, reconcile disagreements and retain cases that contradict the leading theory. The 77 missing reasons among 210 lost enquiries describe a separate group from cancelled bookings.

## When marketing should act

| Explanation | Evidence that would support it | Evidence that would change the response |
|---|---|---|
| Offer confusion | Quote versions and buyer accounts reveal the same unexpected charge. | Matched buyers understood the amount and cite finance delays. Route to finance. |
| Inventory or handover | Dated allocation or promise revisions match what a buyer reports. | The requested variant was ready and timing was accepted. Check alternatives and fit. |
| Discovery gap | Relevant local demand exists, qualified visits are scarce and service capacity is available. | Qualified leads are already waiting for replies. Improve response capacity first. |
| Data capture problem | Repeated missing dates, duplicated opportunities or conflicting records. | Reconciled records still show a difference. Investigate buyer experience. |

Carry forward the model, outlet, buyer need, evidence, counterexample, proposed owner and decision metric. An explanation based only on a channel label remains unconfirmed.

[Marketing Analyst case study](../README.md)

---

[Back to the case](../README.md) · [Explore the evidence](../analysis/README.md)
