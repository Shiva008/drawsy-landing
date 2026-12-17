# Blog editorial review, 17 December 2026

Baseline commit `0d24b25`. This review covers the five existing English articles. Titles, publication dates and paths stay in place. The earlier audit files describe older drafts. The engineering review credit was removed because it did not establish a review of the new copy.

## Outline review

Counts cover the content section array only. The first number in each pair is the number of headings ending in a question mark. The second is the total number of H2 and H3 headings. The table of contents, FAQs, calls to action and related links are excluded. These counts describe the edit and have no ranking weight.

| Article | Before | After | Editorial decision and next action |
| --- | ---: | ---: | --- |
| AI workspace vs. chat | 23/23 | 1/5 | A support team decides when to start a board and when to return to chat. Compare two orders with the actual payment evidence before sending a reply. |
| Context engineering | 17/25 | 1/10 | A developer can test the old caller and both pages. Keep six steps together and cover permission filtering, ties and offset errors. |
| Architecture to software | 12/20 | 0/6 | Trace a service change through a transaction and test the failure windows on either side of mail delivery. |
| Local agent | 15/23 | 0/5 | Verify the selected folder with a second, changed file before connecting a real project. Include failure recovery. |
| DRAW.md | 12/12 | 1/5 | Use the receipt worker from the tutorial to explain a different decision, when to update a diagram in code review. |

The old outline turned most supporting passages into separate questions. The revised outline keeps a question where it expresses a real choice. It groups evidence and caveats with the decision they qualify. The local setup example now uses a transparent PNG export to test a design requirement. Each post retains two follow-up FAQs. Their frequency in actual support conversations is unknown.

## Verification and limits

- W4, W5, W11 and W26. Read the outlines in order, merged overlapping passages and mapped the original IDs to the retained sections. Across the five articles the count changed from 79/103 to 3/31. The six-step promise still has six numbered subsections.
- W6, W7, W10, W18 and W21. Reviewed the openings and worked examples. Kept the older client, duplicate order investigation and worker handoff. Added ways to disprove conclusions. These are illustrative exercises, with no claim of measured product performance.
- P3, P4 and T8. Checked the production build at 390 and 1366 CSS pixels. All five pages had one H1, the expected outline and matching FAQ text in structured data. Checked 103 legacy IDs for uniqueness, one actual legacy jump per post, 19 internal destinations, Markdown headings, RSS inclusion and sitemap modification dates.
- Product evidence came from the Companion walkthrough, pricing page, system architecture page, site configuration, library routes and existing posts. No separate idea backlog was available. The posts serve different reader tasks and link to the existing guides instead of creating competing URLs.
- No first-hand installation or production checkout test was performed for this editorial review. F6 remains unverified for the software exercises. Search Console, support frequency, live AI citations and conversion data were unavailable. This review does not assign a full 62-check score or predict search performance.

## Sources

[Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) covers writing for readers in AI search. [Google's style guide](https://developers.google.com/style/headings) distinguishes task headings from conceptual headings. [Bing Webmaster](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) discusses clarity and citation visibility.

The relevant passages link directly to [PostgreSQL](https://www.postgresql.org/docs/current/queries-limit.html), [Anthropic](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents), [AWS](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html), [Codex CLI](https://learn.chatgpt.com/docs/codex/cli), [OpenCode](https://opencode.ai/docs/providers/) and [Markdown Architectural Decision Records](https://adr.github.io/madr/).
