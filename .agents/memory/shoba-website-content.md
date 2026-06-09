---
name: Shoba Rao website content sourcing
description: How content/links for the shoba-website artifact are sourced and a key no-fabrication rule
---

# Shoba Rao website content

- `artifacts/shoba-website/src/content.ts` is the single source of truth for all copy, links, and media URLs. Components are presentational; edit content there.
- All News & Events videos/podcasts and Keynote detail (learning objectives + sample videos) are pulled from the real shobarao.com. Re-fetch from the live site rather than inventing entries.

## Blog posts are migrated in-app (not external links)
Full blog-post content lives in `src/postsData.ts` (auto-generated), imported by content.ts as `newsEvents.posts`. Posts render at the wouter route `/posts/:slug` via `src/pages/post.tsx` (article HTML in a Tailwind `prose` container). Cards in NewsEvents link internally, NOT to shobarao.com.
**Source:** shobarao.com WordPress REST API — `https://shobarao.com/wp-json/wp/v2/posts?per_page=100&_embed=1` gives clean `content.rendered` HTML + featured media. The URL category prefixes (books/recipes/self-advocacy/etc.) are permalink structure only; everything is post type `post`.
**How to refresh:** re-fetch the API, decode entities, strip fixed `width`/`height` attrs + `…px` inline sizes (keeps media responsive), add `target=_blank rel=noopener` to external links, then regenerate `postsData.ts`. Content is rendered with `dangerouslySetInnerHTML`, so keep sanitization in the generator.
**Cross-page anchors:** Navbar/Footer in-page hash links are prefixed with `import.meta.env.BASE_URL` (e.g. `${BASE_URL}#about`) and use native `<a>` (not wouter `<Link>`) so they reliably scroll to home sections when navigating back from a `/posts/:slug` route.

## No-fabrication rule for events
The real shobarao.com Events page lists **no upcoming events**. The site therefore shows an honest empty state ("No upcoming events scheduled" + "Book Shoba to Speak" Calendly CTA), with `newsEvents.events` set to an empty typed array.
**Why:** This is a real person's professional site; earlier fabricated event dates/locations were rejected by the user.
**How to apply:** Do not add placeholder/illustrative events (or any other fabricated factual data) unless the user supplies real, verifiable details.

## Contact = Calendly, not email
Direct email display was removed everywhere; all "get in touch"/booking CTAs point to `content.global.calendlyUrl`. Do not reintroduce a mailto/email-copy contact method unless the user asks.
