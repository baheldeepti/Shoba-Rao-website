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

## Podcasts are also migrated in-app (same pattern)
Full podcast-episode content lives in `src/podcastsData.ts` (auto-generated), imported by content.ts as `newsEvents.podcasts`. Episodes render at the wouter route `/podcasts/:slug` via `src/pages/podcast.tsx`. NewsEvents podcast cards link internally, NOT to shobarao.com/podcast/...
**Source:** WordPress REST custom post type — `https://shobarao.com/wp-json/wp/v2/podcast?per_page=100&_embed=1` (6 episodes). Content is plain descriptions (no audio embeds/iframes/scripts in `content.rendered`). Same generator cleaning as posts (decode entities, strip fixed width/height, external links `target=_blank rel=noopener`).
**show/title/thumbnail are curated** (hand-split display values + elementor cropped thumbs) and merged with live WP html/date/excerpt/sourceUrl by slug; WP `title.rendered` is the combined "Show – Episode" string. Detail-page hero uses WP featured image (`image`), cards use cropped `thumbnail`. Display order is curated, not WP date order.

## Videos are also migrated in-app (with embedded players)
Full video talks live in `src/videosData.ts` (auto-generated), imported by content.ts as `newsEvents.videos`. They render at the wouter route `/videos/:slug` via `src/pages/video.tsx` with an in-page player. NewsEvents video cards link internally, NOT to shobarao.com/video/...
**Key difference vs posts/podcasts:** the WP REST `video` endpoint (`/wp-json/wp/v2/video?per_page=100&_embed=1`, 15 items) only returns text descriptions — the actual player is an Elementor embed NOT in `content.rendered`. So the player source must be **scraped from each live video page's HTML**: every page shares two site-wide "recent videos" YouTube IDs (`wP2Ab9DN-WA`=Marriage, `_dTt-2I_Zt4`=Toastmasters Bay-to-Bay) as chrome; the page's own video is the first non-recurring ID. Resolve/verify each ID→title via YouTube oEmbed (`https://www.youtube.com/oembed?url=...&format=json`). `new-normal-d101` is a **self-hosted .mp4** (Elementor `youtube_url` pointed at a `wp-content/uploads/.../*.mp4`), not YouTube.
**Data shape:** each video has optional `youtubeId` OR `mp4Url`; video.tsx branches: `youtubeId`→`youtube-nocookie` iframe, `mp4Url`→native `<video>`, else thumbnail. title/thumbnail curated; description html normalized.
**HTML cleanup gotcha:** WP description HTML carries YouTube redirect links (`youtube.com/redirect?...&amp;q=<encoded>`) and YouTube-app wrapper markup (`ytd-text-inline-expander`, `yt-core-*` spans). The generator must unwrap redirect links to the decoded `q=` target (watch for `&amp;` entities, not just `&`), strip class/id/dir/role attrs + inline spans, promote wrapper divs to `<p>`, and add target/rel to external anchors. Run a validation pass (fail on any `youtube.com/redirect`, residual noise, or external anchor missing target/rel) before writing the file.

## No-fabrication rule for events
The real shobarao.com Events page lists **no upcoming events**. The site therefore shows an honest empty state ("No upcoming events scheduled" + "Book Shoba to Speak" Calendly CTA), with `newsEvents.events` set to an empty typed array.
**Why:** This is a real person's professional site; earlier fabricated event dates/locations were rejected by the user.
**How to apply:** Do not add placeholder/illustrative events (or any other fabricated factual data) unless the user supplies real, verifiable details.

## No user-clickable links back to the original site
Migrated content must never link users back to shobarao.com. Only two external destinations are allowed: the Vani app link and the Amazon book-selling links.
**How to apply:** In the auto-generated data files (`postsData.ts`/`podcastsData.ts`/`videosData.ts`), the generator must unwrap any `<a href="...shobarao.com...">` anchor to plain text (or convert media anchors like a `.mp4` into an inline `<video controls>` embed). The "originally published on shobarao.com" credit blocks were removed from post/podcast/video detail pages.
**Exception:** inline image/media `src` URLs are media, not navigation. Re-add the unwrap step whenever content is regenerated.

## Images are localized (self-contained, not hotlinked)
All images referenced by `postsData.ts`/`videosData.ts`/`podcastsData.ts` (featured images, thumbnails, and embedded `<img>` in post HTML) are downloaded into `public/assets/migrated/<original-uploads-subpath>` and referenced by the root-relative path `/assets/migrated/...` (the `https://shobarao.com/wp-content/uploads/` prefix is rewritten to `/assets/migrated/`). ~45 images, ~8MB. Works because the artifact base path is `/`.
**Why:** site must not depend on the live shobarao.com for images (it could go down/change). User explicitly wanted independence from the main site.
**Exception — the 2 large `.mp4` videos stay hotlinked** (`HCPpanel-Stanford.mp4` ~34MB in a post; `New-Normal-D101.mp4` ~281MB as `videosData` `mp4Url`) — too large to commit. If full independence is needed, move these to object storage, not the repo.
**How to apply when regenerating data:** after generating, download every `shobarao.com/wp-content/uploads/...` image into `public/assets/migrated/` preserving subpath, rewrite the prefix to `/assets/migrated/`, then revert the 2 mp4 URLs back to absolute. `sourceUrl` fields keep their shobarao.com value (metadata only, never rendered as links).

## Keynotes are migrated in-app (detail pages, no modal)
Keynote detail lives in `content.ts` (`slug`, `benefitsHeading`, `benefits[]`, `video.slug`) and renders at `/keynotes/:slug` via `src/pages/keynote.tsx` (hero, sample video resolved from `videosData` by slug, learning objectives, conditional benefit cards, prev/next, Calendly "Book Shoba" CTA). `Keynotes.tsx` has NO modal — cards link internally via wouter `<Link>`.

## Contact = original's split-card email form (replica)
`Contact.tsx` is a faithful replica of shobarao.com's contact card: left = vintage parrots/lilies illustration (`attached_assets/generated_images/contact-parrots.png`), right = "Contact Shoba" + italic subtitle "Contact Shoba for more information or inquiries" + `mailto:` link to `content.global.email` (shoba@shobarao.com) + Name + Email fields + teal "Send" pill.
**Send is an honest `mailto:` compose** (opens the visitor's mail client prefilled) — NOT a fake/simulated success state. Do not reintroduce a fabricated "Message Sent!" confirmation; there is no backend submission.
**Why:** User asked for a visual replica of the original (which uses an email form), superseding the earlier Calendly-only contact decision. Booking CTAs elsewhere (events empty state, "Book Shoba") still use Calendly.

## Visual identity (replicates shobarao.com)
- Palette: navy `#234C74` (--secondary), teal `#74B8B9` (--primary AND --accent — kept equal), gray `#69727D`. NO gold. Section components hardcode these hexes inline; keep new work on the same three.
- Type: Helvetica/Arial system sans only. Both `--app-font-sans` and `--app-font-serif` point at the same sans stack, so existing `font-serif` heading classes render sans — do not re-add Fraunces/serif.
- Navbar: two tiers (black social bar + navy nav, ~116px tall). Transparent only over the dark homepage hero (`location === "/" && !scrolled`), solid navy on every other route/scroll state. `section[id] { scroll-margin-top: 116px }` keeps anchor jumps clear of the fixed header.
- Hero: dark full-bleed TEDx photo (`content.hero.image`) with left-dark gradient; white heading; SINGLE fully-rounded white "Learn More" pill → `#about` (matches original — the second "Get the Book" CTA was removed).
- Footer: black minimal replica — brand name + horizontal divider + social icons row (FB/Twitter/LinkedIn), then "Privacy Policy | Terms of Service" + copyright. Original's "Powered by ATOMWARE" vendor credit intentionally NOT copied.
- About: roles list (Advocacy Mentor, Author, Speaker, Survivor, Thriver, Techie) — NOT a fabricated academic credential card (an invented Stanford/M.S. card was removed).

## Hero is a two-layer composition (not a single photo)
The homepage hero exactly mirrors shobarao.com: a blurred TEDx TaftAvenue stage as the background (`content.hero.image`) plus a transparent PNG cutout of Shoba (teal blazer, standing) composited bottom-right (`content.hero.portrait`), with heading/bio/Learn-More copy on the left over a left-to-right dark gradient.
**Where the assets came from:** the original Elementor homepage CSS (`/wp-content/uploads/elementor/css/post-2.css`) references the blurred stage bg `2025/02/Shoba-2-Background-2.png`; the cutout is an `<img>` in the home HTML named `2024/06/Shoba-Rao-Author-My-Race-Against-Death<ZWSP>.png` (filename contains a U+200B zero-width char — must percent-encode to download). Saved locally as `attached_assets/shoba-tedx-stage-bg.png` and `attached_assets/shoba-hero-cutout.png`, imported via the `@assets` alias.
**Responsive rule:** cutout is `hidden md:block` so it never overlaps the text on mobile; text column gets right padding at md to clear the figure.
