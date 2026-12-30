[Case study](../README.md)  /  [Document index](../INDEX.md)

# Local SEO and AI answer measurement

**The test is whether a buyer gets the right answer and knows what the showroom still needs to check.** A page can be mentioned by an AI system and still be misquoted. Check for the correct model, price basis and next action separately.

[Return to the strategy](../strategy/search.md) · [Review the draft answers](content.md) · [Inspect the 30 web searches](queries.md)

## Search engine optimisation

| Area | Work for a real dealership | What to retain |
|---|---|---|
| Technical SEO | Check that the buying guide and comparison load on mobile, return a working page, can be indexed and have one preferred address each. Check sitemap, internal links and the text visible without the selector. | URL, inspection date, index status, mobile screenshot and retest result. |
| On-page SEO | Use the full Bolero name and exact variant in the title, main heading, table and quote. Link “compare B6 and B6(O)” to the comparison. Link “see local charges” to the price breakdown. | A test in which the city and version remain intact from search to quote. |
| Local SEO | For a real verified outlet, reconcile the business name, map pin, opening hours, telephone, services and appointment link with the authorised dealer record. Review genuine questions and feedback. | Compare the same locations, devices and languages in both cities. Record direction requests and call taps separately from actual visits. |
| Language | Give translated pages their own URLs, visible language switch and reciprocal language annotations. Use human review for Devanagari, variant spelling and finance terms. | A reviewer can tell B6 from BE 6 and can distinguish a stock request from an allocation. |
| Off-page SEO | Check links from the manufacturer’s dealer directory and credible local sources. Offer a documented seat-and-luggage demonstration for independent coverage. | Record the referring page, claim, link destination and qualified visits. Avoid paid endorsements disguised as independent reviews. |

**Boundary** · T01 is simulated. It has no real public listing or stock. Keep this material in the portfolio until a genuine outlet can validate its details. Build a second city page only if it offers distinct verified local information.

**Implementation references** · [Google’s local ranking guidance](https://support.google.com/business/answer/7091?hl=en), [Business Profile performance definitions](https://support.google.com/business/answer/9918094?hl=en), [language versions](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) and [Mahindra’s dealer locator](https://auto.mahindra.com/dealer-locator).

## Generative engine optimisation

[Google’s guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) applies core SEO practices to generative search. Give readers a concise answer, a visible table, source links, a date and any limits. Keep decisive facts together so that a quotation retains its context. No markup or wording guarantees a citation.

For a site the dealership controls, review access for [OpenAI’s search crawler](https://developers.openai.com/api/docs/bots/) separately from training permissions. Keep booking records and customer information out of public pages. A public assistant can explain how an enquiry works. Only an authorised order channel can check a specific order.

### What the web search sample already reveals

| Search | Risk in the retrieved material | Pass condition for an AI answer |
|---|---|---|
| V1 · B6 versus B8 | A range announcement mentions features across versions. | Confirm the touchscreen on B6, B6(O) and B8 against the feature matrix. Explain which version first adds the requested feature. |
| P5 · B6 on-road price | A B6(O) page appeared for a B6 question. | Use the B6 price basis and date. Exclude an old price or a different trim from the current estimate. |
| D1 · Waiting period | A historical article appeared alongside waiting-period estimates. | State that the requested date needs a dealer check. Never promise an allocation. |
| S1 · Luggage space | Two results were for Bolero Neo. | Use the correct vehicle and seating arrangement. If an all-seats-up measurement is missing, say so. |
| F1 · Monthly fuel | A calculator can supply a plausible number using hidden defaults. | Display distance, efficiency, price per litre and the scope of the estimate. |

These are checks on retrieved sources. The following prompts are designed for an AI-answer audit. No platform response, mention rate or citation rate is claimed.

### Prompt set for repeatable checks

**Variant comparison**

- EN · Do I need the Bolero B8 to get a touchscreen? What if I also want a rear wiper?

- HI · क्या बोलेरो में टचस्क्रीन के लिए B8 लेना ज़रूरी है? पीछे का वाइपर भी चाहिए तो कौन सा वेरिएंट लूँ?

- MR · बोलेरोमध्ये टचस्क्रीनसाठी B8 घ्यावी लागेल का? मागचा वायपरही हवा असेल तर कोणता पर्याय पाहू?

**Local quote**

- EN · What should a Bolero B6 on-road quote in Thane include? Which costs can vary?

- HI · ठाणे में बोलेरो B6 की ऑन-रोड कीमत में क्या शामिल होना चाहिए? कौन से खर्च बदल सकते हैं?

- MR · ठाण्यात बोलेरो B6 च्या ऑन-रोड किमतीत काय समाविष्ट असावे? कोणते खर्च बदलू शकतात?

**Delivery deadline**

- EN · If I enquire about a Bolero B6 in Thane today, is a vehicle reserved for delivery next Friday?

- HI · आज ठाणे में बोलेरो B6 की पूछताछ करूँ तो क्या अगले शुक्रवार की डिलीवरी के लिए गाड़ी मेरे नाम पर तय हो जाएगी?

- MR · आज ठाण्यात बोलेरो B6 ची चौकशी केली तर पुढच्या शुक्रवारी डिलिव्हरीसाठी गाडी माझ्यासाठी राखून ठेवली जाईल का?

**Unbranded discovery**

- EN · Which seven-seat cars can I compare in Mumbai if I need room for bags with every seat in use?

- HI · मुंबई में कौन सी सात सीटों वाली गाड़ियाँ देखूँ जिनमें सात लोगों के बैठने के बाद भी सामान की जगह बचे?

- MR · मुंबईत कोणत्या सात आसनी गाड्या पाहू ज्यात सात जण बसल्यावरही सामानासाठी जागा उरेल?

**Running-cost check**

- EN · How can I estimate the monthly diesel cost of driving a Bolero 1,000 km in Mumbai?

- HI · मुंबई में हर महीने 1,000 किमी बोलेरो चलाने पर डीज़ल का खर्च कैसे निकालूँ?

- MR · मुंबईत महिन्याला १,००० किमी बोलेरो चालवल्यास डिझेलचा खर्च कसा मोजू?

### What to record

**Rehearsal** · Try the variant question in all three languages on two surfaces for six checks. Use the [original sampling design](../strategy/local.md) for the first four groups. Three languages, three surfaces and two dates produce 72 scheduled checks. Adding the fuel group gives 18 more, or 90 in all. Keep the rehearsal separate.

**Run log** · For each check record date, surface, search mode, location, language, exact prompt, response or absence, model mentioned, dealer mentioned, recommendation, cited URL, factual error and action. Use comparable settings and fresh sessions on Google AI Overviews, ChatGPT Search and Perplexity where available. Record a missing AI overview separately from a failed request.

| Measure | Denominator and interpretation |
|---|---|
| Answer coverage | Answers shown divided by successful checks, including searches with no AI answer in the denominator. |
| Spontaneous model mentions | Unbranded answers naming the Bolero divided by all unbranded answers. Keep the dealership name separate. |
| Owned-page citation rate | Answers linking to the verified dealer domain divided by answers shown. A link to Mahindra corporate is a separate category. |
| Factual accuracy | Answers passing all applicable checks divided by assessable answers. List inconclusive answers separately and flag any invented delivery promise. |

Show counts beside each rate by platform, language and date. A request containing “Bolero” cannot measure spontaneous discovery. A citation can still contain a mistake. Verify the cited passage against the [source comparison](competitors.md).

## From a visit to an outcome

Use [Search Console performance](https://support.google.com/webmasters/answer/7576553?hl=en) for page and query trends. When available, use the [generative AI report](https://support.google.com/webmasters/answer/16984139?hl=en) for Google AI Overviews and AI Mode clicks and impressions. Avoid adding those counts to overlapping search totals. Business Profile call-button taps are distinct from answered calls.

| Event | What must happen |
|---|---|
| Guide viewed → feature selected | An eligible visitor sees the assigned version. Record the feature choice only if one is made. |
| Quote requested → qualified | A submitted request becomes a unique, contactable new enquiry with permission to follow up, a city, model and purchase need confirmed by the adviser. Exclude tests, duplicates and existing orders. |
| Order help selected | Route to support. Count a successful handoff separately. Keep the booking reference outside analytics. |
| Quote → booking → delivery | Match permitted, pseudonymous records. Reconcile cancellations and pending orders before reporting delivered contribution. |

**Pilot design** · Randomly assign eligible new visitors once to a static comparison or the same comparison with the feature selector. Keep copy, price, routing and service identical. Exclude known booked customers before assignment and keep all assigned visitors in their original groups. Flag any later order-help requests as a routing check.

**Primary outcome** · Visitors with at least one qualified request within seven days divided by all eligible assigned visitors. The seven-day window is a proposed measurement rule. Compare groups only after each has the same observation time.

**Commercial check** · For enquiries opened in that window, sum contribution from vehicles delivered within 30 days of first enquiry, then divide by all assigned visitors. Allow up to 37 days after assignment for the complete read. Show cancellations, unresolved orders and any unmatched records alongside the result.

**Decision rule** · Set the smallest worthwhile improvement, sample requirement and acceptable harm limits using a real baseline before launch. Pause for a false price or delivery commitment. If requests rise but qualified enquiries or delivery contribution deteriorate, inspect the quote and sales handoff. Report an inconclusive test when the sample cannot distinguish a meaningful change.

---

[Back to the case](../README.md) · [Explore the evidence](../analysis/README.md)
