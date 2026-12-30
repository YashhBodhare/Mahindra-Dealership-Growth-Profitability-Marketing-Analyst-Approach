[Case study](../README.md)  /  [Document index](../INDEX.md)

# Organic social measurement and CRM attribution

**Which posts help a buyer make a decision the showroom can fulfil?** Count distinct new Bolero enquiries the team can qualify within seven days, then check whether those bookings reach handover by day 30. Keep every request for help with an existing order on the service record.

Yash Bodhare · Mumbai and Thane · Marketing measurement design · 29 December 2026  
The proposed pilot has no live results. The counting exercise below uses invented events to test the rules.

[Creative reference](../campaigns/social-creative.md) · [Reputation and response rules](../campaigns/listening.md) · [Paid search measurement](../campaigns/search-operations.md)

## Follow one visit through the showroom

A buyer watches the Instagram luggage demonstration and taps the link on the companion Story. The link identifies the Story. A post view alone cannot establish which customer later walked through the door.

**Example tracking fields for IG03**

`utm_source=instagram&utm_medium=social&utm_campaign=bolero_mumbai_thane_202701&utm_content=ig03_story_mr`

Use the same campaign and medium throughout the organic pilot. Use lowercase source, asset code, clickable placement and language. Append the fields to a tested, authorised public guide. The [portfolio prototype](../strategy/conversion.md) is for rehearsal.

| Channel | Measurable route | What to record separately |
|---|---|---|
| Instagram | Pair each main post with a Story link, such as `ig03_story_mr`. | Post reach and saves, then Story link taps and tagged arrivals. A generic profile link gets its own code. |
| Facebook | Use a tagged link in the post, such as `fb01_post_en`. | Link clicks and valid guide arrivals. Record boosts separately and exclude them from this pilot. |
| YouTube | Use `yt01_description_en` or `yt04_description_en` on the full video. Route YT02 and YT03 through YT01. | Compare engaged views among Shorts. A YT01 link visit alone cannot identify which Short helped. |

Check a mobile visit from each placement. Confirm the link preserves the selected language, city when supplied and tracking fields. Test redirects, duplicate submissions, permission withdrawal and the separate support path. Keep names, phone numbers, financial data, reference numbers and message text out of URLs and analytics.

[Campaign parameters](https://support.google.com/analytics/answer/10917952?hl=en) · [Instagram insights](https://srt.facebook.com/help/instagram/788388387972460/) · [YouTube engaged views](https://support.google.com/youtube/answer/10059070?hl=en) · [Analytics privacy guidance](https://support.google.com/analytics/answer/6366371?hl=en)

### One purchase opportunity, one source for reporting

**Accept** · A new enquiry requires a successful, distinct sales request in the customer relationship management system (CRM) or a connected sales conversation recorded there. A draft, comment, call tap, repeated request or booking complaint cannot open another lead. Send `generate_lead` once when permitted.

**Qualify** · By day seven from opening, an adviser confirms contactability, permission to follow up, serviceable location, model and purchase need. Record the time once and send `qualify_lead` where permitted. Keep unresolved requests visible in the accepted total.

**Credit** · For this pilot, check the seven days preceding acceptance, including an earlier click on the same day. Preserve the case’s paid reporting rule. A qualifying paid click takes precedence. Otherwise credit the most recent eligible tagged organic social visit within the pilot window. Log earlier social touches as assists. Count each opportunity only once in combined reporting.

**Handle gaps** · Retain the original source and last contact channel. Keep self-reported discovery and unlinked messages separate from verified link records. If a direct message becomes a valid new sales conversation without a tagged visit, report it as a separate native enquiry. Never assign a platform to a generic Digital record.

[Analytics event definitions](https://developers.google.com/analytics/devguides/collection/ga4/reference/events) · [Case source definitions](https://github.com/YashhBodhare/Mahindra-Dealership-Growth-Profitability-DA-Approach/blob/main/scenario/field_dictionary.csv)

## A counting exercise for the analyst

Start with ten fictional form receipts from the tagged visitor group. Two are retries, one belongs to an existing unbooked enquiry and one is an overdue booking request. The six remaining opportunities are distinct and have no paid overlap.

| Check | Practice result | Treatment |
|---|---|---|
| Reconcile all receipts | 10 = 2 retries + 1 existing + 1 support + 6 new | Keep one event per accepted opportunity and a separate support case. |
| Qualify by day seven | 4 of 6, or 66.7% | Retain both unqualified records in the denominator. |
| Review by day 30 | 2 bookings, 1 delivered and 1 cancelled | Count one completed delivery. Keep the cancellation visible. |

**What goes wrong if a complaint becomes a qualified lead?** The reported rate rises to 5 of 7, or 71.4%, even though the showroom has gained no new buyer. Reconcile the service case, reverse the duplicate sales credit and investigate the routing error before comparing posts.

## Decisions at the weekly review

| Decision | Measure | Action |
|---|---|---|
| Which topic should continue? | Count distinct qualified new enquiries by content ID and show the qualified share of all accepted new enquiries with a complete seven-day window. | If visits grow and qualified enquiries stall, check the promise, form and adviser response before creating another post. |
| Are buyers getting the promised help? | Count support cases misclassified as leads. Divide on-time private updates by all updates due, including missed ones. | Correct every misroute. Pause affected promotional content when a promised update is missed until the manager restores coverage. |
| Is the work commercially useful? | Sum verified contribution from orders delivered by day 30 and divide by all accepted new enquiries with 30 days observed. Show delivery and cancellation counts. | Check unmatched orders and finance records. Compare like-for-like topics only after the outcome window closes. |

Show both counts and rates. Display unavailable when the denominator is zero or missing. Unmatched financial records are unresolved. Count a verified non-delivery as zero delivered contribution within the window. Reconcile cost once per asset, including staff time, production, translation, creator fees and moderation.

**Timing in India** · Include tagged visits from 4–31 January 2027. Allow seven days for acceptance through 7 February, qualification through 14 February and the final 30-day outcome through 9 March. Each deadline runs from its own visit or enquiry. Late arrivals belong in a separate follow-up group. Compare posts at the same age and flag shortened tracking windows.

**Decision rule** · The first cycle establishes a baseline. For a repeated question, keep the factual answer, format, audience and destination constant and change the opening question in a comparable slot. Organic delivery varies by audience and time. Treat that comparison as directional. To estimate additional sales, use a separately designed controlled test and deduct incremental costs from incremental delivered contribution.

[Experiment and contribution model](experiments.md) · [Order recovery](../crm/routing.md) · [Marketing portfolio](../README.md)

---

[Back to the case](../README.md) · [Explore the evidence](../analysis/README.md)
