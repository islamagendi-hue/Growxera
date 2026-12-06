# CHANGELOG-site: soften unverifiable claims, hide case-study numbers

Branch: `site/soften-claims` (from `main`). Preview only: nothing here is merged or deployed to production.

## Fast revert

- **Everything:** `git revert <commit>` or close the PR. `main` is untouched.
- **Case-study numbers only:** in `src/config/flags.ts` change `SHOW_CASE_STUDIES = false` to `true`. One line restores the home section 07, the Arabic section 07, the Track record block on `/diagnostic`, the nav and footer links, the `/case-studies` routes, the sitemap entries and the case-study link in reports.
- `src/content/case-studies.ts` is unchanged. All case-study text still lives there.

## Part 1. Softened strings

To restore any row, put the "Original" text back in the file named.

| # | File | Original | New | Reason |
|---|------|----------|-----|--------|
| 1 | `src/app/page.tsx` (hero) | A better growth system usually does more for a business than more marketing. | We believe fixing the growth system often comes before buying more marketing. | "Usually does more" is a result claim we cannot prove yet. Now stated as a belief. |
| 2 | `src/app/page.tsx` (section 01 lead) | …pushing more volume into a leaking system **only makes** each new customer more expensive. | …pushing more volume into a leaking system **can make** each new customer more expensive. | Absolute claim softened. |
| 3 | `src/app/page.tsx` (section 02 lead) | Every engagement and every diagnostic runs on the same framework, so we can see where growth is constrained and what fixing it is worth. | Our diagnostic and our work use the same framework, so we can see where growth is constrained and what fixing it is worth. | "Every engagement" implies a track record of engagements. |
| 4 | `src/app/page.tsx` (report features, "Benchmarks and progress") | How you compare with businesses like yours, and what changed since last time. | How your figures compare with our preliminary reference ranges, and what changed since last time. | We have no validated peer dataset. The ranges are preliminary. |
| 5 | `src/app/page.tsx` (case-study caption) | Track record of the Growx Era team in mobile apps, SaaS and e-commerce across KSA and the GCC. | Experience of the founding team in mobile apps and e-commerce. | Scope narrowed to what the founders can stand behind. Sits inside the hidden section 07, so it is not visible while the flag is false. |
| 6 | `src/content/site-content.ts` (Growth Partnership) | …execution oversight, accountable to commercial outcomes. | …execution oversight, with target metrics we agree with you and review together. Results are not guaranteed. | Removes an implied outcome guarantee. |
| 7 | `src/content/site-content.ts` (Tracking) | …and make sure attribution is accurate, so marketing spend, experiments and decisions run on real numbers. We have done this on every project we have worked on. | …and test tracking and document known attribution gaps, so marketing spend, experiments and decisions run on real numbers. | "Accurate" is not guaranteed and "every project" cannot be proven. |
| 8 | `src/content/faq.ts` ("How accurate is the result?") | …compared with Growx Era's working benchmark ranges for your type of business. | …compared with our preliminary reference ranges for your type of business. | Same as row 4. |

Note: the diff was applied by exact string replacement (each old string matched once) instead of `git apply`, because the diff's timestamps and line offsets were for a different checkout. The resulting text is identical to the diff.

## Part 2. Case-study numbers hidden behind `SHOW_CASE_STUDIES`

| # | File | What changed while the flag is false |
|---|------|--------------------------------------|
| A | `src/config/flags.ts` (new) | Holds the flag, with a comment explaining how to restore. |
| B | `src/app/page.tsx` | Section 07 "Case studies" is not rendered: TRACK_RECORD stats, caption, `CaseStudyCards` and the "All case studies" link. |
| C | `src/app/ar/page.tsx` | Arabic section 07 not rendered (TRACK stats, caption, two case cards, "كل دراسات الحالة" link). |
| D | `src/components/diagnostic/DiagnosticLanding.tsx` | "Track record" block (same TRACK_RECORD numbers) not rendered. |
| E | `src/config/site.ts` | "Case studies" removed from the main menu (header, desktop and mobile). |
| F | `src/components/site/Footer.tsx` | `/case-studies` removed from footer links (English and Arabic). |
| G | `src/app/sitemap.ts` | `/case-studies` and every `/case-studies/<slug>` removed. |
| H | `src/app/case-studies/page.tsx` | Returns `notFound()`. `robots.index` is false. |
| I | `src/app/case-studies/[slug]/page.tsx` | `generateStaticParams` returns nothing, metadata is empty and the page returns `notFound()`. |
| J | `src/components/report/ReportView.tsx` | The "Case study: …" link in recommendations is not rendered. |

### Search results for 100K, 116, 700K, 2M, LTV:CAC, "every project"

| Term | Where it appears | Status |
|------|------------------|--------|
| 100K / 116 / 700K / 2M / LTV:CAC | `src/content/case-studies.ts` (case data and `TRACK_RECORD`) | Unchanged on purpose. Only reachable through hidden pages. |
| same | `src/app/page.tsx` via `TRACK_RECORD` | Hidden (B) |
| same | `src/app/ar/page.tsx` constants `TRACK` and `CASES` | Hidden (C). The constants stay in the source. |
| same | `src/components/diagnostic/DiagnosticLanding.tsx` via `TRACK_RECORD` | Hidden (D) |
| same | `src/components/visuals/CaseCharts.tsx` | Only used by case-study pages (H, I). Hidden. |
| LTV:CAC | `src/lib/diagnostic/scoring.ts:189` | Not a claim. It labels the user's own ratio in the report. Left alone. |
| "every project" | `src/content/site-content.ts` | Removed (row 7). |
| 100K / 2M | comment in `src/components/ui/CountUp.tsx` | Code comment only. Not public. |
| Home hero, metadata, structured data, OG | none | No case-study numbers found in `src/app/layout.tsx`, `opengraph-image.tsx` or `src/config/site.ts`. |

Still visible by design: the diagnostic engine can attach a `caseStudy` slug to a recommendation (`src/lib/diagnostic/recommendations.ts`). The slug is stored in saved reports but the link is not shown (J).

Cosmetic: the home page now goes from section 06 to 08 because the section number "07" is hidden with its section. Left as is to keep the revert to one line.

## Original text kept for restoring

Everything below is also still in `src/content/case-studies.ts`.

**Home section 07 (English)**
- Eyebrow: Case studies
- Title: Problem. Diagnosis. Solution. Result.
- Lead: Every case study follows the same structure and leads with the numbers that matter: revenue, CAC, conversion, retention, AOV, LTV, payback and margin.
- Link: All case studies

**TRACK_RECORD**
- 0 → 100K: Users in 8 months
- −70%: CAC, SAR 116 → SAR 35
- 4:1: LTV:CAC sustained
- SAR 2M+: Attributable revenue

**Diagnostic landing, Track record block**
- Eyebrow: Track record. Title: Built by operators who have done it.
- Caption: Track record of the Growx Era team in mobile apps, SaaS and e-commerce across KSA and the GCC.

**Arabic section 07**
- Eyebrow: دراسات الحالة. Title: المشكلة. التشخيص. الحل. النتيجة.
- Lead: تُعرض كل دراسة حالة بالهيكل نفسه، وتبدأ بالمؤشرات الأساسية: الإيراد، وتكلفة الاستحواذ (CAC)، ومعدل التحويل، ومعدل الاحتفاظ، ومتوسط قيمة الطلب (AOV)، والقيمة الدائمة للعميل (LTV)، وفترة استرداد التكلفة (Payback)، وهامش الربح.
- Caption: سجل إنجازات فريق Growx Era في التطبيقات وSaaS والتجارة الإلكترونية في السعودية والخليج.
- Stats: 0 → 100K مستخدم خلال 8 أشهر · −70% تكلفة الاستحواذ (CAC)، من 116 إلى 35 ريالاً · 4:1 نسبة LTV:CAC مستدامة · SAR 2M+ إيرادات منسوبة
- Link: كل دراسات الحالة

**Case studies (titles and headline metrics)**
1. `car-wash-app-0-to-100k-users`: From 0 to 100,000 users in 8 months, with CAC down 70%. Users 0 → 100K (in 8 months); CAC −70% (SAR 116 → SAR 35); Activation 28% → 40% (+43%); LTV:CAC 4:1 (CAC payback under 1 month).
2. `perfume-store-100k-to-700k-monthly`: A perfume store that grew monthly revenue from SAR 100K to SAR 700K. Monthly revenue 100K → 700K; Growth 7×; Sales channels 1 → 3 (website, Amazon, Meta).
3. `multi-branch-lifecycle-crm`: A CRM automation system that lifted repeat bookings by 25% across 6 branches. Repeat bookings +25%; Churn −12%; New customers from referral 15%; Branches 6.
4. `edtech-full-funnel-growth`: A full-funnel growth system that lifted conversions by 18%. Conversions +18%; Activation rate +20%; Email engagement +15%; Retention levers found 3.

## Part 3. Positioning (PROPOSAL)

Positioning: Growx Era serves small and mid-sized businesses (SMBs) in the GCC. Text only. No design, price, client or result was added. To restore any row, put the "Original" text back in the file named. Arabic rows should be read by a native speaker before this goes live.

| # | File | Original | New | Reason |
|---|------|----------|-----|--------|
| P1 | `src/config/site.ts` (`SITE.description`, used for metadata) | Growx Era helps ambitious businesses diagnose growth bottlenecks, build growth systems, and unlock their next stage of growth. | Growx Era helps small and mid-sized businesses in the GCC find what limits their growth, then fix it or build what is missing. | Matches the SMB / GCC positioning. |
| P2 | `src/app/page.tsx` (hero lead) | Diagnose what's holding your business back, discover your biggest growth opportunities, and build a system to capture them. | Find what limits your growth, then fix it or build what is missing. Made for small and mid-sized businesses in the GCC. | Same positioning. Drops "biggest opportunities", which implied a result. |
| P3 | `src/config/chrome.ts` (EN footer tagline) | Growth systems for ambitious businesses across the world, from building to scaling. | Growth systems for small and mid-sized businesses in the GCC, from building to scaling. | "Across the world" does not match the GCC focus. |
| P4 | `src/app/ar/page.tsx` (hero lead) | اكتشف ما يعيق نمو شركتك، وحدّد أكبر فرص النمو أمامك، وابنِ نظاماً يحققها. | اعرف ما يحدّ من نموك، ثم أصلحه أو ابنِ ما ينقصك. مصمَّم للشركات الصغيرة والمتوسطة في دول الخليج. | Arabic equivalent of P2. |
| P5 | `src/app/ar/page.tsx` (metadata description) | تساعد Growx Era الشركات على تحديد ما يعيق نموها، وبناء نظام نمو يستثمر أفضل فرصها. | تساعد Growx Era الشركات الصغيرة والمتوسطة في دول الخليج على معرفة ما يحدّ من نموها، ثم إصلاحه أو بناء ما ينقصها. | Arabic equivalent of P1. |
| P6 | `src/config/chrome.ts` (AR footer tagline) | نبني أنظمة نمو تساعد الشركات على التوسّع. | أنظمة نمو للشركات الصغيرة والمتوسطة في دول الخليج، من البناء إلى التوسّع. | Arabic equivalent of P3. |

### Search for "ambitious businesses", "businesses across the world", "all sectors"

| Where | Text | Action |
|-------|------|--------|
| `src/config/site.ts:9` | ambitious businesses | Changed (P1) |
| `src/config/chrome.ts:32` | ambitious businesses across the world | Changed (P3) |
| `README.md:3` | "…Partner for ambitious GCC businesses" | Left alone. Repo readme, not public site copy. |
| `src/lib/diagnostic/questions.test.ts:43` | "every business type…" | Left alone. Test name, not copy. |
| `src/lib/studio/fonts/LICENSE-*.txt` | "worldwide" | Left alone. Font licence text. |
| "all sectors" | no matches | none |

Not changed on purpose: the diagnostic and case-study pages keep their current copy, and the other home sections still say "your business". The Open Graph image and layout metadata did not contain the old sentences.


## Part 5. Audit fixes (PROPOSAL, branch `site/audit-fixes`)

Source: the owner's Claude audit, only the items listed below. Audience: SMBs in the GCC. No prices, client names or new claims were added. `SHOW_CASE_STUDIES` stays `false`. Privacy and consent text was not changed.

**Restore:** every text row below can be restored by putting the "Original" text back in the file named. To undo everything, revert the merge commit of this PR, or restore one file with `git checkout <commit before this PR> -- <path>`.

### Text changes

| Item | File | Original | New | Reason |
|------|------|----------|-----|--------|
| 2 | `src/app/how-we-work/page.tsx` | Most growth problems are system problems. We work across the full system, from market to scale, and start every engagement with a diagnosis rather than a channel plan. | Most growth problems are system problems. We work across the full system, from market to scale, and we start with a diagnosis before any channel plan. | "Every engagement" implies past engagements. |
| 2 | `src/app/how-we-work/page.tsx` | Every engagement is judged on the numbers that reach the P&L, reviewed every week with your team from one trusted source. | We judge our work on the numbers that reach your P&L, reviewed with your team every week from one agreed source. | "Every engagement" implies past engagements. |
| 30 | `src/app/how-we-work/page.tsx` | ["Systems that outlast us", "We build capability, data and rhythm into your team, so results hold after the engagement."] | ["Systems your team can run", "We build the data, skills and weekly rhythm into your team so they can keep running it."] | Removes the promise that results hold after we leave. |
| 2 | `src/app/experimentation-lab/page.tsx` | eyebrow="How we run it" | eyebrow="How we'd run it" | Describes a method, not past engagements. |
| 2 | `src/app/experimentation-lab/page.tsx` | We prioritise with ICE (impact, confidence, ease), run a weekly testing cadence, and keep every result in one learning log, so wins compound and losses are only paid for once. | We'd prioritise with ICE (impact, confidence, ease), test weekly and keep every result in one learning log. | Describes a method, not a promised outcome. |
| 3 | `src/content/site-content.ts` | We map every event that matters across your funnel, implement the tracking end to end, and test tracking and document known attribution gaps, so marketing spend, experiments and decisions run on real numbers. | We map the events that matter across your funnel and write the full tracking plan. Your developers implement it. | We do not implement tracking ourselves. Used on the home page and /services. |
| 3 | `src/app/ar/page.tsx` | نرسم خريطة لكل حدث مهم في مسار العميل، وننفّذ التتبع من البداية إلى النهاية، ونتأكد من دقة الإسناد (Attribution)، لتُبنى قرارات الإنفاق والتجارب على أرقام حقيقية. نفّذنا ذلك في كل مشروع عملنا عليه. | نرسم خريطة للأحداث المهمة في مسار العميل ونكتب خطة التتبع كاملة، ويتولى مطوّروك تنفيذها. | Arabic version of item 3. |
| 4 | `src/app/ar/page.tsx` | شراكة مستمرة: استراتيجية، وتجارب، وإشراف على التنفيذ، ومحاسبة على نتائج تجارية حقيقية. | شراكة مستمرة: استراتيجية، وتجارب، وإشراف على التنفيذ، بمقاييس مستهدفة نتفق عليها معك ونراجعها معاً. النتائج غير مضمونة. | Removes an implied guarantee. English was already changed in PR #25. |
| 5 | `src/components/diagnostic/DiagnosticLanding.tsx` | How you compare with businesses like yours, and what changed since last time. | How your figures compare with our preliminary reference ranges, and what changed since last time. | No validated peer dataset yet. |
| 5 | `src/components/diagnostic/Results.tsx` | Your metrics against the benchmark for businesses like yours | Your metrics against our preliminary reference ranges for your business type | Same. |
| 5 | `src/components/report/ReportView.tsx` | How your metrics compare with the working range for businesses like yours. | How your metrics compare with our preliminary reference ranges for your business type. | Same. |
| 5 | `src/components/report/ReportView.tsx` | is below the range for businesses like yours. | is below our reference range for your business type. | Same. |
| 5 | `src/components/report/ReportView.tsx` | Benchmarks are Growx Era working ranges for your business type, not published industry statistics. | These are Growx Era's preliminary reference ranges for your business type. They aren't published industry statistics. | Says plainly these are not published statistics. |
| 5 | `src/lib/diagnostic/benchmarks.ts` | other: "businesses like yours" | other: "your business type" | Fallback label. |
| 6 | `src/app/ar/page.tsx` | تحسين نظام النمو يحقق لشركتك غالباً نتائج أكبر من زيادة الإنفاق على التسويق. | نرى أن إصلاح نظام النمو يأتي غالباً قبل زيادة الإنفاق على التسويق. | Arabic version of the softened hero line. |
| 6 | `src/app/ar/page.tsx` | وضخ زيارات أكثر في نظام يتسرّب منه العملاء يجعله أغلى، لا أربح. | وقد يرفع ضخ زيارات أكثر في نظام يتسرّب منه العملاء تكلفة كل عميل جديد. | Arabic version of the softened section 01 lead. |
| 6 | `src/app/ar/page.tsx` | كل مشروع وكل تشخيص يعمل على الإطار نفسه، لنرى أين يتقيد النمو وما قيمة إصلاحه. | التشخيص وعملنا يستخدمان الإطار نفسه، لنرى أين يتقيد النمو وما قيمة إصلاحه. | Arabic version of the softened section 02 lead. |
| 6 | `src/app/ar/page.tsx` | كيف تقارن بشركات مثلك، وما الذي تغيّر منذ آخر مرة. | كيف تقارن أرقامك بنطاقاتنا المرجعية المبدئية، وما الذي تغيّر منذ آخر مرة. | Arabic version of item 5. |
| 6 | `src/app/ar/page.tsx` | مؤشر النمو، وعنق الزجاجة الرئيسي، ومقارنتك بالمعيار المرجعي. | مؤشر النمو، وعنق الزجاجة الرئيسي، ومقارنتك بنطاقاتنا المرجعية المبدئية. | Arabic version of item 5. |
| 6 | `src/app/ar/page.tsx` | ومقارن بنطاقات Growx Era المرجعية لنوع نشاطك. | ومقارن بنطاقاتنا المرجعية المبدئية لنوع نشاطك. | Arabic version of the FAQ change. |
| 13 | `src/app/page.tsx` | Build Your Next Era of Growth<span | Find what limits your growth, then fix it<span | New positioning. |
| 13 | `src/app/page.tsx` | Find what limits your growth, then fix it or build what is missing. Made for small and mid-sized businesses in the GCC. | We help SMBs in the GCC find what limits their growth, then fix it or build what's missing. | New positioning. |
| 13 | `src/app/page.tsx` | Diagnose Your Growth </CtaLink> | Start Free Growth Diagnostic </CtaLink> | Same label as the diagnostic page. |
| 13 | `src/app/page.tsx` | Explore How We Work </CtaLink> </div> | Explore How We Work </CtaLink> </div> <p className="mt-4 text-sm text-ink-3">Free. About 8 minutes. "I don't know" is always an option.</p> | Sets expectations under the button. |
| 13 | `src/app/ar/page.tsx` | ابنِ المرحلة القادمة من نمو شركتك<span | نحدد ما يعيق نمو شركتك، ثم نصلحه<span | New positioning (Arabic). |
| 13 | `src/app/ar/page.tsx` | اعرف ما يحدّ من نموك، ثم أصلحه أو ابنِ ما ينقصك. مصمَّم للشركات الصغيرة والمتوسطة في دول الخليج. | نساعد الشركات الصغيرة والمتوسطة في الخليج على تحديد ما يعيق نموها، ثم إصلاحه أو بناء ما ينقصها. | New positioning (Arabic). |
| 13 | `src/app/ar/page.tsx` | شخّص نمو شركتك </CtaLink> | ابدأ تشخيص النمو المجاني (بالإنجليزية) </CtaLink> | Button opens the English diagnostic. |
| 13 | `src/app/ar/page.tsx` | تعرّف على طريقة عملنا </CtaLink> </div> | تعرّف على طريقة عملنا (بالإنجليزية) </CtaLink> </div> <p className="mt-4 text-sm text-ink-3">مجاني. حوالي 8 دقائق. خيار «لا أعرف» متاح دائماً.</p> | Item 23 plus the note under the button. |
| 23 | `src/app/ar/page.tsx` | اكتشف عنق الزجاجة لديك | اكتشف عنق الزجاجة لديك (بالإنجليزية) | The button opens an English page. |
| 23 | `src/app/ar/page.tsx` | ابدأ تشخيص النمو مجاناً </CtaLink> <p | ابدأ تشخيص النمو مجاناً (بالإنجليزية) </CtaLink> <p | The button opens an English page. |
| 23 | `src/app/ar/page.tsx` | ابدأ تشخيص النمو مجاناً </CtaLink> <CtaLink href="/advisor" | ابدأ تشخيص النمو مجاناً (بالإنجليزية) </CtaLink> <CtaLink href="/advisor" | The button opens an English page. |
| 23 | `src/app/ar/page.tsx` | تحدث مع مستشار | تحدث مع مستشار (بالإنجليزية) | The button opens an English page. |
| 23 | `src/app/ar/page.tsx` | كيف يسير المشروع | كيف يسير المشروع (بالإنجليزية) | The button opens an English page. |
| 23 | `src/app/ar/page.tsx` | اعرف المزيد | اعرف المزيد (بالإنجليزية) | The button opens an English page. |
| 23 | `src/app/ar/page.tsx` | كل دراسات الحالة | كل دراسات الحالة (بالإنجليزية) | The button opens an English page. |
| 23 | `src/app/ar/page.tsx` | افتح معمل التجارب | افتح معمل التجارب (بالإنجليزية) | The button opens an English page. |
| 23 | `src/app/ar/page.tsx` | ابدأ تشخيص النمو </CtaLink> | ابدأ تشخيص النمو (بالإنجليزية) </CtaLink> | The button opens an English page. |
| 23 | `src/app/ar/page.tsx` | تواصل مع Growx Era | تواصل مع Growx Era (بالإنجليزية) | The button opens an English page. |
| 15 | `src/components/diagnostic/Results.tsx` | <h2 className="mt-4 text-h2 font-semibold">See your recommendations and how you compare.</h2> | <h2 className="mt-4 text-h2 font-semibold">See your recommendations and how you compare.</h2> <p className="mt-4 text-ink-2"> See your Growth Score, seven dimension scores and main bottleneck right away. Add your name, work email and company to get the full report, saved to your account. </p> | Says what is free now and what needs details. |
| 20 | `src/components/advisor/AdvisorHub.tsx` | We reply by email, usually within one working day. | We reply by email. | Removes a timing promise. |
| 20 | `src/lib/server/email.ts` | A Growx Era advisor will reply by email, usually within one working day. | A Growx Era advisor will reply by email. | Removes a timing promise. |
| 20 | `src/lib/server/email.ts` | Thanks for your question. An advisor will reply by email, usually within one working day. | Thanks for your question. A Growx Era advisor will reply by email. | Removes a timing promise. |
| 20 | `src/components/auth/AuthForm.tsx` | it will arrive within a minute. The link works once and expires in 20 minutes. | check your inbox for the link. The link works once and expires in 20 minutes. | Removes a delivery-time promise. |
| 22 | `src/config/site.ts` | title: "Growx Era \| Growth Systems \| Building & Scaling" | title: "Growx Era \| Find what limits your growth" | New positioning. |
| 22 | `src/config/site.ts` | Growx Era helps small and mid-sized businesses in the GCC find what limits their growth, then fix it or build what is missing. | Take a free diagnostic to see your Growth Score and likely bottleneck. Growth work for SMBs in the GCC. | Says what the visitor gets. |
| 22 | `src/config/chrome.ts` | Growth systems for small and mid-sized businesses in the GCC, from building to scaling. | Growth work for SMBs in the GCC. We find what limits growth, then fix it or build what's missing. | New positioning. |
| 22 | `src/config/chrome.ts` | أنظمة نمو للشركات الصغيرة والمتوسطة في دول الخليج، من البناء إلى التوسّع. | أعمال نمو للشركات الصغيرة والمتوسطة في الخليج. نحدد ما يعيق النمو، ثم نصلحه أو نبني ما ينقص. | Arabic footer, consistent with the English one. |

Notes on how the items were read:
- Item 2, Experimentation Lab: "How we'd run it" replaces the small label above the heading (it was "How we run it"). The heading "Ideas are cheap. A testing system is not." was not changed.
- Item 4: the English partnership line was already identical after PR #25, so only the Arabic line changed.
- Item 6, FAQ: the owner's text was cut off with "...", so only the part that says "our preliminary reference ranges" was replaced; the rest of the sentence is unchanged.
- Item 15: the new sentence sits under the "Step 2" heading in the report gate; the heading and the bullet list stay. The small print sits under the form.
- Item 20, login: the sentence "If {email} has an account" is kept (it does not reveal whether an account exists); only the timing promise was replaced.
- Item 22: the Arabic page title and Arabic metadata description were not changed. The Arabic footer line was written to match the English one.
- Item 23: every Arabic button that opens an English page now ends with "(بالإنجليزية)", including the one inside the hidden case-study block.

### New or changed behaviour (not text)

| Item | File | What changed | Restore |
|------|------|--------------|---------|
| 9 | `src/lib/analytics/client.ts`, `src/components/site/GoogleAnalytics.tsx` | New `ensureGtag()` creates `window.dataLayer` and the `gtag` stub as soon as consent exists, before the first `track()` call, and queues `js` and `config` first. The inline init script was removed from `GoogleAnalytics`. The GA4 ID still comes only from `NEXT_PUBLIC_GA4_ID`. | Restore both files. |
| 10 | `src/lib/analytics/ga.ts` (new), `client.ts` | GA4 gets only: source, cta, context (text before the colon), step, screen, page, pages, full, business_model, marketing_consent, withReport, kind, metrics. `page_location` has report IDs replaced with `:id`, report-page queries removed, and ID-like parameters (report, reportId, id, token, session) dropped elsewhere. `href`, `sessionId`, `path` and the rest no longer go to GA4 or the dataLayer. `/api/events` still receives every property. Unit tests in `src/lib/analytics/ga.test.ts`. | Restore `client.ts`, delete `ga.ts` and its test. |
| 11 | `src/components/diagnostic/DiagnosticApp.tsx`, `src/lib/analytics/events.ts` | The early `diagnostic_completed` call is now `diagnostic_submitted`. `diagnostic_completed` fires only after the result returns. New `diagnostic_failed` with `error_type` (`validation`, `server` or `network`). | Restore both files. |
| 14 | `src/components/diagnostic/DiagnosticFooter.tsx` (new), `src/app/diagnostic/page.tsx`, `src/components/site/ConsentBanner.tsx` | Small footer on /diagnostic: Privacy Notice · Privacy settings · growxera.com. The main menu stays off. `ConsentSettingsButton` got an optional `className`. | Restore the two files, delete the new one. |

Heads-up for GA4 reports: `diagnostic_completed` used to mean "the visitor pressed submit". It now means "the result came back". The old meaning is `diagnostic_submitted`, so historical and new numbers differ. `error_type` is stored in `/api/events` only, because it is not on the allowed GA4 list.

### Skipped

Items 7, 8, 12, 16 to 19, 24 to 29, 31, 32 and the [NEED] items (author byline, who it is for, legal entity) need facts or decisions only the owner has.

### Left as is, for the owner to decide

- The Tracking offer deliverables on /services still say "Implementation in your analytics, attribution and CRM tools" and "QA of events and attribution". They now contradict "Your developers implement it".
- GA4 enhanced measurement ("page changes based on browser history events", outbound clicks) is set in the GA4 property, not in the site code. If it is on, GA4 can still record the real page address on those events.

## Part 6. USP wording (PROPOSAL, same branch `site/audit-fixes`)

**Status: the two AI paragraphs below were removed (held back).** The live diagnostic is a fixed rules engine with no AI and no human approval step, so the text must not be published yet. The "small and mid-sized businesses in the GCC" wording stays everywhere.

**Held back until the AI agents and the human approval step actually exist; restore by re-adding these two paragraphs.**

The removed text, exactly as it was (each was a `<p className="mt-4 max-w-[52ch] leading-relaxed text-ink-2">` directly under the hero subhead, before the buttons):

- `src/app/page.tsx`: AI agents research, analyse and diagnose your growth continuously, based on your numbers. A person reviews and approves every final recommendation.
- `src/app/ar/page.tsx`: وكلاء ذكاء اصطناعي يبحثون ويحللون ويشخّصون نموك باستمرار بناءً على أرقامك، ويراجع إنسان كل توصية نهائية ويعتمدها.

Nothing replaced them. The rows below describe what Part 6 first did; the two "new paragraph" rows are no longer in the code.

Wording only. No proof, testimonials, results, prices or client names were added. The AI line says nothing about how many agents, speed, accuracy or results. The "a person approves" part is explicit.

**Restore:** put the "Before" text back in the file named, or delete the added paragraph. To undo this whole part, revert the commit named in the PR for "USP wording".

| File | Before | After |
|------|--------|-------|
| `src/app/page.tsx` (hero subhead) | We help SMBs in the GCC find what limits their growth, then fix it or build what's missing. | We help small and mid-sized businesses in the GCC find what limits their growth, then fix it or build what's missing. |
| `src/app/page.tsx` (new paragraph under the hero subhead, no new section) | (none) | AI agents research, analyse and diagnose your growth continuously, based on your numbers. A person reviews and approves every final recommendation. |
| `src/app/ar/page.tsx` (new paragraph under the hero subhead) | (none) | وكلاء ذكاء اصطناعي يبحثون ويحللون ويشخّصون نموك باستمرار بناءً على أرقامك، ويراجع إنسان كل توصية نهائية ويعتمدها. |
| `src/config/site.ts` (`SITE.description`) | Take a free diagnostic to see your Growth Score and likely bottleneck. Growth work for SMBs in the GCC. | Take a free diagnostic to see your Growth Score and likely bottleneck. Growth work for small and mid-sized businesses in the GCC. |
| `src/config/chrome.ts` (English footer line) | Growth work for SMBs in the GCC. We find what limits growth, then fix it or build what's missing. | Growth work for small and mid-sized businesses in the GCC. We find what limits growth, then fix it or build what's missing. |

Notes:
- "SMBs" is now spelled out as "small and mid-sized businesses" everywhere it was public copy. The GCC wording is unchanged.
- The site description stays short and keeps the GCC line. The AI line was not added to it.
- The Arabic page already said "الشركات الصغيرة والمتوسطة في الخليج", so no Arabic change was needed for the spelled-out term.
- The sentence says "AI agents research, analyse and diagnose ... continuously". That describes how the owner says Growx Era works. It should only stay on the site while that is true in practice.

## Part 7. Review fixes on PR #27 (wording only)

A review of the whole PR diff for claims that may not be true. Only clear wording problems were softened; nothing new was claimed. Privacy and consent text was not touched. To restore, put the "Original" text back in the file named.

| File | Original | New | Why |
|------|----------|-----|-----|
| `src/content/site-content.ts` (offering name) | Tracking Implementation & Event Mapping | Tracking Plan & Event Mapping | We write the plan and the developers implement it, so "Implementation" in the name contradicted the new description. |
| `src/content/site-content.ts` (first deliverable) | Implementation in your analytics, attribution and CRM tools | Implementation guidance for your developers across your analytics, attribution and CRM tools | Same. |
| `src/app/services/page.tsx` (meta description) | …plus MVP builds and tracking implementation: one path… | …plus MVP builds and tracking plans: one path… | Same. |
| `src/app/ar/page.tsx` (Arabic offering name) | تنفيذ التتبع وخريطة الأحداث | خطة التتبع وخريطة الأحداث | Arabic version of the same fix. |
| `src/components/diagnostic/Results.tsx` (step 2 text) | …to get the full report, saved to your account. | …to get the full report, with a link to save it to your account. | For a visitor who is not signed in, the report is saved only after they open the emailed link. |

### Found and not changed (needs the owner)

- **The AI agents sentence** (`src/app/page.tsx` and `src/app/ar/page.tsx`, the paragraph under the hero subhead) says AI agents diagnose "continuously" and that "a person reviews and approves every final recommendation". In the code, the diagnostic report is produced by a fixed scoring and rules engine at the moment the visitor submits (`src/lib/diagnostic/engine.ts`), with no AI call and no human approval step; an advisor reviews a report only when the visitor asks. The owner's wording was first left as written; it was then removed (held back), see Part 6.
- **Case-study text** in `src/content/case-studies.ts` says "tracking implementation" and is hidden while `SHOW_CASE_STUDIES` is false. Review it before turning the flag on.
- **Older text outside this PR** that makes data-handling statements while the privacy notice is a draft: the diagnostic landing "Private" and "Yours to delete" promises (`src/components/diagnostic/DiagnosticLanding.tsx`) and the data answers in `src/content/faq.ts` and `src/app/ar/page.tsx`. They were not changed.
- Smaller points, left as the owner wrote them: "reviewed with your team every week" (how-we-work), "Data you can trust before you scale" (tracking offer line), and "How a Growx Era engagement runs" in the how-we-work meta description.

## Intake pause (PROPOSAL, branch `site/intake-pause`)

A switch that pauses public data intake while the privacy notice is still a draft. **Shipping this code changes nothing live.** Only the exact value `false` (trimmed, any case) pauses. Unset, empty, `true` or anything else means everything works as today.

### Pause

1. In Vercel, open the project, then Settings, then Environment Variables.
2. Add `LEAD_INTAKE_ENABLED` with the value `false` for **Production**.
3. Redeploy production. Some pages are built ahead of time, so the new value only takes effect on a new deploy.

### Resume

1. Delete `LEAD_INTAKE_ENABLED` (or set it to `true`) for Production.
2. Redeploy production.

### What changes while paused

| Area | Behaviour |
|------|-----------|
| `POST /api/diagnostic`, `/api/leads`, `/api/advisor`, `/api/booking`, `/api/auth/request`, `/api/events` | Answer `503` with `{"error":"paused"}` straight away. The body is not read, nothing is stored, no email is sent. `GET /api/booking/slots`, `/api/auth/verify`, the account routes and everything under Studio are untouched. |
| `/diagnostic`, `/contact`, `/advisor`, `/login`, `/signup` | Show a "Coming soon" page instead of the form: "The free Growth Diagnostic is opening soon. We are finishing our privacy notice first." with a link back home. No dates, no prices. |
| Buttons that point to `/diagnostic` | Unchanged. They land on the Coming soon page. |
| Search engines | `noindex, nofollow` on `/diagnostic`, `/contact`, `/advisor` and `/privacy`. These four are removed from `sitemap.xml`. `robots.txt` disallows `/diagnostic`, `/contact`, `/advisor`, `/login` and `/signup`. |
| Arabic | There are no Arabic intake pages. `/ar` links to the English pages, so the Coming soon page is English only. |

When not paused, none of this applies and the site behaves as before.

### Notes

- `/signup` is paused too, because it uses the same sign-in route as `/login`.
- `/privacy` stays visible and readable while paused. It is only marked noindex and left out of the sitemap.
- A robots.txt `Disallow` stops crawlers from reading the `noindex` tag. For pages that are already indexed, remove the `Disallow` lines (in `src/app/robots.ts`) if the goal is to get them out of search faster.
- Not covered by the switch: sign-in links already emailed (`/api/auth/verify`), report pages (`/report/[id]`), `/account` pages and the account profile and delete routes. They only work for people who already have a report or an account.

### Files

New: `src/lib/server/intake.ts`, `src/lib/server/intake.test.ts`, `src/components/site/ComingSoon.tsx`.
Edited: the six API routes above, `src/app/diagnostic/page.tsx`, `contact/page.tsx`, `advisor/page.tsx`, `login/page.tsx`, `signup/page.tsx`, `privacy/page.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`.

### Restore

To remove the switch completely, revert the merge commit of this PR. To turn it off without a code change, remove the variable and redeploy.

### CI test stabilisation (test only)

`src/lib/studio/access.test.ts`, the sign-in test "a code can't be reused", failed once in CI. It builds the authenticator code used at setup from the clock and expects it to be refused later. When the run crossed a 30 second step boundary (the CI run went from 05:18:58 to 05:19:02, across `:00`), the "used" code was a fresh one and was accepted. The product check is correct; the test now pins `Date` to the middle of a step (`freezeMidStep`). No file under `src/lib/studio` other than the test changed. To restore, remove the helper and its one call.
