# AtlasPoint Digital rebuild — completion checklist

Status is evidence-based. A checkbox is checked only after the item was implemented and the stated verification completed. A staging website is not a production launch.

## Source inventory
- [x] Read the original Base44 service records (6 categories).
- [x] Read approved pricing (11 entries).
- [x] Read FAQ records (16 entries).
- [x] Read portfolio records (8 projects).
- [x] Preserve recorded contact details, social profiles and GA4 ID in static source data.
- [ ] Independently verify every portfolio URL and live destination.
- [ ] Confirm whether there are other approved services, products or current legal terms outside the retrieved records.

## Design and public pages
- [ ] New visual design system reviewed at desktop, tablet and mobile widths.
- [ ] Homepage: hero, growth flow, calculator, systems, development services, industries, FlowPilot, portfolio, process, pricing, FAQ, audit and footer.
- [ ] Seven system pages: website conversion; lead reactivation; reviews and referrals; instant lead follow-up; AI receptionist; AI sales coach; advertising and lead generation.
- [ ] Full development service index and dedicated page for each preserved service.
- [ ] Industry index and 20 dedicated industry pages.
- [ ] Solutions, pricing, product directory, portfolio index and eight project pages.
- [ ] About, how it works, resources, blog status, FAQ, audit, website audit and AI readiness pages.
- [ ] Business technology assessment, service recommender, package builder and cost estimator.
- [ ] Contact, start a project, consultation request, support and social links pages.
- [ ] Client portal preview; login, registration and account-settings boundaries stated clearly.
- [ ] Privacy, terms, cookies, accessibility and custom 404 pages.
- [ ] Direct page URLs, mobile menu, navigation and footer links reviewed.

## Tools and demonstrations
- [ ] Eight calculator formulas, assumptions, zero-input behavior and percentage labels manually verified.
- [ ] Growth and AI readiness assessments retain answers only in the browser and produce useful next steps.
- [ ] CRM, receptionist, lead follow-up, review, sales coaching and advertising demos reviewed for fictional data labels.
- [ ] Receptionist responses tested for unsafe certainty, human handoff and out-of-scope questions.
- [ ] No review gating, deceptive claims, real customer data, messages or ad spend used.

## FlowPilot and integrations
- [x] Inspected FlowPilot repository README, backend code, migration files and GitHub workflow structure.
- [ ] Live Supabase schema inspected (connected read-only credential failed authentication in this session).
- [ ] Decide and document service boundary between AtlasPoint site and FlowPilot workspace.
- [ ] Connect secure authentication and verify organization / tenant isolation with test users.
- [ ] Map leads, contacts, pipelines, campaigns, reviews, referrals, coaching and reports to existing FlowPilot schema.
- [ ] Configure appointment/calendar, email, SMS, voice, advertising, review profile and analytics providers as approved.
- [ ] Add notifications, team permissions, audit, export, deletion and billing controls after security review.
- [ ] Verify integration secrets remain server-side and no provider sends occur in testing.

## Security, compliance and quality
- [ ] Contact and project intake tested on supported devices and mail clients.
- [ ] Anti-spam and server-side form handling selected and tested if forms move beyond email drafts.
- [ ] Consent, unsubscribe and suppression behavior reviewed before reactivation campaigns.
- [ ] Transcript recording consent, privacy and data retention reviewed before sales-coaching use.
- [ ] Final privacy, terms, cookie and accessibility statements reviewed for the operating jurisdictions and providers.
- [ ] Keyboard, screen reader, contrast, zoom, reduced-motion and responsive acceptance review completed.
- [ ] Performance, browser console, link, asset and broken-route review completed.
- [ ] Analytics opt-in, lead/consultation/project-intake event behavior verified.
- [ ] XML sitemap, robots, canonical links, social previews and structured data checked on live staging.

## GitHub and release
- [ ] Automated tests pass in local environment and GitHub Actions.
- [ ] GitHub Pages workflow succeeds and public staging URL is verified.
- [ ] Base44 dependency scan passes against generated files.
- [ ] HTTPS and direct route loading verified on public staging.
- [ ] Rollback and DNS transition runbook prepared.
- [ ] Custom domain configured only after staging acceptance; preserve mail DNS records.
- [ ] Production deployment verified without disconnecting the old site prematurely.
- [ ] Final acceptance review completed.
