# Prompt: two unique hero ideas for a page

Reusable prompt for exploring hero (top of page) ideas. Replace the `{…}` parts. First used for
Shockwave Therapy (Dec 16 2026): see `/concepts/shockwave-hero-a/` and `/concepts/shockwave-hero-b/`.

---

Design two genuinely different hero sections (the top of the page, from under the header to the
first content section) for the **{page name}** page of askdrolsen.com, the website of OC Integrative
Health (Dr. Greg Olsen, D.C., Lake Forest, CA, in practice since 1994).

**Who it's for.** People with {the page's condition or problem}, often after other care hasn't
worked. Many are tired, skeptical and older than average. In the first five seconds they need to
know: is this for me, who will treat me, can I trust them, and what's the first step.

**What the hero must keep**
- The H1 stays the service and city: "{H1 from the page's content file}" (search). Styling may vary.
- One primary action, "Schedule your $99 exam" (booking link), and "Call or text (949) 859-5192".
- Proof: ★★★★★ 5.0 · 129 Google reviews, and Dr. Greg Olsen, D.C. by name.
- Only facts from the repo: the page's file in `src/data/services/`, `src/data/site.ts`,
  `docs/dr-olsen-credentials.md`. No invented claims, numbers, outcomes or guarantees. Reviews
  quoted word for word with "Individual results vary."
- Real photos from `public/images/` only (no AI people, no patients on sensitive-topic pages).

**The look (clinical modern, brand colours)**
- Schibsted Grotesk; bold, tight headlines (700).
- Navy #133055, blue #007498 (buttons and links), logo green #009344 as an accent only (dots,
  checks, rules; never text or buttons), pale blue #e2f1f8, white.
- 12px button corners, 28px photo corners (or none, if the idea calls for edge-to-edge).

**What "unique" means here**
- Each idea is built around one clear idea that a person could name in a few words, and the two
  ideas are different from each other and from the current hero (headline left, photo right,
  quick facts below).
- Each must still feel calm: no more than about six things competing for attention above the
  fold. The owner finds busy heroes off-putting; fewer, bolder pieces beat many small ones.
- It must work at 360px wide (phones first) and at 1440px, with no sideways scroll, readable
  contrast (WCAG AA) and tap targets of at least 44px.

**Deliver for each idea**
1. A name and the idea in one sentence.
2. Why it fits these patients (one or two sentences).
3. A working build of the full page with the new hero (the rest of the page unchanged), checked
   at 360, 390 and 1440px.
4. What it gives up compared with the current hero.

Then say which of the two you'd choose for {page name} and why, in two or three sentences.
