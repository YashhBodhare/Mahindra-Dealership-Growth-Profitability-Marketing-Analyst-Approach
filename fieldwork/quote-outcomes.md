[Case study](../README.md)  /  [Document index](../INDEX.md)

# Buyer priorities and the 230 quotes

**98 of 230 quoted Bolero enquiries led to a booking by day 30.** The remaining 132 split into 96 recorded losses and 36 open enquiries. Follow-up depends on the state of each enquiry and permission to contact the buyer.

[Return to the customer journey](../research/journey.md) · [Audience and offer brief](../strategy/offer.md)

- **Scope.** Four fictional outlets in Mumbai and Thane. One record per purchase enquiry opened between 1 August and 31 October 2026. Events count from first enquiry through day 30 inclusive. The data ends on 30 November.

- **Population.** 390 Bolero enquiries in a five-model simulation of 4,100 eligible enquiries. These figures describe the case. They cannot estimate local market demand.

- **Persona limit.** The [simulation](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/generate.py#L103-L154) assigns the outcome before drawing a single priority and contact route. The five counts describe the file. No customer interview establishes real motives, language, demographics or response to a message.

## Outcomes after a quote

The chart follows the same 230 quoted enquiries through a booking decision to their status at day 30. Each contributes to exactly one row below.

![Where 230 Bolero quotes stood at day 30](../assets/quotes.svg)

| Starting point | Decision | Day 30 | Enquiries |
|---|---|---|---:|
| Quoted | No booking | Closed lost | 96 |
| Quoted | No booking | Open quote | 36 |
| Quoted | Booked | Delivered | 56 |
| Quoted | Booked | Cancelled | 21 |
| Quoted | Booked | Pending | 21 |

The no-booking branch is 132 ÷ 230 = **57.4%**. It includes 96 with a dated loss and 36 with neither a loss nor a booking. The booking branch is 98 ÷ 230 = **42.6%**. Of those bookings, 56 ÷ 98 = 57.1% reached delivery. The 21 cancellations and 21 pending orders each represent 21.4% of bookings. Rounding accounts for 0.1 percentage point.

## What each buyer wanted to decide

These priorities supply the starting point for the five personas. The first table follows the approach to a quote. A test drive can occur on a separate path.

| Priority | Enquiries | Reached | Qualified | Drive | Quote |
|---|---:|---:|---:|---:|---:|
| Running cost | 85 | 79 | 62 | 47 | 48 |
| Space | 84 | 74 | 61 | 43 | 48 |
| Monthly payment | 79 | 73 | 60 | 44 | 45 |
| Availability | 71 | 61 | 54 | 41 | 47 |
| Features | 71 | 65 | 55 | 40 | 42 |
| **Total** | 390 | 352 | 292 | 215 | 230 |

| Priority | No booking after quote | Booked | Delivered | Cancelled | Pending |
|---|---:|---:|---:|---:|---:|
| Running cost | 29 | 19 | 13 | 3 | 3 |
| Space | 23 | 25 | 16 | 4 | 5 |
| Monthly payment | 28 | 17 | 7 | 5 | 5 |
| Availability | 27 | 20 | 11 | 4 | 5 |
| Features | 25 | 17 | 9 | 5 | 3 |
| **Total** | 132 | 98 | 56 | 21 | 21 |

**The largest gap before booking** was between quote and booking. Of the original 390, 38 lacked contact, another 60 had contact without qualification and another 62 qualified without a quote. A further 132 had a quote without an order. Together with the 98 bookings these groups account for all 390.

The percentages advancing from each prior stage were 352/390 (90.3%), 292/352 (83.0%), 230/292 (78.8%) and 98/230 (42.6%). Each recorded order followed a quote. The day-30 delivery rate across all enquiries was 56/390 (14.4%). The calendar sales report asks a separate question about handovers during the sales period.

### Optional test drives

| Drive recorded | Enquiries | Quotes | Bookings | Deliveries |
|---|---:|---:|---:|---:|
| No | 175 | 56 | 23 | 15 |
| Yes | 215 | 174 | 75 | 41 |

A mandatory drive stage would hide 23 of 98 bookings (23.5%), including 15 deliveries. All 174 enquiries with both events have the same drive and quote date. The records cannot establish which came first on that day. Keep both routes open when testing an updated page.

### The first priority and the final objection can differ

| Loss reason after quote | All losses | Monthly payment was first priority |
|---|---:|---:|
| Timing | 22 | 4 |
| Alternative offer | 21 | 5 |
| Vehicle availability | 19 | 3 |
| Monthly payment | 17 | 4 |
| No reason recorded | 17 | 5 |
| **Total** | 96 | 21 |

Of the 17 records citing monthly payment at closure, just four started with that priority. Of 21 closed losses with monthly payment as the first priority, four gave that same explanation. The initial question and the reason for leaving belong in separate fields. These comparisons only cover quoted enquiries closed without a booking.

## Reproduce the analysis

**Source and checks.** On 28 December 2026, the [enquiry file](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/data/enquiries.csv) (4,248 rows, 13 fields), [orders](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/data/orders.csv) (1,261 × 9), [daily stock](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/data/availability.csv) (1,840 × 4), [field dictionary](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/field_dictionary.csv) and generator matched the corresponding GitHub files by blob ID. The local analysis used SQLite 3.55.0 and the published [enquiry view](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/sql/views.sql) with a daily calendar. The [SQL guide](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/sql/README.md) describes the database.

The 4,248 rows include earlier enquiries. Filtering by opening date and a complete window returned 4,100 distinct IDs. No order pointed to an unknown enquiry, no enquiry had multiple orders and all opening stock records matched. An independent pass over the dated CSV records checked event order and reproduced the totals, loss reasons and five chart paths. No stock or financing assumption determines the persona.

### Priorities · five rows

```sql
SELECT preference, COUNT(*) AS enquiries,
 SUM(contacted_30) AS reached, SUM(qualified_30) AS qualified,
 SUM(tested_30) AS drove, SUM(quoted_30) AS quotes,
 SUM(booked_30) AS booked, SUM(delivered_30) AS delivered,
 SUM(cancelled_30) AS cancelled,
 SUM(booked_30-delivered_30-cancelled_30) AS pending
FROM v_leads WHERE model='Bolero'
GROUP BY preference ORDER BY enquiries DESC, preference;
```

### Chart paths · five rows

```sql
WITH paths AS (
 SELECT CASE WHEN booked_30=1 THEN 'Booked'
             ELSE 'No booking' END AS decision,
 CASE WHEN delivered_30=1 THEN 'Delivered'
      WHEN cancelled_30=1 THEN 'Cancelled'
      WHEN booked_30=1 THEN 'Pending'
      WHEN lost_on BETWEEN opened_on AND enquiry_deadline
        THEN 'Closed lost' ELSE 'Open quote' END AS outcome
 FROM v_leads WHERE model='Bolero' AND quoted_30=1
)
SELECT 'Quoted' AS stage, decision, outcome, COUNT(*) AS n
FROM paths GROUP BY decision, outcome
ORDER BY decision DESC,n DESC,outcome;
```

### Recorded losses · five rows

```sql
SELECT loss_reason,COUNT(*) AS n,
 SUM(CASE WHEN preference='Monthly payment' THEN 1 ELSE 0 END) AS payment_first
FROM v_leads WHERE model='Bolero' AND quoted_30=1
 AND booked_30=0 AND lost_on BETWEEN opened_on AND enquiry_deadline
GROUP BY loss_reason ORDER BY n DESC,loss_reason;
```

### Test drives · two rows

```sql
SELECT tested_30,COUNT(*) AS enquiries,SUM(quoted_30) AS quoted,
 SUM(booked_30) AS booked,SUM(delivered_30) AS delivered
FROM v_leads WHERE model='Bolero' GROUP BY tested_30;
```

---

[Back to the case](../README.md) · [Explore the evidence](../analysis/README.md)
