[Case study](../README.md)  /  [Document index](../INDEX.md)

# Paid search setup, pacing and measurement

**Can a Thane showroom distinguish a click, a useful enquiry and a delivery that the ad actually caused?** Trace one quote request through the full journey before releasing any budget.

Yash Bodhare · Proposed operating plan for a simulated dealership · 29 December 2026  
[Search copy and storyboard](ads.md) · [Customer journey](../research/journey.md) · [Measurement definitions](../measurement/experiments.md)

## Conditions for launch

| Check | Evidence to collect | If it fails |
|---|---|---|
| Commercial need | Sales confirms the current T02 target, open pipeline and a shortage of qualified prospects after normal follow-up. | Reconcile the pipeline or target before buying clicks. |
| Capacity | Operations resolves each overdue case, verifies B6 allocation, adviser cover and ten spare enquiry slots over four weeks. | Keep acquisition paused. Update existing buyers first. |
| Local demand | Validate query estimates by geography and language, review organic clicks and compare the expected cost per click with the model. | Keep organic discovery if traffic is scarce, costly or already captured. |
| Destination | A public dealer page opens on B6 and Thane, supports the advertised language, records a secure request and routes it to T02. | Use the [offline prototype](../strategy/conversion.md) for rehearsal only. |
| Commercial terms | Finance confirms incremental contribution, total costs and spending authority. The outlet verifies every claim and the permitted uses of customer data. | Remove unsupported claims. Withhold media until costs, terms and permissions are clear. |

**Keep the tests separate.** Finish or suspend the feature-selector experiment first. Fix one production page, one price policy, one quote format and the same sales follow-up for the media comparison. The T01 phone follow-up study stays separate.

## Proposed Google Ads settings

| Setting | Draft configuration |
|---|---|
| Campaign | `in_thane_t02_bolero_search_quote` · Search · Google Search only · 28 days · India time |
| Ad group | `b6_onroad_en` · English local B6 quote terms · Exact match first · One responsive ad |
| Location | Map confirmed service areas. Use [presence targeting](https://support.google.com/google-ads/answer/1722038?hl=en). Exclude overlaps with T01, Mumbai and any comparison area. Verify location at enquiry. |
| Delivery | Start during staffed hours. Switch off partner and display expansion. Route other cities to the right outlet and report leakage separately. |
| Budget | If approved and available, create a new campaign with a [₹4,000 total budget](https://support.google.com/google-ads/answer/10486938/about-campaign-total-budgets) and fixed dates. The full campaign limit permits uneven daily spend. |
| Bids | For initial traffic calibration use [Maximise Clicks with a ₹20 CPC limit](https://support.google.com/google-ads/answer/6268626?hl=en). Remove positive bid adjustments. Recheck actual cost and search quality every day. |
| Optimisation | If enough reliable outcomes accumulate, test conversion bidding in a separate period using [qualified leads](https://support.google.com/google-ads/answer/11459091?hl=en-IN) as the only bidding outcome. Keep clicks, form starts and accepted requests as diagnostics. |

Location matching is approximate. If the two Thane outlets cannot be separated, stop the outlet-level test. A broader catchment would require its own service plan and comparison. If the campaign total control is unavailable, establish an enforceable spend control before activation. An [average daily budget](https://support.google.com/google-ads/answer/1704424) permits daily variation.

### Track one request

**Example campaign tags**

`utm_source=google&utm_medium=cpc&utm_campaign=in_thane_t02_bolero_search_quote&utm_content=b6_breakdown_en`

Retain allowed click identifiers through redirects. Use a non-personal event key to prevent duplicate records. Keep names, telephone numbers, order references and free-text messages out of URLs and analytics. Store contact permissions and customer matches inside the dealer’s restricted customer relationship management system (CRM).

| Event | Counting rule |
|---|---|
| Visit or call attempt | Log page views, draft copies and taps separately. A tap may lead to a missed call. |
| Accepted enquiry | Count a new CRM opportunity once on successful submission or a connected, recorded sales conversation. Only then send `generate_lead` where permitted. |
| Qualified enquiry | Within seven days of opening, an adviser confirms contact, permission to follow up, purchase need, model and serviceable location. Count once and retain the timestamp for `qualify_lead`. |
| Test drive and quote | Preserve separate dates for confirmed and attended drives, and retain the quote version. Neither counts as a booking. |
| Commercial outcome | Track bookings, cancellations, open orders and deliveries through day 30 from enquiry. Reconcile delivered order IDs to finance and flag missing amounts. |

For paid reporting, credit the last eligible paid click in the seven days before a new enquiry. Count each opportunity once. Keep original discovery source, latest contact route and view-through claims separate. Log unmatched records explicitly. Aggregate spend once per campaign and day before joining lead totals.

[Campaign tagging](https://support.google.com/analytics/answer/10917952?hl=en) · [Analytics events](https://developers.google.com/analytics/devguides/collection/ga4/reference/events) · [Privacy checks](https://support.google.com/analytics/answer/6366371?hl=en)

## Pacing and exceptions

**Reference pace** · The cumulative media plan at the end of weeks one to four is ₹1,000, ₹2,000, ₹3,000 and ₹4,000. Review daily. Pause for a material mismatch, broken tracking, incorrect terms, delayed replies or unavailable stock. Stop at the earliest of the spend limit, end date, 200 clicks or ten accepted requests. Allow room for delayed reports and outstanding contacts. Continue serving buyers after ads stop.

| Simulated checkpoint | Interpretation | Response |
|---|---|---|
| Day 7, ₹1,300 spent | 130% of the ₹1,000 plan. The campaign is ₹300 ahead. | Check recent cost, actual queries and incoming calls. Hold delivery while reviewing capacity. |
| Day 14, ₹900 spent | 45% of plan. A small pool of eligible searches may limit reach. | Inspect restrictions and local demand. Leave unused money unspent if terms are weak. |
| ₹2,000 for five accepted enquiries and one qualified after follow-up | ₹400 per accepted enquiry becomes ₹2,000 per qualified enquiry. | Compare with the planned ₹1,000 per qualified enquiry. Review the other four before continuing. One qualifying buyer gives little certainty. |

These are separate rehearsals. Review query quality, costs and operational safety early. Wait for the full observation window to judge commercial impact.

### Acceptance tests

- **Retry** · A failed form submission followed by two successful retries for the same request creates one opportunity and one accepted-enquiry event.

- **Wrong route** · A buyer checking an existing booking reaches customer support. Acquisition totals remain unchanged.

- **Duplicate credit** · A tracked ad click, a telephone call and two quote revisions for one purchase produce one opportunity. The cost ledger stays unchanged.

- **Withdrawal** · A buyer opts out. Remove them from eligible promotional audiences and verify suppression before the next update.

- **Cancellation** · A claimed booking later cancels. Keep the booking and cancellation events, record zero deliveries and remove any provisional delivery credit.

## How to decide whether to expand

**Pilot objective** · Establish whether the right searches reach a working quote process at a plausible cost. With four qualified enquiries in the example, a single order would dominate the result. A profitable-looking order report cannot establish lift.

**For a larger test** · Confirm eligibility and estimate the sample needed from baseline rates and the smallest worthwhile gain. Where feasible, randomly withhold the extra advertising from a comparable group before exposure. Retain everyone assigned, including people who never click. Keep existing organic and referral routes available in both groups.

Count Bolero enquiries opened from day 1 through day 35 across all channels. Follow each for 30 days. For each group, divide total contribution from those timely deliveries by everyone assigned. Multiply the difference between group averages by the size of the ad-eligible group, then deduct incremental campaign costs once. Check cross-outlet switching and any displaced sales.

**Reporting clock** · With ads ending on day 28, allow through day 35 for paid clicks to become enquiries, day 42 for qualification and day 65 for the last 30-day delivery window. Keep pending orders visible. Reconcile late finance records before closing the report.

**Decision rule** · Expand only if the pre-agreed uncertainty interval supports positive net contribution, fulfilment remains reliable and complaints and cancellations remain within agreed limits. If no credible comparison is feasible, report descriptive costs and outcomes. Keep the lift estimate unresolved. Four outlets alone make a weak geographic experiment.

[Google’s lift study eligibility](https://support.google.com/google-ads/answer/12005564?hl=en-001) · [Marketing Analyst case](../README.md)

---

[Back to the case](../README.md) · [Explore the evidence](../analysis/README.md)
