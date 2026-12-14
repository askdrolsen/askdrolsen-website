# Tracking, analytics and privacy: plain summary

What we worked out on Dec 14, 2026, in one place. Nothing here needs doing until launch. The detailed records are in `DECISIONS.md` (open questions table).

## The short version

- **The new site has no tracking right now.** No Google Analytics, no ads, no Facebook or Google pixels. Videos only load when someone presses play.
- **Three tools are fine to use:**
  1. **Cloudflare Web Analytics** for visit counts (cookie-free; switch it on when hosting is set up).
  2. **Adit call tracking**, once Adit confirms a few things (below).
  3. **Search Console**, which adds nothing to the site.
- **Two things to avoid:** Google Analytics (including Adit's "connect Google Analytics" option) and an accessibility "overlay" widget.
- **One thing needs fixing before launch:** Google Ads currently counts bookings through Google Analytics, so it needs a new way to count them.

## What the current site does

- Runs **Google Analytics 4** (`G-9674T05NMV`) and **Google reCAPTCHA** on every page.
- Does **not** run AdSense or AdRoll. Its privacy policy says it does, because it's a generic template.
- Google Ads counts bookings from a Google Analytics event called `booking_confirmed`.

## Why not Google Analytics

Google won't sign a BAA (business associate agreement) for Google Analytics. California health practices are being sued over tracking on their health pages, because a visit to a page like "Pelvic Floor Therapy" can reveal something about the visitor's health. That risk isn't worth it for what Google Analytics adds.

## Adit: what's OK and what isn't

The Adit snippet is fine. It's Adit's own code, under your Adit BAA. What we avoid is Adit's option to **connect Google Analytics**, because that brings Google Analytics back.

| Adit feature | Use it? |
| --- | --- |
| Call tracking with Dynamic Number Placement (shows a different number per source) | Yes, after Adit answers the questions below |
| Google Ads connection (reports calls and bookings to Google Ads) | Yes, the preferred way to count ad conversions |
| "Connect Google Analytics" for form and traffic tracking | No |

**Questions for Adit before adding the snippet:**
1. Does our BAA cover call tracking, Dynamic Number Placement and call recordings?
2. Does the snippet send any data to Google, Meta or others?
3. What cookie does it set, and for how long?
4. Does it keep (949) 859-5192 in the page code and only swap the number visitors see?
5. Does it update click-to-call (`tel:`) links too?
6. Are calls recorded, and what do callers hear? California requires telling them.

## Cloudflare and Adit together

They do different jobs, so we'd use both:
- **Cloudflare:** how many people visit, which pages they read, and where they came from.
- **Adit:** which sources bring calls and bookings.

## Google Ads (before launch)

- Today, Google Ads' main conversion is the Google Analytics event `booking_confirmed`. It will stop working when the new site goes live without Google Analytics.
- **Preferred fix:** Adit's Google Ads connection becomes the main conversion. Only "a call or booking happened" goes to Google, never the appointment type or condition.
- **Fallback:** the ads manager's new landing page and thank-you page, with Google's tag on those two pages only and Enhanced Conversions off.
- Set up and test the new conversion before launch, then switch it to primary on launch day.
- **Questions for the ads manager:**
  - Where does `booking_confirmed` fire today?
  - Can Adit's Google Ads connection be used?
  - What should the landing page say?

## Texts and emails to patients

- **Appointment and care messages** (reminders, "please fill out your forms") are **not marketing**. Giving your number when booking covers them.
- **Marketing texts** (specials, newsletters, "come back in") need a separate, unchecked consent box. Agreeing can't be required to get care.
- Adit or GoHighLevel will supply the required consent wording for forms. GoHighLevel needs its HIPAA plan and a signed BAA for anything with patient information.

## Legal pages (built)

- **Privacy Policy** (`/privacy/`): matches what the new site does. Before launch, have someone who handles compliance look it over. It already mentions cookie-free visit counts; update it if Adit's call tracking cookie is added.
- **Notice of Privacy Practices** (`/notice-of-privacy-practices/`): your HIPAA notice, word for word. It needs an effective date, and someday a refresh, because it still talks about billing insurance.
- **Accessibility** (`/accessibility/`): a statement and who to call for help. No overlay widget.
- **Privacy contact:** "our Privacy Officer", info@ocintegrativehealth.org (covered by your Google Workspace BAA) and (949) 859-5192.

## Launch checklist for this topic

- [ ] Adit answers the six questions; add the snippet and update the Privacy Policy's cookie line
- [ ] New Google Ads conversion set up and tested; switch to primary on launch day
- [ ] Turn on Cloudflare Web Analytics when hosting is connected
- [ ] Submit the new sitemap in Search Console
- [ ] Privacy Policy reviewed; Notice of Privacy Practices gets an effective date
