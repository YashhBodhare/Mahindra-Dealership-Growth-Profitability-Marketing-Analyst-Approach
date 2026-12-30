[Case study](../README.md)  /  [Document index](../INDEX.md)

# Landing page and conversion test

**Yash Bodhare** · Marketing Analyst case study · Mumbai and Thane · 29 December 2026

**Does helping a buyer choose a Bolero variant lead to more qualified enquiries?** Test a feature selector against a comparison table before increasing media spend. Keep additional advertising at the Thane outlet T01 on hold while the showroom investigates cancellations.

[Open the buyer’s guide](../tools/buyer-guide.html) · [A · Comparison table](../tools/buyer-guide.html?version=A#compare) · [B · Feature selector](../tools/buyer-guide.html?version=B#compare)

## The decision behind the page

In the [simulated dealership records](../research/journey.md), 230 of 390 Bolero enquiries received a quote. **132 had no booking by day 30.** Of those, 96 were recorded as lost and 36 remained open. Among the 96 losses, 22 cited timing, 21 a competing offer, 19 availability and 17 monthly payments. Another 17 had no recorded reason.

At T01, seven of the 12 bookings from September enquiries were cancelled. The cancellation records do not explain why. Ask those buyers what happened between booking and handover. Keep order updates separate from sales enquiries.

The [search and competitor review](search.md) identified a question the page can answer directly. If the buyer saw a B8 in the showroom, how much would they need to spend for a touchscreen? The [equipment and price review](../fieldwork/competitors.md) shows the B6 also includes it. The ₹62,000 gap between the two indicative ex-showroom prices makes this a useful choice to explain. The sales records alone cannot establish that variant confusion caused a lost sale.

## Try the buyer journey

In **B**, select **Rear wiper**. The guide recommends the B6(O), the least expensive match among the three compared. Choose **Prepare quote request**, then switch to B6. The guide flags the missing feature. Switch back to B6(O), include the EMI breakdown and preview the message in Marathi. Repeat the task in **A** using only the comparison table.

| Buyer need | How the page helps | What the showroom should verify |
|---|---|---|
| Compare specifications | Match a must-have feature to a version and show the price difference. | Check the exact model year and separate factory equipment from accessories. |
| Stay within a monthly budget | Ask for an itemised on-road quote, upfront charges, EMI and total repayment. | Return a dated quote with lender assumptions and validity. |
| Meet a deadline | Select a preferred delivery window. | Confirm colour, vehicle allocation and the next written update. A request reserves nothing. |
| Carry people and luggage | Ask to take the usual bags to a test drive with seven seats in use. | Confirm the demo variant and appointment before the visit. |
| Estimate running costs | Change distance, mileage and diesel price. The example gives ₹7,500 a month for 1,000 km at 12 km/l and ₹90/l. | Explain which running costs sit outside fuel. |

**Already booked?** Choose **Booking help** and **Promised date has passed**. The message asks the order team for an explanation and a written update. The buyer provides their reference only through the dealer’s secure channel.

## What the prototype measures

The footer’s **CRO test view** shows the current visit and exports it as a CSV. Switching versions starts a fresh session. The guide prepares English, Hindi or Marathi drafts locally. It collects no contact details, sends no requests and has no connection to stock or customer records.

| Evidence | Interpretation |
|---|---|
| `guide_viewed`, `feature_selected`, `variant_selected` | The visitor explored the guide. Only B offers feature selection. |
| `feature_mismatch`, `mismatch_resolved` | A chosen version conflicts with a feature. Check whether the visitor switches or drops the requirement. |
| `request_opened`, `request_draft_ready`, `message_copied`, `draft_saved` | These actions show intent. None proves that an adviser received the request. |
| `support_opened`, `support_draft_ready` | Check the support path separately. A successful handoff still requires the order team to acknowledge it. |

## Proposed live A/B test

**Hypothesis.** If the page identifies the lowest-priced matching version and carries that choice into the request, more eligible visitors will make an enquiry the showroom can qualify.

**Assignment.** Randomly assign each eligible new visitor once, 50/50, before displaying the guide. Keep that assignment on return visits. Exclude staff, bots and known booked buyers beforehand. Retain every assigned visitor in the original group, including anyone who subsequently asks for support. Keep prices, traffic sources, service standards and follow-up identical. B adds the selector, its recommendation and the mismatch check. The test evaluates those features together.

**Primary measure.** Divide visitors with at least one qualified new enquiry within seven days by all eligible visitors assigned to that version. An adviser must confirm permission to follow up, contactability, city, model and purchase need within the window. Remove duplicate requests and existing orders from the qualifying count.

**Commercial check.** For enquiries opened in the first seven days, sum contribution from vehicles delivered within 30 days of first enquiry. Divide by all assigned visitors. Wait up to 37 days after the last assignment. Report cancellations, pending orders and unmatched records alongside the result.

**Readiness.** Before launch, obtain dealer approval for a secure submission and match it to the customer system using a pseudonymous identifier. Keep contact details and booking references out of analytics. Verify prices, lead routing and response capacity. Check the assignment split and matching rates for both versions.

**Traffic check.** An illustrative increase from 5% to 6.5% would require roughly 3,780 visitors per version using a two-sided 5% significance level and 80% power. Replace these assumptions with a measured web baseline and the smallest commercially worthwhile change. If traffic is too low, observe buyers completing the same task in each version and document where they hesitate.

## How to decide

Compare B minus A in percentage points with a 95% confidence interval at the planned sample size. Agree acceptable limits for cancellations, misrouted support requests, response time and contribution before launch.

| Outcome | Recommendation |
|---|---|
| Improvement meets the business threshold, the interval excludes zero and the safeguards hold | Expand gradually and monitor delivered contribution. |
| More drafts but no increase in qualified enquiries | Check submission failures, duplicate leads and adviser response time before changing media spend. |
| The interval includes both meaningful gains and losses | Report an inconclusive result and retain the simpler comparison. |
| A false price or delivery promise appears, or a safeguard fails | Pause the affected experience and correct the issue before resuming. |

[Marketing Analyst portfolio](../README.md) · [Search measurement design](../fieldwork/visibility.md) · [Campaign economics](../measurement/experiments.md)

---

[Back to the case](../README.md) · [Explore the evidence](../analysis/README.md)
