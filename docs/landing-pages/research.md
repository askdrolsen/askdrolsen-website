> Research by a Claude subagent, December 17, 2026. Some sources were only reachable through search results (support.google.com, hhs.gov, wordstream.com): check the live Google policy pages before launch, and have a healthcare attorney review the compliance section. Where this differs from DECISIONS.md (for example, ad tracking: the project prefers Adit's Google Ads connection with no Google script on our pages), the project decision wins until changed.

# What makes a good medical landing page for Google Ads traffic

Research notes for OC Integrative Health's three planned ad landing pages (chiropractic + functional medicine, pelvic floor / bladder leaks, peripheral neuropathy). Compiled 17 December 2026.

**How to read this.** Each point is tagged:

- **[Strong]**: from the rule-maker (Google, FTC, HHS, W3C, a court) or from solid research (NN/g eye-tracking, Baymard usability testing).
- **[Moderate]**: large vendor datasets (Unbounce, WordStream/LocaliQ). Useful, but the vendors sell the product, and the methods are only partly published.
- **[Weak / opinion]**: small surveys, case studies, rules of thumb, or my own judgment.

**Research limits.** In this session, direct page fetches were blocked for support.google.com, hhs.gov and wordstream.com. Everything below comes from web search results, which index and quote those pages, so each claim still has its source URL. Before launch, confirm the exact wording on the live Google policy pages. This is not legal advice. Have a healthcare attorney check the compliance section, especially the parts about tracking and testimonials.

---

## The 10 most important rules

1. **Each ad group gets its own page, and the headline repeats the search.** Someone who searches "bladder leaks treatment" should land on a headline about bladder leaks, not on a general clinic homepage. Google says to "choose a landing page that closely matches your ad text and keyword themes" and to "mirror the call-to-action in your ad." [Strong]
2. **Show the important things in the first phone screen.** That means what the page is about, who it is for, the $99 offer, where the clinic is, and a tap-to-call button. In NN/g's eye-tracking, about 57% of viewing time went to the first screen and 74% to the first two. [Strong]
3. **Make phone the main action on mobile, and put booking right beside it.** About half to two-thirds of patients still say they prefer to book by phone. Younger patients and after-hours visitors use online booking. Offer Call and Book; the text and form options can sit lower on the page. [Moderate]
4. **Keep the form to three fields (name, phone, email) and never ask about symptoms.** Fewer fields usually means more leads. Leaving out health questions also keeps the form out of the most sensitive privacy territory. [Strong for privacy, Moderate for conversion]
5. **Put Dr. Olsen's name, face and credentials on the page.** That means a real photo, "D.C.", his training as it is written in the credentials file, and "in practice since 1994." Google's quality guidelines rate health pages with no information about who is behind them as lowest quality. Trust is the core of E-E-A-T. [Strong]
6. **No promises.** Avoid "cure", "reverse", "fix", "guaranteed" and "100%". Google's "unreliable claims" policy and the FTC's health-claim guidance both apply. The FTC expects health benefit claims to be backed by competent and reliable scientific evidence, generally human clinical trials. [Strong]
7. **Use only genuine, verbatim reviews, choose them with care, and label them.** The FTC rule on fake reviews has been in force since 21 Oct 2024, with penalties of up to about $53,000 per violation. Under the FTC Endorsement Guides, a testimonial implies typical results, and "results not typical" wording does not fix a misleading one. Prefer reviews about the experience (he listened, it was explained clearly, the staff were kind) over dramatic outcome stories, and add "Individual results vary." [Strong]
8. **Show the price and what it includes.** Say "$99 new-patient consultation and exam", list what is included, and say plainly how insurance works. California law requires that the price of each advertised service be clearly identifiable. [Strong for the legal point, Moderate for conversion]
9. **No ad or analytics pixels that can tie a visitor to a health condition.** The HHS tracking guidance was partly struck down in June 2024. The FTC (GoodRx, BetterHelp) and the California CMIA/CIPA class-action wave still make this risky. Prefer Google's own call and conversion tracking with generic page names, and keep tags off the form and booking pages. [Strong]
10. **Fast, accessible and mobile-first.** Aim for LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1. Use tap targets of at least 24 px (bigger is better), text contrast of at least 4.5:1, and visible form labels. Google can disapprove ads for slow or broken pages, and ADA website lawsuits rose 27% in 2025. [Strong]

---

## 1. Structure and section order

### What the evidence says

- **The first screen matters most, but people do scroll.** NN/g's 2018 eye-tracking study (130,000+ fixations, 120 people) found about 57% of viewing time above the fold and about 74% in the first two screenfuls. People "rarely go beyond the third screenful." [Strong] https://www.nngroup.com/articles/scrolling-and-attention/
- **Message match.** Google's Smart campaign guidance says to pick a landing page that "closely matches your ad text and keyword themes" and to "mirror the call-to-action in your ad." It also says to put a "clear way for your customers to contact you, front and center." [Strong] https://support.google.com/google-ads/answer/11776459
- **Separate campaigns per service.** Google suggests at most 7–10 keyword themes per Smart campaign, with separate campaigns for different services. That fits the three-page plan. [Strong] https://support.google.com/google-ads/answer/9263830 and https://support.google.com/google-ads/answer/7652939
- **Short, plain copy converts better on average.** Unbounce's benchmark analyses (machine-learning studies of thousands of pages) found that copy at a 5th–7th grade reading level beat professional-level copy in most industries. In SaaS the difference was 12.9% vs 2.1%. The best word counts are usually about 250–725. [Moderate: vendor data, not healthcare-specific, a few years old] https://unbounce.com/conversion-benchmark-report/saas-conversion-rate/ and https://unbounce.com/landing-pages/marketers-behind-the-scenes-for-2020/
- **Who is behind the page.** Google's rater guidelines say YMYL (health) pages with "absolutely no information about the website or content creator should be rated Lowest." [Strong] https://static.googleusercontent.com/media/guidelines.raterhub.com/en//searchqualityevaluatorguidelines.pdf

### Recommended order (mobile first)

This is my synthesis of the sources above plus standard practice [Moderate / opinion]:

1. **Slim header.** Logo, phone number as a tap link, and no full site menu. Each extra link is a way to leave the page, and Google lists "the number of links on the page" as part of landing page experience. https://support.google.com/adwords/answer/1659694
2. **Hero (first phone screen):**
   - A headline that echoes the search, e.g. "Bladder leaks? A non-invasive, chair-based treatment in Lake Forest."
   - One line on who it is for and what the visit is.
   - The offer: "$99 new-patient consultation and exam."
   - Call and Book buttons.
   - One trust line, e.g. "Dr. Greg Olsen, D.C. · in practice since 1994 · Lake Forest" plus the star rating if it is genuine and current.
   - A real photo of Dr. Olsen or the clinic. No stock "patient in pain" images and no patient photos.
3. **"Is this you?"** A short, plain description of the problem in the visitor's words. No diagnosis, no promises.
4. **How we approach it / what the treatment is.** Explain it plainly, including what it is not (e.g. "not physical therapy").
5. **What happens at your first visit.** Three or four numbered steps, with how long it takes, what to bring and what it costs. This lowers anxiety, which is a major barrier for health services. [Weak / opinion, widely recommended]
6. **About Dr. Olsen.** Photo, D.C., the training names exactly as written in `docs/dr-olsen-credentials.md`, years in practice, and a short personal note or video from `src/data/videos.json`.
7. **Reviews.** Verbatim quotes with the source (e.g. "Google review"), first name or initials only with permission, and "Individual results vary."
8. **Price and insurance.** What the $99 covers, how payment works, and what happens after the exam (no pressure to commit).
9. **FAQ** (4–6 questions). Does it hurt? How many visits? Do you take insurance? Is it covered by HSA/FSA (only if true)? Where do I park?
10. **Final call to action.** Repeat Call / Book / Text, and add the 3-field form.
11. **Footer.** Address, map link, hours, privacy notice link, and the non-discrimination / accessibility contact.

### What is different on mobile

- About 83% of landing page traffic in Unbounce's 2024 dataset came from mobile (82.9%), yet desktop converted slightly better overall (12.1% vs 11.2%). In professional services the gap was larger (11.6% vs 8.3%). Mobile pages have room to improve. [Moderate] https://www.prnewswire.com/news-releases/unbounces-2024-conversion-benchmark-report-proves-that-attention-spans-are-declining-and-so-are-conversion-rates-302239407.html and https://unbounce.com/conversion-benchmark-report/professional-services-conversion-rate/
- On a phone the hero has to fit about 600–700 px of height. Put the headline, offer and Call button there, and move the photo below or make it small.
- Use accordions for the FAQ. NN/g supports accordions on mobile for secondary content. https://www.nngroup.com/articles/mobile-accordions/
- Phone numbers must be `tel:` links, and the text option an `sms:` link.

---

## 2. Calls to action (CTAs)

### Phone vs online booking vs form vs text

- **Phone is still the most preferred channel.** Phreesia (≈14,000 patients): 65% prefer phone, 18% online, 15% in person. Kyruus (1,000 patients): 62% phone, 16% provider website. Becker's: "half of patients" prefer phone. The survey dates are not clearly stated and some are older than 2023. [Moderate / weak on recency] https://www.beckershospitalreview.com/innovation/why-patients-dont-use-online-scheduling and https://www.techtarget.com/patientengagement/news/366584744/Online-Appointment-Scheduling-Falls-Short-Dissuades-Care-Access-for-61
- **Online booking captures after-hours demand.** Zocdoc reports about 42% of its bookings happen when offices are closed. [Moderate: vendor data] https://www.techtarget.com/PatientEngagement/news/366617196/Zocdoc-Timeliness-is-key-patient-self-scheduling-preference
- **Smart campaigns favour calls.** With the "Get more calls" goal, ads show a call button. Google can count calls from the website once its forwarding-number snippet is installed (the number on the page must match exactly). [Strong] https://support.google.com/google-ads/answer/6095883 and https://support.google.com/google-ads/answer/7652858

**Recommendation** [opinion based on the above]:

- Primary on mobile: **Call** (it fits patient preference and Smart campaign goals).
- Secondary: **Book online**.
- Tertiary, lower on the page: **Text us** and the **3-field form** (for people who can't talk at work).
- Use the same few action labels all the way down the page, so there is one offer and one decision. Repeat the CTA after the hero, after "first visit", after reviews and at the end.

### Sticky call bar

- NN/g: sticky elements should be small, opaque, high-contrast and not animated, and must not cover content. Partially persistent bars (they reappear when the visitor scrolls up) are common on mobile. [Strong for design rules] https://www.nngroup.com/articles/sticky-headers/
- A bottom sticky bar on mobile with two buttons (Call · Book) is common practice. I found no independent controlled study of its conversion effect. [Weak / opinion] Keep it under about 64 px tall, make sure it never hides the form's submit button or a cookie or privacy notice, and use buttons at least 44–48 px tall (WCAG 2.2's minimum is 24 px).

### Form length and design

- Baymard (large-scale usability testing, e-commerce): most sites can cut the number of fields shown by 20–60%. The total number of fields matters more than the number of steps. [Strong for the principle; the context is checkout] https://baymard.com/blog/checkout-flow-average-form-fields
- Lead-gen evidence is mixed. CXL's review says reducing fields "is usually effective" but "far from being an absolute truth." One test found that making the phone field optional nearly doubled leads. HubSpot's common guidance is 3–7 fields. [Weak / moderate] https://cxl.com/blog/reduce-form-fields/
- NN/g form rules [Strong]:
  - Visible labels above the fields; don't use placeholder text as the label.
  - Single column.
  - The right mobile keyboard for each field (`type="tel"`, `type="email"`).
  - No autocorrect on names or emails.
  - Mark which fields are required.

  https://www.nngroup.com/articles/web-form-design/ , https://www.nngroup.com/articles/form-design-placeholders/ , https://www.nngroup.com/articles/mobile-input-checklist/
- **For this clinic:** name, phone and email only (as planned). Add "Best time to call" only if it's needed. Don't add a "reason for visit" box: it adds friction and invites health information. Put a one-line privacy note under the button, e.g. "We'll only use this to contact you about your appointment. Please don't include health details."

---

## 3. Trust and credibility

- **E-E-A-T and YMYL.** Google's rater guidelines call Trust "the most important member" of E-E-A-T. Health pages must be accurate and consistent with expert consensus, and anonymous health pages are rated Lowest. E-E-A-T is not a direct ranking factor, and it is not an Ads Quality Score factor, but it describes what Google wants health pages to look like. [Strong] https://static.googleusercontent.com/media/guidelines.raterhub.com/en//searchqualityevaluatorguidelines.pdf and https://searchengineland.com/guide/ymyl
- **Real photos.** NN/g found that organisations that came across as authentic used "realistic photography." A 2019 JMIR study found a physician's profile photo raised patients' "affective trust," which in turn influenced which physician they chose. That study used a Chinese app and a small eye-tracking sample. [Moderate] https://www.nngroup.com/articles/about-us-information-on-websites/ and https://mhealth.jmir.org/2019/10/e15544
- **Reviews matter to patients.** A 2025 rater8 survey (about 1,000 US patients) found 84% check online reviews before choosing a new provider, and about half read 6 or more. This is a vendor survey. [Moderate / weak] https://rater8.com/the-next-evolution-of-patient-choice-2025-report/ and https://www.medicaleconomics.com/view/patients-trust-online-reviews-but-they-don-t-leave-them
- **Curated reviews make people wary.** NN/g: users "remained leery" about whether a company was showing only its best reviews. Link to the full Google reviews profile so visitors can see everything. [Moderate] https://www.nngroup.com/articles/commitment-levels/
- **Pricing transparency.** Patients consistently say they want to know costs in advance. Accenture (2017): 91% want out-of-pocket estimates. TransUnion (via HFMA, updated 2025): only 53% say they get clear costs up front. The data is older or loosely dated. [Moderate / weak on recency] https://www.hfma.org/finance-and-business-strategy/consumerism/transunion-survey-on-consumerism-healthcare-consumers-want-to/ A clear "$99, here is what's included" is both a trust signal and a legal requirement in California (see section 5).
- **Privacy notes.** A short reassurance next to the form ("Secure. We don't share your information with advertisers.") answers a real worry. Only say it if it is literally true of the page's tags. A false privacy promise was central to the FTC's GoodRx case. [Strong for the legal point] https://www.ftc.gov/news-events/news/press-releases/2023/02/ftc-enforcement-action-bar-goodrx-sharing-consumers-sensitive-health-info-advertising
- **Credentials accuracy.** Use the exact training names from `docs/dr-olsen-credentials.md`, and say "certified" only where it is a certification. Overstating credentials would break both the FTC's deception standard and California's advertising rules (B&P 17500 via 16 CCR 317(p)). https://regulations.justia.com/states/california/title-16/division-4/article-2/section-317/

---

## 4. Google Ads specifics

### Landing page experience and Quality Score

- Google says landing page experience reflects "the usefulness and relevance of information provided on the page, ease of navigation for the user, the number of links on the page, and the expectations that users have based on the clicked ad." It is one of the three Quality Score parts, with expected CTR and ad relevance. [Strong] https://support.google.com/adwords/answer/1659694 and https://support.google.com/google-ads/answer/6238826
- Google's practical advice:
  - Match the page to the ad and keywords.
  - Give useful, original information.
  - Be transparent about your business.
  - Make it easy to take the action.
  - Make it mobile-friendly and fast.

  https://support.google.com/google-ads/answer/6238826 [Strong]

### Destination requirements (policy, not just quality)

- Ads can be disapproved when the page is broken, returns errors to Google's crawler, is hard to navigate, doesn't load quickly on common browsers and devices, or mismatches the ad's display URL. Pop-ups that imitate system warnings or block the page also count. [Strong] https://support.google.com/adspolicy/answer/6368661 , https://support.google.com/adspolicy/answer/16427615 , https://support.google.com/adspolicy/answer/16428223
- No login walls: "a login requirement… will prevent your ads from serving." [Strong] https://support.google.com/google-ads/answer/11776459

### Page speed and Core Web Vitals

- The "good" thresholds, measured at the 75th percentile of real visits:

  | Measure | Good | Poor |
  |---|---|---|
  | **LCP** (main content appears) | ≤ 2.5 s | > 4 s |
  | **INP** (responds to taps) | ≤ 200 ms | > 500 ms |
  | **CLS** (layout doesn't jump) | ≤ 0.1 | > 0.25 |

  [Strong] https://web.dev/articles/vitals and https://developers.google.com/search/docs/appearance/core-web-vitals
- Speed and bounce: Google/SOASTA (2017) found bounce probability rises 32% as mobile load time goes from 1 s to 3 s, and 90% from 1 s to 5 s. [Moderate: older, but widely cited and from Google] https://www.thinkwithgoogle.com/_qs/documents/39/mobile-page-speed-load-time.pdf
- **For this site:** an Astro static site on Cloudflare Pages is a strong starting point. The usual things that slow pages down are a large hero image (serve WebP, sized, and preloaded), web fonts, an embedded YouTube player (load it only when tapped) and the booking widget (link out or load it only when tapped).

### Healthcare and claims policies

- **Unreliable claims (misrepresentation).** Banned or restricted: "miracle cures," unproven cures for incurable conditions, and promises of results that are "improbable or cannot be guaranteed." Testimonials that claim specific results need a visible disclaimer that results vary. [Strong] https://support.google.com/adspolicy/answer/15936857 and https://support.google.com/adspolicy/answer/6020955
- **Speculative and experimental treatments** (e.g. stem cells, biohacking) are banned from promotion. Avoid language that makes any service sound experimental. [Strong] https://support.google.com/adspolicy/answer/15596627
- **Unapproved substances.** If the functional medicine page mentions supplements, don't imply they prevent, cure or treat a disease. [Strong] https://support.google.com/adspolicy/answer/15595718 and https://support.google.com/adspolicy/answer/176031
- **Health in personalised ads.** Health is a sensitive category, so you can't target or remarket to people based on health interests. Custom audiences that point to sensitive landing pages are restricted. Smart campaigns don't use remarketing lists, so this mainly means: don't plan a remarketing strategy for the bladder or neuropathy pages. [Strong] https://support.google.com/adspolicy/answer/16701855
- **Pelvic floor device.** If the chair is an FDA-cleared device, describe what it does in line with its cleared indication and don't stretch it. The FTC's evidence standard applies (section 5). [Opinion based on the FTC guidance]

### Smart campaign specifics

- A linked Google Business Profile is required. The Business Profile can even serve as the landing page, but a dedicated page gives you more control. [Strong] https://support.google.com/google-ads/answer/11776459
- Use 7–10 keyword themes per campaign, write 3 ad versions, and use one campaign per service. [Strong] https://support.google.com/google-ads/answer/9263830 , https://support.google.com/google-ads/answer/7652939
- Call tracking needs the Google tag and phone snippet, placed **directly in the page HTML** (not via Google Tag Manager) for domain verification. The number has to match the page exactly. [Strong] https://support.google.com/google-ads/answer/6095883
- **Heads-up:** Google is winding down Smart campaigns in favour of Performance Max. New Smart campaigns could no longer be created through the Google Ads API from 3 Aug 2026. Existing campaigns keep running. It is unclear whether, or until when, new Smart campaigns can still be created in the regular interface. Build pages that work for any campaign type. [Moderate: trade press] https://searchengineland.com/google-ads-api-to-stop-supporting-new-smart-campaign-creation-480999 and https://searchengineland.com/google-phases-out-smart-campaigns-in-favor-of-performance-max-444794

---

## 5. Legal and compliance pitfalls

### FTC: health claims

- The FTC's *Health Products Compliance Guidance* (Dec 2022) says health benefit claims need "competent and reliable scientific evidence." It generally means randomized, controlled human clinical trials, and quality matters more than the number of studies. Animal and lab studies, and "traditional use," don't substantiate claims. It applies to services and devices as well as products. It is guidance, not binding law, but it is how the FTC will judge claims. [Strong] https://www.ftc.gov/business-guidance/resources/health-products-compliance-guidance
- **Practical wording:**
  - Describe what you do and who it's for: "a non-invasive treatment for people dealing with bladder leaks."
  - Don't claim outcomes: not "stop bladder leaks" or "reverse neuropathy."
  - If you cite a study, it must be about the same treatment and patients, and accurately summarised.
- Enforcement example: Arizona's Attorney General obtained a $115,000 judgment against a company selling light pads with peripheral neuropathy claims and a "100% money-back guarantee." [Moderate: state AG press release] https://www.azag.gov/press-release/ag-brnovich-reaches-115000-settlement-co-founder-diy-neurocare-america

### FTC: testimonials and reviews

- **Endorsement Guides (revised July 2023, 16 CFR 255).** A testimonial about a key benefit is read as what patients "will generally achieve." If you can't back that up, you must disclose the generally expected results. "Results not typical" disclaimers are not enough, and the disclosure must change the overall impression. [Strong] https://www.federalregister.gov/documents/2023/07/26/2023-14795/guides-concerning-the-use-of-endorsements-and-testimonials-in-advertising and https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking
  - **What this means here:** "Individual results vary." is good practice and helps with Google's policy. It does **not** by itself make a dramatic outcome testimonial safe. Choose reviews about the experience and the care, or mild, specific ones.
- **Consumer Reviews and Testimonials Rule (16 CFR 465), effective 21 Oct 2024.** [Strong] https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers and https://www.federalregister.gov/documents/2024/08/22/2024-18519/trade-regulation-rule-on-the-use-of-consumer-reviews-and-testimonials It bans:
  - fake or AI-generated reviews;
  - buying reviews, or giving incentives conditioned on positive sentiment;
  - undisclosed reviews by staff or family that managers asked for;
  - suppressing negative reviews through threats;
  - implying the reviews you show are all of your reviews when negatives were hidden.

  Civil penalties can reach about $53,088 per violation (2025 figure). The FTC sent warning letters to 10 companies in Dec 2025. https://www.ftc.gov/news-events/news/press-releases/2025/12/ftc-warns-10-companies-about-possible-violations-agencys-new-consumer-review-rule
  - **For this clinic:** asking all patients for honest reviews is fine. Offering a discount only for 5-star reviews is not. Don't have staff post reviews.
- **Patient permission** [Weak / opinion, common compliance advice]: before putting a patient's review on your own page, especially with a name and a sensitive condition such as bladder leaks, get written permission. A HIPAA covered entity using patient information in marketing generally needs a HIPAA authorization. Confirm with counsel.

### HIPAA and tracking technologies

- **Background.** HHS OCR's bulletin (Dec 2022, revised Mar 2024) said tracking tools on health websites can disclose PHI to vendors like Google or Meta, and need a business associate agreement (BAA) or patient authorization.
- **The court ruling.** On 20 June 2024, in *American Hospital Association v. Becerra* (N.D. Tex.), the court **vacated** the part saying that a visitor's IP address plus a visit to an **unauthenticated** public page about a specific condition counts as protected health information (the "proscribed combination"). HHS did **not** appeal (Aug 2024). [Strong] https://www.aha.org/news/headline/2024-08-29-hhs-will-not-appeal-aha-court-victory-online-tracking-case and https://www.hklaw.com/en/insights/publications/2024/06/american-hospital-assn-v-becerra-are-tracking-tools-ok-again
- **What still stands.** Guidance about **authenticated** pages (patient portals, logged-in booking) and the rest of the bulletin remains. The court didn't decide whether IP addresses are ever identifiable, and HHS could re-issue the rule through formal rulemaking. [Strong] https://www.ropesgray.com/en/insights/alerts/2024/06/federal-judge-vacates-key-points-of-hhs-ocr-hipaa-online-tracking-technology-guidance and https://www.dlapiper.com/en/insights/publications/2024/06/court-vacates-ocrs-unlawful-expansion-of-hipaa
- **Google Analytics.** Google does not sign BAAs for Google Analytics. It tells HIPAA entities not to use it where it could receive PHI and to keep it off authenticated pages. [Strong] https://support.google.com/analytics/answer/13297105
- **Is the clinic a HIPAA "covered entity" at all?** A provider is covered only if it sends health information electronically in standard transactions (e.g. insurance claims). A purely cash-pay clinic may not be. If it isn't, the FTC Act, the FTC Health Breach Notification Rule and California law still apply, so the practical rules below don't change. Ask counsel. https://www.hhs.gov/hipaa/for-professionals/covered-entities/index.html
- **FTC enforcement on health data and ad platforms.** These cases apply regardless of HIPAA:
  - **GoodRx (2023):** $1.5M penalty, plus a ban on sharing health data for advertising.
  - **BetterHelp and Premom (2023).**
  - **Health Breach Notification Rule (updated Apr 2024):** treats unauthorized sharing with ad platforms as a "breach."

  [Strong] https://www.ftc.gov/news-events/news/press-releases/2023/02/ftc-enforcement-action-bar-goodrx-sharing-consumers-sensitive-health-info-advertising , https://www.ftc.gov/news-events/news/press-releases/2024/04/ftc-finalizes-changes-health-breach-notification-rule , https://www.ftc.gov/news-events/news/press-releases/2023/07/ftc-hhs-warn-hospital-systems-telehealth-providers-about-privacy-security-risks-online-tracking

### California: CMIA, CIPA, CCPA

- **CMIA and CIPA class actions.** California's Confidentiality of Medical Information Act and the wiretap statute (CIPA) are the basis of many pixel lawsuits against health providers.
  - 2025 rulings mostly favoured defendants, e.g. *Cole v. Quest Diagnostics* (3d Cir., Nov 2025) and Eating Recovery Center (N.D. Cal., Oct 2025).
  - Some cases survived or were certified as class actions.
  - A bill to narrow CIPA (SB 690) failed in 2025.

  The lawsuits remain expensive to defend even when you win. [Moderate: law-firm summaries] https://www.insideprivacy.com/litigation-2/third-circuit-affirms-dismissal-of-cipa-and-cmia-claims/ , https://calawyers.org/privacy-law/cipa-in-2025-lawsuits-up-patience-down-and-change-overdue/ , https://www.insideclassactions.com/2026/01/27/2025-website-wiretapping-roundup/
- **CCPA.** It applies mainly to businesses with more than $26.625M annual revenue (2025 threshold), or that buy, sell or share the personal information of 100,000 or more consumers, or that make 50% or more of revenue from selling or sharing it. A one-doctor clinic is very likely below these thresholds. HIPAA-covered PHI is exempt, but only that data. [Strong] https://www.cppa.ca.gov/regulations/cpi_adjustment.html
- **California healing-arts advertising.**
  - B&P Code §651 bans false or misleading healing-arts advertising and requires that, in price advertising, "the price for each product or service shall be clearly identifiable."
  - B&P §17500 (false advertising) is enforced against chiropractors through 16 CCR §317(p).
  - 16 CCR §311 is the Board of Chiropractic Examiners' advertising rule.

  Check the current texts. [Strong, but I could not read the current §311 text] https://law.justia.com/codes/california/code-bpc/division-2/chapter-1/article-6/section-651/ , https://regulations.justia.com/states/california/title-16/division-4/article-2/section-311/ , https://www.chiro.ca.gov/laws_regs/regulations.pdf

**Practical tracking setup** [opinion, conservative reading of the above]:

- Use Google Ads' own call tracking. It records that a call happened and how long it lasted, not what was said.
- Count a "booking click" or "form sent" as a conversion. Name the thank-you page generically (`/thank-you/`, not `/neuropathy-thank-you/`).
- Don't fire tags on the booking or form pages. Don't use Enhanced Conversions (they send hashed email or phone). Install no Meta, TikTok or similar pixels.
- Load the HIPAA-covered form provider's form in a way that keeps its contents away from Google's tag.
- Write a privacy notice that accurately describes the tags you use.

### Accessibility (WCAG)

- No final ADA Title III technical rule exists for private businesses. Courts and settlements treat **WCAG 2.1 AA** as the benchmark (WCAG 2.2 is current). Federal ADA web lawsuits numbered 3,117 in 2025, up 27% (Seyfarth Shaw data via Level Access). California's Unruh Act also lets plaintiffs seek damages. [Moderate / Strong] https://businesslawtoday.org/2025/08/digital-accessibility-under-title-iii-of-the-ada-recent-developments-and-risk-mitigation-best-practices/ , https://www.levelaccess.com/ada-compliance-why-does-the-definition-of-compliant-seem-to-change/
- **Basics** [Strong] https://www.w3.org/TR/WCAG22/ , https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html , https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html :
  - text contrast of at least 4.5:1 (3:1 for large text);
  - tap targets of at least 24×24 CSS px;
  - visible form labels, and errors described in text (3.3.1, 3.3.2);
  - alt text for images and captions for videos;
  - works with keyboard and zoom;
  - no content that only appears on hover.

### Texting

- HIPAA: appointment reminders are allowed without authorization. Keep texts free of health details unless the patient has agreed. https://www.hhs.gov/hipaa/for-professionals/faq/286/are-appointment-reminders-allowed-under-hipaa-without-authorization/index.html
- TCPA: the FCC's healthcare exemption covers non-marketing messages only (at most 1 per day and 3 per week, free to the recipient). Marketing texts need prior express written consent. When a patient texts first, replying to them is a normal conversation. Business texting numbers also need carrier (10DLC) registration, which I did not research here. [Strong] https://docs.fcc.gov/public/attachments/FCC-15-72A1.pdf and https://www.hipaajournal.com/texting-violation-hipaa/

---

## 6. Common mistakes on medical landing pages

These come from the sources above plus common practice; the general CRO points are [Moderate / opinion].

1. **Sending ads to the homepage** or a general services page. The visitor has to hunt, and message match is lost (Google: match the ad and keywords).
2. **A headline about the clinic instead of the visitor's problem**, e.g. "Welcome to OC Integrative Health" instead of "Help for numbness and tingling in your feet."
3. **A phone number that isn't tappable**, or one that differs from Google's call-tracking number. Smart campaigns then can't count calls.
4. **Full site navigation, links to blogs, social icons and other exits** on the ad page.
5. **Too many different offers** (free consult and $99 exam and a newsletter). Pick one.
6. **Long or nosy forms** (date of birth, insurance, symptoms). They cost leads and create privacy risk.
7. **Outcome promises and before-and-after stories** ("reverse your neuropathy", "no more leaks"). They risk FTC action and Google disapproval.
8. **Stock photos** of models, or patient photos for sensitive conditions. They reduce credibility and break the project rules.
9. **Hidden pricing** ("call for pricing"). This creates doubt, and California requires an advertised price to be clear.
10. **Slow pages:** huge hero images, autoplaying video, heavy booking widgets and chat pop-ups. Phone users bounce.
11. **Pop-ups or chat bubbles** that cover the CTA on mobile. Google's destination-experience policy penalises intrusive behaviour.
12. **Ad pixels from website builders or scheduling tools** left on by default. This is a privacy and litigation risk.
13. **Only one way to convert.** Some people can't call from work, and others won't fill in a form.
14. **Not reading the search terms report.** Bad matches such as "neuropathy pills" or "pelvic floor PT jobs" waste budget. The page can pre-qualify with a "this is / isn't for you" line.
15. **No follow-up process.** Leads from forms and texts that aren't answered within minutes are mostly lost. This is widely reported in lead-response studies; I did not verify a specific study here. [Weak]

---

## 7. Benchmarks (use as rough guides only)

| Metric | Figure | Source and date | Strength |
|---|---|---|---|
| Google Ads search, all industries: conversion rate / cost per lead | 7.52% / $70.11 | WordStream–LocaliQ 2025 report (≈16,000 US campaigns, Apr 2024–Mar 2025) https://www.wordstream.com/blog/2025-google-ads-benchmarks | Moderate |
| Same, newer | 8.18% conversion rate | WordStream 2026 report (Apr 2025–Mar 2026) https://www.wordstream.com/blog/2026-google-ads-benchmarks | Moderate (only seen via search snippet) |
| Healthcare search ads (median) | 8.09% conversion rate, $66.02 cost per lead | LocaliQ healthcare report, Oct 2024–Sep 2025 https://localiq.com/blog/healthcare-search-advertising-benchmarks/ | Moderate |
| Physical therapy (closest to chiro) | 15.35% conversion rate, $32.79 cost per lead | Same LocaliQ report | Moderate |
| Chiropractic | ≈$58 cost per lead, 4.09% CTR, $5.42 CPC | LocaliQ table, data period not stated, probably 2020–21 data https://localiq.com/blog/healthcare-advertising-benchmarks/ | **Weak** (old, unclear) |
| Landing pages, all industries (median page conversion rate) | 6.6% | Unbounce Conversion Benchmark Report 2024 (Jul 2023–Jul 2024) https://unbounce.com/conversion-benchmark-report/ | Moderate |
| Health and wellness landing pages (median) | 5.1% (medical treatment 5.3%) | Unbounce, year not stated https://unbounce.com/conversion-benchmark-report/healthcare-wellness-conversion-rate | Weak / moderate |
| "Medical practitioners" landing pages | 2.4% median, 20.4% top quartile | Unbounce industry page, older edition (≈2020) https://unbounce.com/industry/medical-practitioners/ | **Weak** (old) |
| Mobile share of landing page traffic | 82.9% | Unbounce 2024 | Moderate |

**Caveats:**

- Google Ads "conversion rate" counts calls, form fills and booking clicks per ad click. Unbounce counts page conversions per visit. The numbers aren't directly comparable.
- Smart campaigns tend to report softer conversions (e.g. "clicked call button"), so their conversion rate looks higher than the rate of patients actually booked.
- **The number that matters is cost per booked new patient.** Track it by hand: ask "How did you hear about us?" and tally ad-sourced bookings each month.
- A rough planning target from the healthcare figures above: **$40–$90 per lead**, with perhaps 30–60% of leads becoming booked exams. The booking share is my assumption, not a sourced figure. Validate both against your own first 60–90 days.

---

## Checklist for each landing page

**Match and message**

- [ ] The page is used by one campaign only, and its headline repeats that campaign's main keyword theme in plain words.
- [ ] The ad's call to action ("Call today", "Book your $99 exam") appears in the first screen.
- [ ] One offer only: the $99 new-patient consultation and exam, with what's included.
- [ ] Copy is plain (about 6th–8th grade reading level), about 400–900 words, and every section earns its place.

**First phone screen (360–390 px wide)**

- [ ] Headline, one-line subhead, $99 offer, Call button, Book button, and one trust line (Dr. Olsen, D.C., since 1994, Lake Forest).
- [ ] No full navigation menu; the logo is the only link out besides the CTAs.

**Calls to action**

- [ ] The phone is a `tel:` link and matches the number used for Google call tracking exactly.
- [ ] A Book online button links to the scheduler and opens fast.
- [ ] A Text us `sms:` link and the 3-field form (name, phone, email) sit lower on the page.
- [ ] The form has visible labels, `type="tel"` and `type="email"`, no symptoms or reason box, and a privacy line under the button.
- [ ] CTAs are repeated after key sections, with the same labels each time.
- [ ] Optional sticky bottom bar (Call · Book): small, opaque, never covers content or the submit button.

**Trust**

- [ ] A real photo of Dr. Olsen and/or the clinic (no stock patients, no patient photos).
- [ ] Credentials match `docs/dr-olsen-credentials.md` word for word, with "certified" only where true.
- [ ] A "What happens at your first visit" section with steps, time and cost.
- [ ] The price and insurance or payment situation is stated plainly.
- [ ] Address, hours, parking and a map link are on the page.
- [ ] A link to the full Google reviews profile.

**Claims and reviews**

- [ ] No "cure", "reverse", "fix", "guarantee", "100%", "permanent" or "pain-free forever", including in image text and video captions.
- [ ] Every health statement describes the service, not a promised outcome. Any study cited matches the treatment and is summarised accurately.
- [ ] Reviews are verbatim, genuine and sourced, with permission for names. They are chosen for the care experience rather than dramatic results, and "Individual results vary." sits next to them.
- [ ] No incentivised, staff-written or AI-written reviews. No suggestion that the selection is all reviews.
- [ ] Run copy-proof-check on the final copy (project rule).

**Privacy and tracking**

- [ ] Only the Google Ads tag and call-tracking snippet are present, placed directly in the HTML. No Meta/TikTok pixels, no session recording, no chat widget that logs to third parties.
- [ ] No tags fire on the form or booking pages, and there is no Enhanced Conversions.
- [ ] The thank-you URL and conversion names are generic and don't name a condition.
- [ ] The privacy notice accurately lists the tools in use, and the reassurance wording next to the form is literally true.

**Speed and technical**

- [ ] PageSpeed Insights on mobile: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1.
- [ ] The hero image is WebP with width and height set and preloaded. YouTube and the booking widget load only when tapped.
- [ ] No login wall or interstitial pop-up. The page returns 200 to Google's crawler and works over HTTPS.
- [ ] Playwright screenshots at 360, 390 and 1440 px with no sideways scroll, and `npm run build` passes (project rules).

**Accessibility**

- [ ] Text contrast ≥ 4.5:1, tap targets ≥ 24 px (aim for 44–48 px for main buttons), and a logical heading order.
- [ ] Alt text on images, captions on video, form errors in text, and works with keyboard and at 200% zoom.

**After launch**

- [ ] Check the Smart campaign's search terms weekly for the first month and remove irrelevant themes.
- [ ] Answer form and text leads within minutes during office hours.
- [ ] Track cost per booked new patient each month, not just Google's "conversions".

---

## Sources

**Google (Ads, policies, quality, speed)**

- Landing page experience: https://support.google.com/adwords/answer/1659694
- Optimize your ads and landing pages: https://support.google.com/google-ads/answer/6238826
- Optimize your landing page for your Smart campaign: https://support.google.com/google-ads/answer/11776459
- About keyword themes in Smart campaigns: https://support.google.com/google-ads/answer/9263830
- 6 tips for successful Smart campaigns: https://support.google.com/google-ads/answer/7652939
- About goals in Smart campaigns: https://support.google.com/google-ads/answer/7652858
- Set up tracking of calls to a phone number on a website: https://support.google.com/google-ads/answer/6095883
- Destination requirements: https://support.google.com/adspolicy/answer/6368661
- Destination experience: https://support.google.com/adspolicy/answer/16427615
- Destination not accessible: https://support.google.com/adspolicy/answer/16428223
- Healthcare and medicines: https://support.google.com/adspolicy/answer/176031
- Speculative and experimental medical treatment: https://support.google.com/adspolicy/answer/15596627
- Unapproved substances: https://support.google.com/adspolicy/answer/15595718
- Misrepresentation: https://support.google.com/adspolicy/answer/6020955
- Unreliable claims: https://support.google.com/adspolicy/answer/15936857
- Health in personalized advertising: https://support.google.com/adspolicy/answer/16701855
- HIPAA and Google Analytics: https://support.google.com/analytics/answer/13297105
- Search Quality Rater Guidelines: https://static.googleusercontent.com/media/guidelines.raterhub.com/en//searchqualityevaluatorguidelines.pdf
- Core Web Vitals: https://web.dev/articles/vitals ; https://developers.google.com/search/docs/appearance/core-web-vitals
- Mobile page speed (Google/SOASTA 2017): https://www.thinkwithgoogle.com/_qs/documents/39/mobile-page-speed-load-time.pdf
- Smart campaign phase-out coverage: https://searchengineland.com/google-ads-api-to-stop-supporting-new-smart-campaign-creation-480999 ; https://searchengineland.com/google-phases-out-smart-campaigns-in-favor-of-performance-max-444794

**FTC**

- Health Products Compliance Guidance (2022): https://www.ftc.gov/business-guidance/resources/health-products-compliance-guidance
- Endorsement Guides, 2023 revision: https://www.federalregister.gov/documents/2023/07/26/2023-14795/guides-concerning-the-use-of-endorsements-and-testimonials-in-advertising ; FAQ: https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking
- Consumer Reviews and Testimonials Rule: https://www.federalregister.gov/documents/2024/08/22/2024-18519/trade-regulation-rule-on-the-use-of-consumer-reviews-and-testimonials ; Q&A: https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers ; Dec 2025 warning letters: https://www.ftc.gov/news-events/news/press-releases/2025/12/ftc-warns-10-companies-about-possible-violations-agencys-new-consumer-review-rule
- GoodRx: https://www.ftc.gov/news-events/news/press-releases/2023/02/ftc-enforcement-action-bar-goodrx-sharing-consumers-sensitive-health-info-advertising
- FTC/HHS tracking letter (2023): https://www.ftc.gov/news-events/news/press-releases/2023/07/ftc-hhs-warn-hospital-systems-telehealth-providers-about-privacy-security-risks-online-tracking
- Health Breach Notification Rule (2024): https://www.ftc.gov/news-events/news/press-releases/2024/04/ftc-finalizes-changes-health-breach-notification-rule

**HHS / HIPAA and the court ruling**

- HHS tracking guidance (not reachable from this session): https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/hipaa-online-tracking/index.html
- Covered entities: https://www.hhs.gov/hipaa/for-professionals/covered-entities/index.html
- Appointment reminders FAQ: https://www.hhs.gov/hipaa/for-professionals/faq/286/are-appointment-reminders-allowed-under-hipaa-without-authorization/index.html
- AHA v. Becerra:
  - Opinion: https://www.aha.org/system/files/media/file/2024/06/opinion-order-in-aha-et-al-v-xavier-becerra-et-al-6-20-2024.pdf
  - No appeal: https://www.aha.org/news/headline/2024-08-29-hhs-will-not-appeal-aha-court-victory-online-tracking-case
  - Analysis: https://www.hklaw.com/en/insights/publications/2024/06/american-hospital-assn-v-becerra-are-tracking-tools-ok-again ; https://www.ropesgray.com/en/insights/alerts/2024/06/federal-judge-vacates-key-points-of-hhs-ocr-hipaa-online-tracking-technology-guidance ; https://www.dlapiper.com/en/insights/publications/2024/06/court-vacates-ocrs-unlawful-expansion-of-hipaa

**California**

- CCPA thresholds: https://www.cppa.ca.gov/regulations/cpi_adjustment.html
- B&P §651: https://law.justia.com/codes/california/code-bpc/division-2/chapter-1/article-6/section-651/
- 16 CCR §311: https://regulations.justia.com/states/california/title-16/division-4/article-2/section-311/
- 16 CCR §317: https://regulations.justia.com/states/california/title-16/division-4/article-2/section-317/
- Board regulations: https://www.chiro.ca.gov/laws_regs/regulations.pdf
- CMIA/CIPA litigation: https://www.insideprivacy.com/litigation-2/third-circuit-affirms-dismissal-of-cipa-and-cmia-claims/ ; https://calawyers.org/privacy-law/cipa-in-2025-lawsuits-up-patience-down-and-change-overdue/ ; https://www.insideclassactions.com/2026/01/27/2025-website-wiretapping-roundup/

**Accessibility**

- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- Target size: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- Contrast: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- ADA Title III status: https://businesslawtoday.org/2025/08/digital-accessibility-under-title-iii-of-the-ada-recent-developments-and-risk-mitigation-best-practices/
- Lawsuit counts: https://www.levelaccess.com/ada-compliance-why-does-the-definition-of-compliant-seem-to-change/

**Texting**

- FCC 2015 TCPA order: https://docs.fcc.gov/public/attachments/FCC-15-72A1.pdf
- HIPAA texting: https://www.hipaajournal.com/texting-violation-hipaa/

**UX and CRO research**

- NN/g:
  - Scrolling and attention: https://www.nngroup.com/articles/scrolling-and-attention/
  - Forms: https://www.nngroup.com/articles/web-form-design/ ; https://www.nngroup.com/articles/form-design-placeholders/ ; https://www.nngroup.com/articles/mobile-input-checklist/
  - Sticky headers: https://www.nngroup.com/articles/sticky-headers/
  - Accordions: https://www.nngroup.com/articles/mobile-accordions/
  - About-us and trust: https://www.nngroup.com/articles/about-us-information-on-websites/ ; https://www.nngroup.com/articles/commitment-levels/
- Baymard form fields: https://baymard.com/blog/checkout-flow-average-form-fields
- CXL on form fields: https://cxl.com/blog/reduce-form-fields/
- JMIR physician photo study (2019): https://mhealth.jmir.org/2019/10/e15544

**Patient behaviour surveys**

- Becker's: https://www.beckershospitalreview.com/innovation/why-patients-dont-use-online-scheduling
- TechTarget (online scheduling): https://www.techtarget.com/patientengagement/news/366584744/Online-Appointment-Scheduling-Falls-Short-Dissuades-Care-Access-for-61
- Zocdoc: https://www.techtarget.com/PatientEngagement/news/366617196/Zocdoc-Timeliness-is-key-patient-self-scheduling-preference
- rater8 (2025): https://rater8.com/the-next-evolution-of-patient-choice-2025-report/
- Medical Economics: https://www.medicaleconomics.com/view/patients-trust-online-reviews-but-they-don-t-leave-them
- HFMA / TransUnion: https://www.hfma.org/finance-and-business-strategy/consumerism/transunion-survey-on-consumerism-healthcare-consumers-want-to/

**Benchmarks**

- WordStream 2025: https://www.wordstream.com/blog/2025-google-ads-benchmarks
- WordStream 2026: https://www.wordstream.com/blog/2026-google-ads-benchmarks
- LocaliQ healthcare: https://localiq.com/blog/healthcare-search-advertising-benchmarks/ ; https://localiq.com/blog/healthcare-advertising-benchmarks/
- Unbounce:
  - Benchmark report: https://unbounce.com/conversion-benchmark-report/
  - Health and wellness: https://unbounce.com/conversion-benchmark-report/healthcare-wellness-conversion-rate
  - Medical practitioners: https://unbounce.com/industry/medical-practitioners/
  - Professional services: https://unbounce.com/conversion-benchmark-report/professional-services-conversion-rate/
  - SaaS: https://unbounce.com/conversion-benchmark-report/saas-conversion-rate/
- Unbounce 2024 press release: https://www.prnewswire.com/news-releases/unbounces-2024-conversion-benchmark-report-proves-that-attention-spans-are-declining-and-so-are-conversion-rates-302239407.html

**Enforcement example**

- Arizona AG, DIY Neurocare: https://www.azag.gov/press-release/ag-brnovich-reaches-115000-settlement-co-founder-diy-neurocare-america
