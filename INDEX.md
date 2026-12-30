[Back to the case study](README.md)

# Marketing Analyst document index

For a short review, read the [commercial decision](measurement/roi.md), check the [September booking evidence](fieldwork/order-review.md) and try the [interactive dashboard](index.html) after extracting the repository ZIP. Each section below links directly to the underlying work.

## Market and customer research

| Work sample | What to look for |
|---|---|
| [The Mumbai and Thane dealership market](research/market.md) | Review demand, outlet performance and the case for holding spend. |
| [Where the dealership loses buyers](research/diagnosis.md) | Compare targets, model economics and cancellations. |
| [Five buyer personas and the Bolero journey](research/journey.md) | Follow one buyer priority from discovery to handover. |
| [Mumbai, Thane and the national market](fieldwork/market-context.md) | Separate national context from local evidence. |
| [September order review and SQL](fieldwork/order-review.md) | Inspect September orders and compare T01 with its peers. |
| [Thane booking histories and interview guide](fieldwork/booking-histories.md) | Contrast completed and cancelled orders and plan buyer interviews. |
| [Buyer priorities and the 230 quotes](fieldwork/quote-outcomes.md) | Separate open quotes, losses and pending orders. |

## Search, competition and content

| Work sample | What to look for |
|---|---|
| [SEO, GEO and content strategy](strategy/search.md) | Connect each persona to a search question and page. |
| [30 buyer searches in English, Hindi and Marathi](fieldwork/queries.md) | Inspect the wording, intent and three linked results per query. |
| [Competitor pages and price checks](fieldwork/competitors.md) | Compare manufacturer, publisher and local dealership claims. |
| [Manufacturer and competitor quote journeys](fieldwork/quote-audit.md) | Trace the steps from a public price to a local estimate. |
| [From local search to the showroom](fieldwork/search-examples.md) | Turn showroom questions into search and AI answer examples. |
| [Local search, content and AI discovery](strategy/local.md) | Plan the local listing, on-page, technical and authority checks. |
| [Local SEO and AI answer measurement](fieldwork/visibility.md) | Measure visibility and distinguish mentions, citations and enquiries. |
| [Bolero comparison, articles and adviser scripts](fieldwork/content.md) | Read the comparison copy, videos and adviser responses. |

## Conversion and paid acquisition

| Work sample | What to look for |
|---|---|
| [Audience, offer and campaign brief](strategy/offer.md) | Define the audience, promise and limits on claims. |
| [Landing page and conversion test](strategy/conversion.md) | Compare the two guide versions and define a qualified enquiry. |
| [Paid media strategy and campaign economics](campaigns/paid-media.md) | Decide where the first paid test could run. |
| [Paid search setup, pacing and measurement](campaigns/search-operations.md) | Check eligibility, targeting, attribution, pacing and stop conditions. |
| [Search ads, social creative and video storyboard](campaigns/ads.md) | Review search copy, social concepts and a video storyboard. |

## Organic social and customer care

| Work sample | What to look for |
|---|---|
| [Organic social strategy and four-week calendar](campaigns/social-calendar.md) | Review the channel roles and four weeks of planned content. |
| [Social scripts, creative briefs and local partnerships](campaigns/social-creative.md) | Inspect creative briefs and production requirements. |
| [Social listening and reputation management](campaigns/listening.md) | Decide when to answer in public or escalate privately. |
| [Customer lifecycle and contact rules](crm/lifecycle.md) | Use the latest buyer state to avoid irrelevant follow-ups. |
| [CRM automation, overdue orders and measurement](crm/routing.md) | Look up routing rules, ownership, exceptions and overdue orders. |
| [WhatsApp, email and phone playbook](crm/messages.md) | Compare messaging for enquiries, booked owners and support cases. |

## Measurement and decision exercises

| Work sample | What to look for |
|---|---|
| [Organic social measurement and CRM attribution](measurement/social-attribution.md) | Distinguish discovery, contact route and campaign credit. |
| [Marketing ROI and the spend decision](measurement/roi.md) | Reconcile the funnel, handovers and campaign assumptions. |
| [Break-even analysis and experiment design](measurement/experiments.md) | Design the comparison and test a separate ₹1 lakh scenario. |
| [Eight dealership decisions under pressure](practice/scenarios.md) | Practise making eight decisions when new evidence arrives. |

## Offline tools

Extract the entire ZIP before opening HTML files. Keep the folders together. The tools run locally, accept no contact information and transmit no requests.

| Demo | Try this |
|---|---|
| [Marketing dashboard](index.html) | Compare T01 phone bookings and stress-test the media proposal. |
| [Buyer guide A](tools/buyer-guide.html?version=A#compare) | Use the table to compare features and prepare a request. |
| [Buyer guide B](tools/buyer-guide.html?version=B#compare) | Select a feature, flag a mismatch and export the session event log. |
| [Quote reminder](tools/quote-review.html) | Change the CRM state after booking. |
| [Social inbox](tools/social-inbox.html) | Route a public complaint without exposing customer information. |
| [Search economics](tools/search-economics.html) | Change the cost per click and incremental share. |
| [Break-even calculator](tools/break-even.html) | Compare total cost with additional contribution. |

## Data and analysis

[Definitions and reproduction guide](analysis/README.md) · [Python analysis](analysis/run.py) · [Cohort SQL](analysis/cohort.sql) · [Ledger SQL](analysis/ledger.sql) · [Research view](analysis/leads.sql)

### Source files

- [availability.csv](data/availability.csv)
- [enquiries.csv](data/enquiries.csv)
- [finance.csv](data/finance.csv)
- [orders.csv](data/orders.csv)
- [prior_sales.csv](data/prior_sales.csv)
- [search-results.csv](data/search-results.csv)
- [targets.csv](data/targets.csv)

### Calculated tables

- [buyer-priorities.csv](results/buyer-priorities.csv)
- [by-outlet.csv](results/by-outlet.csv)
- [by-source.csv](results/by-source.csv)
- [calendar-sales.csv](results/calendar-sales.csv)
- [cancellations.csv](results/cancellations.csv)
- [crm-queue.csv](results/crm-queue.csv)
- [delivery-bridge.csv](results/delivery-bridge.csv)
- [outlet-source.csv](results/outlet-source.csv)
- [overdue.csv](results/overdue.csv)
- [pilot-scenarios.csv](results/pilot-scenarios.csv)
- [quotes.csv](results/quotes.csv)
- [search-coverage.csv](results/search-coverage.csv)

### Report charts, styles and interactions

- [buyer.js](assets/buyer.js)
- [cancellations.svg](assets/cancellations.svg)
- [figures.js](assets/figures.js)
- [quotes.svg](assets/quotes.svg)
- [report.js](assets/report.js)
- [style.css](assets/style.css)
