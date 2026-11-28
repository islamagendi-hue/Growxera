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

## Part 4. Private Studio removed (PROPOSAL, branch `site/remove-studio`)

The owner asked to remove the private Studio (the /studio and /access pages and the LinkedIn post tool on the agent host). No public page imported Studio code, so the public site is unchanged.

**Restore:** everything below is in git history. The last commit before this change is `f50f2cbbe512997956eb77986aaecbdc3cb997bf` (`main` after PR #25). To bring any path back: `git checkout f50f2cbbe512997956eb77986aaecbdc3cb997bf -- <path>`. To undo the whole removal, revert the merge commit of this PR.

### Removed

| Path | What it was |
|------|-------------|
| `src/app/studio` | Studio pages and server actions |
| `src/app/access` | Owner sign-in and setup pages |
| `src/app/api/studio` | Scheduled-publish route |
| `src/lib/studio` | Studio logic, fonts, and its unit tests |
| `src/components/studio` | Studio components |
| `src/proxy.ts` | Host routing for the Studio address |
| `e2e/` (`studio.spec.ts`, `global-setup.ts`) | Studio browser tests |
| `playwright.config.ts` | Browser test config |
| `scripts/studio-setup-link.mjs` | Owner setup-link script (the `scripts/` folder is now gone) |
| `docs/studio` | Studio planning and runbook docs |

### Edited

| File | Change |
|------|--------|
| `next.config.ts` | Removed the Studio host headers, `outputFileTracingIncludes` and the Server Actions body-size limit (only Studio uploads used it; no public page uses Server Actions). Kept the `/specialist` to `/advisor` redirect. |
| `.github/workflows/ci.yml` | Removed the `e2e` job and the `claude/studio-*` push trigger. Lint now runs on `src` only, because `scripts/` no longer exists. |
| `package.json`, `package-lock.json` | Removed the `test:e2e` script and the `@playwright/test` dependency (done with `npm uninstall`). No package was added. |
| `src/lib/server/deployment.test.ts` | Kept the tests that do not import Studio code (the production-only data guard). Removed the two tests that imported removed Studio modules. |
| `README.md` | Removed the row that pointed at the removed Studio folders. |

### Kept on purpose

- `supabase/migrations` and `supabase/activation`: the database keeps its history and the `li_*` tables.
- `docs/linkedin-agent`: kept as asked.
- `src/lib/server/store.ts` and `src/lib/server/deployment.ts`: they still list the `li_*` tables and block them on non-production deployments, so a preview cannot touch that data.
- `HideOnLanding.tsx` and `layout.tsx`: the `HideInStudio` wrapper still matches `/studio` and `/access`, which now return 404. Harmless, left to keep the public layout untouched.
- `.env.example` and `.gitignore`: still mention the Studio variables and Playwright output. Documentation only.

Open PR #24 (Studio weekly plan) will conflict with this removal. It was not touched.
