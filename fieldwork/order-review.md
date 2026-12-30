[Case study](../README.md)  /  [Document index](../INDEX.md)

# September order review and SQL

**Seven of T01’s 11 cancellations came from September enquiries.** This case file includes every one of the 12 T01 bookings from that cohort, including the five deliveries. Starting with both outcomes helps avoid mistaking a common part of the sales process for a cause of cancellation.

[Return to the marketing strategy](../research/market.md) · [Published Data Analyst case](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach)

## How to read the comparison

- **Population.** 390 distinct simulated Bolero enquiries first opened from 1 August to 31 October 2026. Each is observed through its 30th calendar day. The records run through 30 November.

- **Groups.** T01 is one fictional Thane outlet. Peers combine T02 in Thane with M01 and M02 in Mumbai. Pool records before dividing.

- **Metric.** Cancellations by day 30 divided by bookings by day 30, both measured from the original enquiry. The bars retain unrounded fractions. Percentages below display one decimal place.

- **Limit.** The [simulation code](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/generate.py) generates contact source and preference. The sample demonstrates an analytical method. It cannot establish buyer behaviour or causation at a real dealership.

## Monthly evidence

The first month of contact sets the group. A buyer who enquired in September and cancelled in early October still belongs to September.

![Bolero cancellations by enquiry month](../assets/cancellations.svg)

| Group | Enquiries | Booked | Cancelled | Delivered | Open | Cancel rate |
|---|---:|---:|---:|---:|---:|---:|
| Aug · T01 | 32 | 9 | 3 | 5 | 1 | 33.3% |
| Aug · Peers | 100 | 20 | 5 | 10 | 5 | 25.0% |
| Sep · T01 | 38 | 12 | 7 | 5 | 0 | 58.3% |
| Sep · Peers | 90 | 26 | 1 | 18 | 7 | 3.8% |
| Oct · T01 | 38 | 9 | 1 | 4 | 4 | 11.1% |
| Oct · Peers | 92 | 22 | 4 | 14 | 4 | 18.2% |

The six rows reconcile to 390 enquiries, 98 bookings, 21 cancellations, 56 deliveries and 21 open orders. For each row, bookings equal cancellations plus deliveries plus open orders. Use the full 30-day window even if the report runs later.

### What changes if one month is removed?

| Month excluded | T01 | Peers | T01 less peers |
|---|---:|---:|---:|
| None | 11 / 30 · 36.7% | 10 / 68 · 14.7% | 21.96 pp |
| Aug | 8 / 21 · 38.1% | 5 / 48 · 10.4% | 27.68 pp |
| Sep | 4 / 18 · 22.2% | 9 / 42 · 21.4% | 0.79 pp |
| Oct | 10 / 21 · 47.6% | 6 / 46 · 13.0% | 34.58 pp |

The last column is the difference in percentage points (pp), calculated before rounding. Excluding September removes 7 cancellations and 12 bookings at T01, and 1 cancellation and 26 bookings elsewhere. The full-period difference is 11/30 − 10/68. Without September it becomes 4/18 − 9/42. Excluding either other month leaves a substantial gap. Retain the three-month result as the baseline.

September also had an unusually low peer count of one cancellation. Seven peer bookings were still open by day 30. The difference reflects both sides. No seasonal effect or lasting outlet problem has been established.

## The 12 records to investigate

The dates below are in 2026. The contact route is the recorded enquiry source. Promise is the handover date stored in the order record. There is no history of earlier promises in this extract.

| Order | Enquiry | Route | Booked | Promise | Outcome |
|---|---|---|---|---|---|
| ORD-01204 | 2 Sep | Phone | 4 Sep | 19 Sep | Cancelled 8 Sep |
| ORD-01233 | 5 Sep | Phone | 9 Sep | 16 Sep | Cancelled 15 Sep |
| ORD-01159 | 6 Sep | Digital | 10 Sep | 21 Sep | Delivered 16 Sep |
| ORD-01205 | 12 Sep | Digital | 16 Sep | 5 Oct | Cancelled 22 Sep |
| ORD-01221 | 12 Sep | Digital | 17 Sep | 26 Sep | Delivered 27 Sep |
| ORD-01182 | 18 Sep | Phone | 22 Sep | 8 Oct | Cancelled 28 Sep |
| ORD-01179 | 19 Sep | Digital | 23 Sep | 7 Oct | Delivered 2 Oct |
| ORD-01258 | 21 Sep | Event | 25 Sep | 18 Oct | Delivered 13 Oct |
| ORD-01249 | 23 Sep | Referral | 28 Sep | 10 Oct | Cancelled 1 Oct |
| ORD-01164 | 25 Sep | Referral | 30 Sep | 14 Oct | Delivered 10 Oct |
| ORD-01259 | 27 Sep | Referral | 1 Oct | 13 Oct | Cancelled 10 Oct |
| ORD-01215 | 28 Sep | Digital | 30 Sep | 7 Oct | Cancelled 6 Oct |

**Why the dates matter.** Four cancellations occurred in September and three in October. All seven preceded the recorded handover date. Two completed cases offer a useful contrast. ORD-01159 reached delivery five days early, while ORD-01221 reached delivery one day late. A handover date alone cannot establish what the customer was told.

**Why the source matters.** Three cancelled bookings came through phone, two through digital and two through referral. The phone route has only three bookings in this particular cohort. Compare calls and written quotes across channels. Earlier or later phone deliveries give additional comparisons for a review of adviser practice.

### How to conduct the review

For each order, request the original advert or reported discovery source, quote and revision history, exact variant, finance milestones, allocation record and dated customer updates. Record whether terms were verified, contradicted or unavailable. Keep staff explanations separate from the buyer’s account. Neither call transcripts nor quote versions are in the supplied dataset.

**Illustrative reviewer entry · ORD-01233**

| Field | Record |
|---|---|
| Evidence | Phone enquiry on 5 September, booking on 9 September and cancellation on 15 September. Recorded promise was 16 September. |
| Unknown | What amount the buyer expected, what the adviser confirmed and why the buyer withdrew. |
| Next evidence | The quote version, allocation update, finance record and any permitted explanation from the buyer. |
| What would alter the conclusion | A documented change to the promised date would direct attention to fulfilment. A disputed charge would trigger a price explanation review. |

**Neutral questions for a future, permissioned study**

- Where did you first hear about this option?

- What did you want to resolve when you contacted the showroom?

- What did you understand was included in your quote?

- What did you expect to happen after booking?

- What changed between booking and your final decision?

- What helped you decide to proceed or withdraw?

For a future study, invite customers from both groups under the relevant contact permissions. Record non-response. Compare accounts with dated records. Use themes such as total price, finance, vehicle fit, stock, timing, competing offer and unknown. Preserve contradictory examples. No interviews have taken place.

## Reconciliation and channel detail

| Outlet and route | Enquiries | Booked | Cancelled | Delivered | Cancelled early |
|---|---:|---:|---:|---:|---:|
| M01 · Digital | 40 | 9 | 2 | 6 | 2 |
| M01 · Event | 19 | 6 | 0 | 3 | 0 |
| M01 · Phone | 20 | 4 | 0 | 3 | 0 |
| M01 · Referral | 19 | 6 | 2 | 4 | 2 |
| M01 · Walk-in | 13 | 3 | 0 | 2 | 0 |
| M02 · Digital | 36 | 5 | 2 | 2 | 1 |
| M02 · Event | 16 | 3 | 1 | 1 | 0 |
| M02 · Phone | 19 | 3 | 0 | 3 | 0 |
| M02 · Referral | 15 | 4 | 0 | 3 | 0 |
| M02 · Walk-in | 17 | 7 | 2 | 4 | 2 |
| T01 · Digital | 40 | 9 | 3 | 5 | 3 |
| T01 · Event | 13 | 2 | 0 | 1 | 0 |
| T01 · Phone | 25 | 10 | 6 | 4 | 5 |
| T01 · Referral | 18 | 7 | 2 | 3 | 2 |
| T01 · Walk-in | 12 | 2 | 0 | 1 | 0 |
| T02 · Digital | 24 | 7 | 0 | 5 | 0 |
| T02 · Event | 17 | 4 | 0 | 2 | 0 |
| T02 · Phone | 9 | 3 | 1 | 2 | 1 |
| T02 · Referral | 8 | 3 | 0 | 1 | 0 |
| T02 · Walk-in | 10 | 1 | 0 | 1 | 0 |

“Cancelled early” means before the recorded promise date. The last column is a subset of cancellations.

Across the quarter, the T01 totals are 108 enquiries, 30 bookings, 11 cancellations and 14 deliveries. Peers had 282 enquiries, 68 bookings, 10 cancellations and 42 deliveries. The phone subset delivered 4 of 25 at T01 and 8 of 48 elsewhere. No campaign identifiers or ad costs are recorded.

### Business baseline

- The [model target analysis](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/results/comparison.csv) divides a fixed group plan of 1,080 vehicles in two illustrative ways. The ledger shows 900 handovers. Bolero delivered 60 against alternative targets of 60 and 90.

- The [conversion table](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/sql/results/conversion.csv) contains 390 Bolero enquiries, 352 contacts, 292 qualified buyers, 215 optional test drives, 230 quotes and 98 bookings. All booked records had a quote, so 230 − 98 = 132 quoted enquiries without a booking by day 30.

- The [sales bridge](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/sql/results/delivery_bridge.csv) uses a separate handover clock. For the group, 900 − 148 earlier enquiries − 46 outside the window + 68 qualifying November handovers = 774 deliveries from 4,100 mature enquiries.

- The [model economics](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/sql/results/model_economics.csv) show ₹30 lakh Bolero contribution over 60 deliveries. ₹30,00,000 ÷ 60 = ₹50,000 per vehicle. The customer-facing ex-showroom price is a different field.

- A worked scenario uses additional deliveries × contribution per additional vehicle − all extra costs. At a hypothetical ₹1,00,000 cost, two extra vehicles at ₹50,000 each leave ₹0 and three leave ₹50,000. At ₹40,000 each, two leave −₹20,000. Recalculate if discounting, displacement or timing changes.

## Reproduce the figures

Recalculated on 28 December 2026 with SQLite 3.55.0. The [enquiry file](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/data/enquiries.csv) has 4,248 rows and 13 fields. The [order file](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/data/orders.csv) has 1,261 rows and nine fields. A separate [availability file](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/data/availability.csv) has 1,840 rows and four fields. File identities were checked against the published repository.

Use the [database instructions](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/sql/README.md) and [view definitions](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/sql/views.sql). The enquiry view links each opportunity to its order, date window and model-outlet-day stock record. It yielded 4,100 rows and 4,100 distinct enquiry IDs before filtering to Bolero. In the source CSV the route field is `source`. In the database it is `lead_source`.

### Monthly groups · 6 rows

```sql
WITH segments AS (
  SELECT SUBSTR(opened_on,1,7) AS cohort,
         CASE WHEN outlet='T01' THEN 'T01' ELSE 'Peers' END AS outlets,
         booked_30, cancelled_30, delivered_30
  FROM v_leads
  WHERE model='Bolero'
)
SELECT cohort, outlets, COUNT(*) AS enquiries,
       SUM(booked_30) AS bookings,
       SUM(cancelled_30) AS cancellations,
       SUM(delivered_30) AS deliveries,
       SUM(booked_30 - cancelled_30 - delivered_30) AS pending
FROM segments
GROUP BY cohort, outlets
ORDER BY cohort, outlets DESC;
```

### T01 September review · 12 distinct orders

```sql
SELECT v.order_id, opened_on, lead_source, v.booked_on, o.promised_on,
       v.cancelled_on, v.delivered_on
FROM v_leads AS v JOIN orders AS o ON v.order_id = o.order_id
WHERE model='Bolero' AND outlet='T01' AND booked_30=1
  AND opened_on BETWEEN '2026-09-01' AND '2026-09-30'
ORDER BY opened_on, v.order_id;
```

### Outlet and contact route · 20 rows

```sql
SELECT outlet, lead_source, COUNT(*) AS enquiries,
       SUM(booked_30) AS bookings, SUM(cancelled_30) AS cancellations,
       SUM(delivered_30) AS deliveries,
       SUM(CASE WHEN cancelled_30=1 AND v.cancelled_on < o.promised_on
                THEN 1 ELSE 0 END) AS before_promise
FROM v_leads AS v LEFT JOIN orders AS o ON v.order_id=o.order_id
WHERE model='Bolero'
GROUP BY outlet, lead_source ORDER BY outlet, lead_source;
```

---

[Back to the case](../README.md) · [Explore the evidence](../analysis/README.md)
