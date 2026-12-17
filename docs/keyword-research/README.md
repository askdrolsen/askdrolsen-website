# Keyword research for ad landing pages (December 17, 2026)

**Sources**
- Three Google Keyword Planner exports covering Dec 1, 2025 to Nov 30, 2026: about 3,300 search terms, for the area set in the planner.
- A screenshot of the Google Ads search terms report, Jan 1 to Dec 14, 2026. It shows the top 20 terms only.

The full keyword list, sorted by topic and intent, is in `keywords-2026-12.csv`.

**How to read the numbers**
- **Monthly searches are ranges, not counts.** Keyword Planner gives ranges to accounts with modest ad spend: 10–100, 100–1K or 1K–10K a month. The export writes these as 50, 500 and 5000.
- **Don't add up similar terms.** Google gives close spellings one shared number ("pelvic floor PT" = "pelvic floor physical therapy"), so adding them counts the same searches several times.
- **"Cost per click"** is Google's estimate of the bid needed to appear at the top of the page, low to high. What you actually pay is usually lower: the current ads average about $1.78 a click.
- **Intent** (in the CSV):

| Label | Meaning |
|---|---|
| local | "near me" or a city name |
| service | Looking for treatment |
| research | "What is", "side effects", "benefits" |
| product/DIY | Devices, machines, "at home" |
| other-city | Toronto, London and the like |

Only *local* and *service* terms are worth paying for.

## What the current ads are buying

The top 20 search terms: 314 clicks, about $558, an average of $1.78 a click.

- **About half the clicks and spend go to people who searched for the practice by name.** These are "oc integrative health" (126 clicks, $230), "oc integrative medicine", "dr olson chiropractor" and "dr greg olsen": 157 clicks, about $289.
  - These are cheap and can be worth keeping, because they stop other practices' ads from showing above yours.
  - But these people were already looking for you. They should land on the home page, not on a new-patient landing page.
- **About 6% goes to people searching for other practices:** "uci integrative health", "cohn health institute", "dr micah hamilton". Block these unless it's on purpose.
- **The rest is general chiropractic and integrative searches:**
  - "chiropractor near me": 45 clicks, $76
  - "integrative medicine orange county": 19 clicks
  - "chiropractor lake forest": 10 clicks
  - "south oc chiropractic", "oc chiropractor", "chiropractor irvine", "best chiropractor near me"
  - Spanish: "quiropráctico cerca de mi", 7 clicks
- **No search term is tied to anything specific Dr. Olsen treats or offers.** No condition (sciatica, neuropathy, pelvic floor) and no service (shockwave, spinal decompression) appears. Today's ads only reach people who already know what kind of practice they want.
- The screenshot doesn't show conversions (calls, bookings) per term, so we can't yet tell which terms bring patients.

## Landing page candidates, best first

| # | Landing page | What people search (a month) | Cost per click (top of page) | Why it fits | Watch out |
|---|---|---|---|---|---|
| 1 | **Pelvic floor therapy / bladder leaks (Gazelle chair)** | "pelvic floor physical therapy" and close variants: 1K–10K. "pelvic floor therapy": 100–1K. "pelvic floor therapy near me": 100–1K. "pelvic floor rehabilitation near me": 100–1K. "urinary incontinence treatment" and variants: 100–1K | $2–11; "near me" $3–22 | The largest demand for anything Dr. Olsen offers beyond general chiropractic. A distinctive treatment, and it already has a page. | **The biggest group says "physical therapy", and Gazelle isn't physical therapy.** The page and ads must say plainly what it is (a chair you sit in, fully clothed), never "PT". Lead with "pelvic floor therapy" and the incontinence terms; test the "physical therapy" terms separately and watch whether those clicks book. No patient photos (sensitive topic). |
| 2 | **Peripheral neuropathy (feet and legs)** | "peripheral neuropathy treatment", "treatment for neuropathy in feet", "diabetic peripheral neuropathy treatment", "nerve pain neuropathy": each 100–1K, many more at 10–100 | $0.50–6 | Cheap clicks. A long-running problem whose sufferers have often "tried everything", which matches the "still not feeling better" message. Already has a page. | Many neuropathy clinics advertise (Google rates competition high). Google and the FTC police health claims in ads, and "reverse" or "cure" promises are the kind to avoid: no outcome promises, and reviews quoted verbatim with "Individual results vary." |
| 3 | **Sciatica and back pain (chiropractic + spinal decompression)** | "sciatica treatment" and variants: 100–1K. "chiropractor for sciatica": 100–1K. "spinal decompression (therapy)": 100–1K, already in the account. "sciatic nerve pain relief": 100–1K | Sciatica $1–5; chiropractor for sciatica $3–13; decompression $1.40–6.50 | Core chiropractic work with strong reviews (the 10-year sciatica review). Links two pages that already exist (Chiropractic Care, Spinal Traction). | Say "spinal decompression" in the ad and on the page, since that's what people search; the page already explains it is the same as spinal traction. |
| 4 | **Heel pain / plantar fasciitis (shockwave)** | "plantar fasciitis treatment" and variants: 1K–10K. "shockwave therapy" / "ESWT": 100–1K | Plantar fasciitis $0.15–2.30 (very cheap); shockwave $1–9 | Plenty of searches and the cheapest clicks in the set, so it's a low-risk test. The Shockwave page already lists plantar fasciitis. | Many people searching "plantar fasciitis treatment" want home remedies, so expect many clicks without bookings. Don't bid on "soft wave": SoftWave is another company's device. |

**General "chiropractor in Lake Forest"** is still the biggest single pool: "chiropractor" 1K–10K and "chiropractic care near me" 1K–10K, at $4–19 a click. Today's ads already buy these. The $99 page at `/lp/new-patient/` was built for them; a different general page could replace it.

## Worth testing later

These are cheaper or smaller than the four above, and each already has a page on the site.

- **Vertigo / BPPV:** "vertigo treatment" and "bppv treatment", 100–1K each, $0.03–1.40 a click. Very cheap.
- **Functional medicine:** many variants at 100–1K, including "functional medicine orange county", $3–10 a click.
  - Many searches say "MD" or "doctor". Dr. Olsen is a D.C., so the page must say so.
  - Block "md".
- **Integrative medicine Orange County:** 100–1K, $1.40–7.40 a click. Already bought; it brings the second-most clicks among non-name searches.
- **Concussion:** "concussion treatment", 100–1K, under $5 a click. Some of these searches are for urgent care right after an injury.
- **Neurofeedback:** 100–1K, $2–8 a click; "near me" $14–35.
- **Carotid ultrasound:** 100–1K, $2.50–11 a click. Some searchers already have a doctor's order elsewhere.

## Not worth paying for (use as page content instead)

- **PEMF, laser therapy:** most searches are about buying a device or mat, or they're general research. People rarely search for these as a treatment near them.
- **Memory loss:** mostly research ("signs of", "in elderly"), often by family members.
- **Thyroid:** the large terms ask for an endocrinologist (a medical doctor), which would mislead.
- **Cranial facial release, BrainTap, chronic pain doctor:** only 10–100 a month each.
- **Auto accident:** tiny volume at $17–175 a click. Only worth it if the practice takes personal-injury cases.

## Terms to block (negative keywords)

- **Devices:** device, machine, mat, at home, for sale, buy, amazon, portable
- **Jobs and training:** school, course, certification, salary, jobs
- **Other cities:** toronto, vancouver, london, nyc, houston, chicago, australia
- **Other practices' names:** uci, cohn, micah hamilton
- **Other companies' devices:** softwave, bemer (unless you want people comparing devices)
- **Wrong kind of doctor:** md, endocrinologist
- **Already blocked:** acupuncture

## Answers so far (owner, Dec 17)

- **Campaign (update, Dec 17):** the owner plans standard Search campaigns for the landing pages, so each topic can have its own ad group, keywords, negative keywords and landing page. The current ads run as one Smart campaign, where every ad goes to one landing page. Pages for separate conditions need one Smart campaign each (each with its own budget, keyword themes and landing page), or a switch to a standard Search campaign.
- **Full search terms report with conversions:** not available from a Smart campaign.
- **Spanish:** nobody at the office speaks Spanish, so block Spanish terms (quiropráctico, cerca de mi).
- **Functional neurology:** most searches with "functional neurological" are about functional neurological disorder (FND), a separate medical diagnosis, not Dr. Olsen's functional neurology. Block "disorder" and "fnd" if functional neurology is advertised.

## Questions for the ads manager

1. **Which campaign type is running?** The report's heading ("Search terms report & keyword themes") is what Google's Smart campaigns show. A Smart campaign sends every ad to one landing page. Separate pages for pelvic floor, neuropathy and sciatica need either one Smart campaign each, or a standard Search campaign with one ad group per page.
2. **Which area was set in Keyword Planner?** For example: Lake Forest plus a radius, or all of Orange County.
3. **Can we get the full search terms report with conversions** (calls and bookings) for 2026, not only the top 20?
4. **Spanish:** "quiropráctico near me" gets 100–1K searches and the ads got 7 Spanish clicks. Does anyone at the office speak Spanish? If not, block Spanish terms.
5. **Should searches for the practice's name keep a budget,** and point at the home page?
