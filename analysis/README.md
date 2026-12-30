[Case study](../README.md) · [Full index](../INDEX.md)

# How to reproduce the analysis

All six dealership CSVs are synthetic Bolero rows from the [Data Analyst scenario](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/tree/main/scenario). The [search observations](../data/search-results.csv) are a separate, dated research sample. The code works offline with Python 3.9+ and its standard SQLite library.

From the extracted repository root, verify the published outputs without changing files.

```sh
python3 analysis/run.py --check
```

Run `python3 analysis/run.py` to rebuild the 12 result tables and the [dashboard figures](../assets/figures.js). The script checks the fixed snapshot counts, joins, dates, booking outcomes, sales totals and hypothetical pilot scenarios. It raises an error if this case changes.

Run `python3 analysis/run.py --database` to also create a local `case.sqlite`. It will refuse to overwrite an existing database. Open the database in a SQLite client and try any of the eleven SQL examples in the [diagnosis](../research/diagnosis.md), [quote outcomes](../fieldwork/quote-outcomes.md), [booking histories](../fieldwork/booking-histories.md) or [order review](../fieldwork/order-review.md).

## What each file represents

| Source | Unit and use |
|---|---|
| [Enquiries](../data/enquiries.csv) | 397 enquiry IDs. The 390 opened in August–October form the cohort. The other seven opened earlier and belong only in the calendar sales reconciliation. One ID need not equal one person. |
| [Orders](../data/orders.csv) | 105 booking IDs, at most one per enquiry. Blanks mean a milestone was unrecorded at cutoff. |
| [Finance](../data/finance.csv) | 60 orders delivered in August–October. Amounts are in rupees. Missing November records cannot be valued at zero. |
| [Targets](../data/targets.csv) | 12 outlet-months. Plan A and Plan B allocate the same overall five-model target differently. |
| [Availability](../data/availability.csv) | 368 outlet-days. A flag for model availability cannot guarantee a specific variant, colour or delivery date. |
| [Prior sales](../data/prior_sales.csv) | May–July volumes for the 72-unit historical comparison. |
| [Search results](../data/search-results.csv) | 90 result occurrences across 30 designed queries, sampled on 28 December 2026. Position is the order returned in the sample. It cannot establish ongoing rankings, monthly demand or ad prices. |

## Counting rules

- **[Enquiry cohort](cohort.sql)** starts with every eligible enquiry, including enquiries without an order. The observation window runs from opening through opening plus 30 days, inclusive. Test drives and quotes may occur independently. An order pending on day 30 can have a later delivery.
- **[Calendar ledger](ledger.sql)** starts with handovers in August–October. Aggregate by outlet and month before attaching targets so a target is counted once. Contribution equals net realisation less acquisition cost plus incentives and ancillary contribution less variable cost. Fixed overhead is excluded.
- **[Research view](leads.sql)** exposes the field names used by the case queries. A blank milestone is distinct from a negative outcome. Review the [original field dictionary](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/field_dictionary.csv) for the full five-model simulation.
- **Cancellation rate** uses booked enquiries as its denominator. **Delivery rate** uses all eligible enquiries. A group with zero bookings has no defined cancellation rate. Source labels describe recorded routes and cannot identify the effect of advertising.
- **Cutoff** is 30 November. The [CRM queue](../results/crm-queue.csv) shows the latest known state. The [quote table](../results/quotes.csv) uses exactly 30 days from opening. Neither table grants marketing permission.
- **Search coverage** counts each host once per query after removing a leading `www.`. Other subdomains remain distinct. See the [query register](../fieldwork/queries.md) for the sampling limitations.

## Financial sensitivity

The [proposed test](../campaigns/paid-media.md) assumes a ₹20 click, 5% acceptance, 40% qualification, 15% conversion to delivery and a 50% incremental share. The four [scenarios](../results/pilot-scenarios.csv) vary one assumption at a time. Sales ROAS divides credited net vehicle sales by media cost. Incremental ROI divides net added contribution by the full extra cost.

At 200 clicks, credited deliveries equal 200 × 0.05 × 0.40 × 0.15 = 0.60. At 50% incremental share that becomes 0.30 additional deliveries. The calculation is 0.30 × ₹50,000 − ₹14,000 = ₹1,000. All four cases are illustrative. Only a valid comparison could establish actual lift.

## Source verification

These are the Git blob identifiers of the full Data Analyst source files used to extract the Bolero rows. The local copies are smaller because other models were excluded. Links point to the related repository’s main branch and may change over time.

| Original source | Blob at extraction |
|---|---|
| [availability.csv](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/data/availability.csv) | `6518d9091995a9b789f631eca97ecce0b91f1d7b` |
| [enquiries.csv](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/data/enquiries.csv) | `0a972e92c3630a628efaf50cf4423165ebce4403` |
| [finance.csv](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/data/finance.csv) | `0f555dc4d396a5a2a834bf7a3a70e0aa62b39799` |
| [orders.csv](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/data/orders.csv) | `765c1474f2917fbfc80bafb2269da378ce6cddd0` |
| [prior_sales.csv](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/data/prior_sales.csv) | `86034a8b08cad8010472c9091a82231ce8b06492` |
| [targets.csv](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/data/targets.csv) | `73b60cdb25a4adebd62b7995511302fd88c6b633` |
