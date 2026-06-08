---
name: Shoba Rao website content sourcing
description: How content/links for the shoba-website artifact are sourced and a key no-fabrication rule
---

# Shoba Rao website content

- `artifacts/shoba-website/src/content.ts` is the single source of truth for all copy, links, and media URLs. Components are presentational; edit content there.
- All News & Events videos/posts/podcasts and Keynote detail (learning objectives + sample videos) are pulled from the real shobarao.com. Re-fetch from the live site rather than inventing entries.

## No-fabrication rule for events
The real shobarao.com Events page lists **no upcoming events**. The site therefore shows an honest empty state ("No upcoming events scheduled" + "Book Shoba to Speak" Calendly CTA), with `newsEvents.events` set to an empty typed array.
**Why:** This is a real person's professional site; earlier fabricated event dates/locations were rejected by the user.
**How to apply:** Do not add placeholder/illustrative events (or any other fabricated factual data) unless the user supplies real, verifiable details.

## Contact = Calendly, not email
Direct email display was removed everywhere; all "get in touch"/booking CTAs point to `content.global.calendlyUrl`. Do not reintroduce a mailto/email-copy contact method unless the user asks.
