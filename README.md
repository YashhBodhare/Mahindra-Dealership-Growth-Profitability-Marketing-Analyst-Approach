# Mahindra Dealership Growth & Profitability | Marketing Analyst

**Would more advertising sell more Boleros in Mumbai and Thane?**

I would hold additional advertising at **₹0**. The Thane outlet with the most bookings lost 11 of its 30 buyers to cancellations. The other Thane outlet had three orders overdue by 43 to 80 days. My first priority is to find out what buyers were promised and whether the dealership can deliver it.

**Yash Bodhare** · Independent portfolio case study · Four simulated outlets · August–October 2026 · Follow-up through 30 November 2026

[Read the decision brief](measurement/roi.md) · [Browse every document](INDEX.md) · [Try the offline dashboard](#interactive-dashboard) · [Reproduce the analysis](analysis/README.md)

> The dealership records are synthetic. The search research uses dated observations of public pages. The creative, experiments and financial scenarios are proposals. No campaign ran and no customer was contacted. This is an independent study, unaffiliated with Mahindra.

## The commercial decision

| Evidence | What I would do |
|---|---|
| The group delivered **60 Boleros**. Plan A called for 60 and Plan B for 90. | Confirm which target applies before assuming there is a 30-unit demand gap. |
| Of **230 quotes**, 96 were lost without a booking and 36 were still open at day 30. | Separate lost buyers from those still deciding. Check the latest quote, permission and unresolved question before following up. |
| Thane **T01** recorded 11 cancellations from 30 bookings. The other three outlets recorded 10 from 68. | Compare completed and cancelled orders, then interview buyers. The records establish timing. They leave the cause open. |
| At **T02**, one of 18 bookings cancelled and six remained open at day 30. Three were still overdue on 30 November. | Check allocation and finance, update waiting buyers and verify capacity before considering a search pilot. |

![Monthly cancellation rates for T01 and three other outlets, showing a September peak of 7 of 12 at T01 versus 1 of 26 elsewhere](assets/cancellations.svg)

[Examine the September bookings](fieldwork/order-review.md) · [Review the interview questions](fieldwork/booking-histories.md) · [Inspect the overdue queue](results/overdue.csv)

## From buyer question to showroom response

*“I need a rear wiper. Do I have to pay for the B8?”*

The December price and equipment snapshot shows that the B6(O) already met this requirement and listed for **₹30,000 less** than the B8. This gives the dealership a concrete way to help a buyer choose. Show the feature difference, carry the selected variant into the quote and ask the adviser to confirm the model year, charges and delivery window.

| Marketing question | Work sample |
|---|---|
| Who is comparing cars and what matters to them? | [Five buyer personas](research/journey.md) · [Quote outcomes](fieldwork/quote-outcomes.md) |
| What answers do buyers find online? | [30 searches in three languages](fieldwork/queries.md) · [Competitor and pricing checks](fieldwork/competitors.md) |
| How should the dealership show up in search and AI answers? | [SEO and GEO strategy](strategy/search.md) · [Local visibility audit](fieldwork/visibility.md) · [Content drafts](fieldwork/content.md) |
| Does a feature selector help buyers make a better enquiry? | [Landing page experiment](strategy/conversion.md) · [Buyer guide](tools/buyer-guide.html) |
| What would a campaign say and where would it run? | [Audience and offer](strategy/offer.md) · [Ad copy and storyboard](campaigns/ads.md) · [Four-week organic calendar](campaigns/social-calendar.md) |
| Who owns the next conversation? | [CRM routing](crm/routing.md) · [WhatsApp, email and phone scripts](crm/messages.md) · [Social listening](campaigns/listening.md) |
| What would justify investing? | [Paid search economics](campaigns/paid-media.md) · [Pacing and tracking](campaigns/search-operations.md) · [Incrementality tests](measurement/experiments.md) |

## Three delivery counts, three different questions

| Question | Answer |
|---|---|
| How many vehicles were handed over in August–October? | **60** calendar deliveries, generating ₹4.56 crore in net vehicle sales and ₹30 lakh in dealer contribution before fixed overhead. |
| How many August–October enquiries led to delivery within 30 days? | **56 of 390** (14.4%). The 98 bookings also included 21 cancellations and 21 still pending at day 30. |
| How many of those 390 had taken delivery by 30 November? | **70**. Fourteen pending orders reached handover after day 30. The remaining seven were overdue. |

Only 46 deliveries appear in both the calendar total and the 30-day total. Seven earlier enquiries and seven slower handovers bring the calendar total to 60. Ten November handovers bring the 30-day total to 56. [Reconcile the records](results/delivery-bridge.csv).

## A campaign can show 114× sales ROAS and lose money

If a demand gap remains after resolving the service issues, I would test itemised B6 quote requests at T02. The proposed ceiling is **₹4,000 for search ads plus ₹10,000 for creative, measurement and adviser time**. Hold the price, landing page and follow-up process constant while measuring the effect of advertising.

| Scenario | Credited deliveries | Share caused by advertising | Sales ROAS | Net incremental contribution |
|---|---:|---:|---:|---:|
| Reference assumptions | 0.60 | 50% | 114× | +₹1,000 |
| More buyers would have purchased anyway | 0.60 | 25% | 114× | −₹6,500 |

These are expected values. At the case average of ₹50,000 contribution per sale, at least **46.67%** of credited deliveries must be additional to break even. A small pilot can test routing and enquiry quality. A larger controlled comparison would be needed to measure additional sales.

[Inspect the four scenarios](results/pilot-scenarios.csv) · [Read the measurement plan](measurement/roi.md)

## Interactive dashboard

Download the repository ZIP, extract it and open **[index.html](index.html)** in a browser. GitHub's file view shows source code. The extracted dashboard runs offline without a server, a login or a software installation.

- Choose **Inspect T01 phone** to see the six cancellations among ten bookings.
- Select **Lower lift** to see why unchanged sales ROAS can hide a loss.
- Open **Buyer guide**, select **Rear wiper**, then switch the requested variant to B6. The guide flags the mismatch and lets you prepare a corrected request in English, Hindi or Marathi.
- Try **CRM follow-up** and **Social inbox** to see when an adviser should stop a sales reminder or escalate a service issue.

## Evidence and related work

[Complete file index](INDEX.md) · [Data, definitions and SQL](analysis/README.md) · [Eight decision scenarios](practice/scenarios.md)

The [Business Development](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-BDM-Approach), [Business Analyst](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-BA-Approach) and [Data Analyst](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach) repositories cover the commercial opportunity, dealership processes and quantitative model. This marketing case uses the Data Analyst simulation. The earlier 80-enquiry XUV 3XO case stays separate.
