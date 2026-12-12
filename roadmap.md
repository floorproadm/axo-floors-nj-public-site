# GA4 page measurement
- [ ] Add agent integrations (MCP): blocked because the existing external FloorPRO login has no supported authenticated MCP recipe in the current service configuration; preserve the provider and private data, with no public fallback or replacement service enabled.
- [x] Require actual request IP/UA on CAPI sends, preserve available cookies and hashed Lead fields, skip empty data; 40 tests/build pass and real preview function confirms missing-IP skip. Publication requested next; live deployment and Meta receipt require a later check.
- [x] Replace Meta CAPI direct token with linked connector credentials; temporary TEST87766 saved; one actual preview server-function synthetic Lead attempted, rejected by Meta HTTP 400 / code 100 / subcode 2804050. Receipt unconfirmed; no live lead, ads or publishing. Production still requires owner-approved publication.
- [x] Move all public lead submissions to submit_public_lead; 172 tests and simulated Contact/Quiz/Get Started flows verified, spam guards and 2-second retry retained; no live leads or publishing. External RPC execution remains unverified without a live submission.
- [x] Shorten only New Installation to flooring type (2), materials (3), area/stairs (4), timeline (5), contact/consent (6), then saved confirmation; 84 tests and 375px/1280px simulated flows pass, no live submissions or publishing.
- [x] Owner-approved guided Get Started: archived Welcome, quiz-style branched steps, validated same-lead notes; 87 tests and eight 375px/1280px synthetic branch flows pass, preview build OK; media previews only, awaiting visual approval, no publication.
- [x] Compact Get Started: multi-service checkboxes and exclusive archived consultation key; 48 tests and 375px/1280px synthetic single-save/notification checks pass, preview build OK; awaiting visual approval, no publishing or live leads.
- [x] Remove only /campaign, /builder-offer and /axo-pages without archives or publishing; surviving pages and sitemap verified, 33 tests pass; existing wildcard returns HTTP 200 with a 404 screen (separate SEO follow-up).
- [x] Compact Get Started enhancements: Email reordered; local-only photo previews and 33 tests/mobile-desktop checks pass; archive unchanged; no live submissions or publishing.
- [x] Point the /hub "Get Your Free Estimate" button to /get-started (was /contact); verified in preview, nothing published.
- [ ] Enable secure photo attachments: blocked by unavailable read-only external storage/policy access and missing verified lead-scoped upload authorization; requires separate owner approval for any necessary storage/policy/schema/FloorPRO changes.
- [x] Phase 1B Step B: verify questionnaire archive, replace only Get Started, and validate synthetic submissions and mobile/desktop preview without publishing.
- [x] Install one shared Google tag using the saved Measurement ID.
- [x] Measure public page navigation with sanitized URLs and campaign attribution.
- [x] Test initialization, local navigation counts, privacy, and existing page browsing.
- [x] Report required Google settings and published-domain verification status.
- [ ] Eliminate Google-generated duplicate views and Contact conversion: awaiting the owner's GA4 / Google tag settings changes.
- [ ] Verify published-domain collection: awaiting authorized publishing after Google settings are corrected.- [x] Phase 1B website bridge for partial-estimate intake (preview; inert until secret + FloorPRO switch/scheduler)
- [x] Review Phase 1B secret presence, HMAC contract, cookies, failure paths and synthetic tests in preview; Project B secret is present, but read-only authenticated probe returned 401 and production readiness is HOLD.
- [ ] Phase 1B activation: blocked until Project A verifies its live secret/switch, fixes concurrent capture/completion acknowledgements, and agrees a durable suppression/reconciliation contract covering total intake outages; switch, scheduler and publishing require separate owner approval.

# Installation preview
- [x] Build isolated /installation-v2 with authentic media and illustrated layouts/materials.
- [x] Verify SSR/noindex, 115 tests, automatic build OK, and 375px/1280px UI/FAQ/CTA navigation without overflow, publishing or live submissions.

# Installation promotion
- [x] Update /stairs with all eight approved sections, authentic staircase photos, isolated styling, SSR metadata and sitemap entry; 375px/1280px images, FAQs/keyboard, horizontal galleries and CTA navigation pass; 117 tests and automatic production build OK; not published.
- [x] Promote the latest approved installation page intact to /installation; replace legacy copy and redirect both old URLs.
- [x] Update only navigation destinations and verify SSR, metadata, sitemap, mobile/desktop parity, full tests and automatic production build; do not publish.

# Approved public-site corrections
- [x] Correct SMS icons, footer social links and official public contact email.
- [x] Reuse the mobile estimate bar on the four isolated service pages without changing other bars.
- [x] Correct the existing homepage dust differential data (not currently rendered); nine mobile pages, four desktop pages and estimate navigation verified, 13 tests passed; no leads or publication.

# Public estimate layout
- [x] Update only public estimate presentation and click-to-open signing, preserving RPC/security and other PDF consumers.
- [x] Verify 393px/1280px, recalculated consent total, signature validation/clear/undo, single mocked signing call, expired/declined/signed/invalid states and PDF download; three calculation tests pass, no real signatures or publication.

- [ ] Request Changes: FloorPRO snapshot confirms email/phone links only, no internal estimate-change submission; awaiting owner choice to copy that behavior or keep disabled until FloorPRO provides an internal contract.
