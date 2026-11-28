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
- [x] Automated tests pass in the local environment and GitHub Actions (4 tests).
- [x] GitHub Pages workflow succeeds and the public staging URL is verified.
- [x] Base44 dependency scan passes against generated files.
- [x] HTTPS verified on public staging.
- [x] Direct loading and content verified for home, one system page, the lost-revenue calculator and the receptionist demonstration.
- [ ] Direct loading and content verified for every generated route.
- [ ] Rollback and DNS transition runbook prepared.
- [ ] Custom domain configured only after staging acceptance; preserve mail DNS records.
- [ ] Production deployment verified without disconnecting the old site prematurely.
- [ ] Final acceptance review completed.

## Page-by-page acceptance checklist

Each route below has implementation tracked separately from acceptance. The site generator currently emits 107 routes. Do not mark acceptance items complete from a successful build alone.

### Business Growth Systems & Digital Technology Partner
- [x] Dedicated route and page content implemented: `index.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Business Growth Systems
- [x] Dedicated route and page content implemented: `business-growth-systems.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Development & Technology Services
- [x] Dedicated route and page content implemented: `development-technology-services.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Industries
- [x] Dedicated route and page content implemented: `industries.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Solutions
- [x] Dedicated route and page content implemented: `solutions.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Pricing
- [x] Dedicated route and page content implemented: `pricing.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Products
- [x] Dedicated route and page content implemented: `products.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Portfolio
- [x] Dedicated route and page content implemented: `portfolio.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### About AtlasPoint Digital
- [x] Dedicated route and page content implemented: `about.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### How It Works
- [x] Dedicated route and page content implemented: `how-it-works.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Resources
- [x] Dedicated route and page content implemented: `resources.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Blog
- [x] Dedicated route and page content implemented: `blog.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Frequently Asked Questions
- [x] Dedicated route and page content implemented: `faq.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Free Business Growth Audit
- [x] Dedicated route and page content implemented: `free-business-growth-audit.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Website Audit
- [x] Dedicated route and page content implemented: `website-audit.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### AI Readiness Assessment
- [x] Dedicated route and page content implemented: `ai-readiness-assessment.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Business Technology Assessment
- [x] Dedicated route and page content implemented: `business-technology-assessment.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Service Recommendation Tool
- [x] Dedicated route and page content implemented: `service-recommendation.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Custom Package Builder
- [x] Dedicated route and page content implemented: `package-builder.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Project Cost Estimator
- [x] Dedicated route and page content implemented: `project-estimator.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Contact
- [x] Dedicated route and page content implemented: `contact.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Start a Project
- [x] Dedicated route and page content implemented: `start-a-project.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Book a Consultation
- [x] Dedicated route and page content implemented: `book-a-consultation.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Client Portal
- [x] Dedicated route and page content implemented: `client-portal.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Login
- [x] Dedicated route and page content implemented: `login.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Registration
- [x] Dedicated route and page content implemented: `register.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Account Settings
- [x] Dedicated route and page content implemented: `account-settings.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Privacy Policy
- [x] Dedicated route and page content implemented: `privacy-policy.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Terms and Conditions
- [x] Dedicated route and page content implemented: `terms-and-conditions.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Cookie Policy
- [x] Dedicated route and page content implemented: `cookie-policy.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Accessibility Statement
- [x] Dedicated route and page content implemented: `accessibility-statement.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Support
- [x] Dedicated route and page content implemented: `support.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Social Links
- [x] Dedicated route and page content implemented: `social-links.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Website Development & Conversion
- [x] Dedicated route and page content implemented: `systems/website-development-conversion.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Lead Reactivation
- [x] Dedicated route and page content implemented: `systems/lead-reactivation.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Reviews & Referrals
- [x] Dedicated route and page content implemented: `systems/reviews-referrals.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Instant Lead Follow-Up
- [x] Dedicated route and page content implemented: `systems/instant-lead-follow-up.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### AI Receptionist
- [x] Dedicated route and page content implemented: `systems/ai-receptionist.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### AI Sales Coach
- [x] Dedicated route and page content implemented: `systems/ai-sales-coach.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Advertising & Lead Generation
- [x] Dedicated route and page content implemented: `systems/advertising-lead-generation.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Website Design & Development
- [x] Dedicated route and page content implemented: `services/website-design-development.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Website Redesigns
- [x] Dedicated route and page content implemented: `services/website-redesigns.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Mobile App Development
- [x] Dedicated route and page content implemented: `services/mobile-app-development.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Web Application Development
- [x] Dedicated route and page content implemented: `services/web-application-development.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Custom Business Software
- [x] Dedicated route and page content implemented: `services/custom-business-software.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### AI Solutions
- [x] Dedicated route and page content implemented: `services/ai-solutions.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### AI Chatbots & Assistants
- [x] Dedicated route and page content implemented: `services/ai-chatbots-assistants.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Automation & Integrations
- [x] Dedicated route and page content implemented: `services/automation-integrations.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Digital Strategy
- [x] Dedicated route and page content implemented: `services/digital-strategy.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### E-commerce Development
- [x] Dedicated route and page content implemented: `services/ecommerce-development.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Search Engine Optimization
- [x] Dedicated route and page content implemented: `services/search-engine-optimization.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### CRM Development
- [x] Dedicated route and page content implemented: `services/crm-development.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Internal Business Tools
- [x] Dedicated route and page content implemented: `services/internal-business-tools.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Customer Portals
- [x] Dedicated route and page content implemented: `services/customer-portals.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Educational Applications
- [x] Dedicated route and page content implemented: `services/educational-applications.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Subscription Platforms
- [x] Dedicated route and page content implemented: `services/subscription-platforms.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Database Development
- [x] Dedicated route and page content implemented: `services/database-development.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### API Integrations
- [x] Dedicated route and page content implemented: `services/api-integrations.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Website Maintenance
- [x] Dedicated route and page content implemented: `services/website-maintenance.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Hosting & Domain Setup
- [x] Dedicated route and page content implemented: `services/hosting-domain-setup.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Analytics & Conversion Tracking
- [x] Dedicated route and page content implemented: `services/analytics-conversion-tracking.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Accessibility Improvements
- [x] Dedicated route and page content implemented: `services/accessibility-improvements.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Technology Consulting
- [x] Dedicated route and page content implemented: `services/technology-consulting.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Business Email & Domain
- [x] Dedicated route and page content implemented: `services/business-email-domain.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Digital Infrastructure
- [x] Dedicated route and page content implemented: `services/digital-infrastructure.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Restaurants Growth Systems
- [x] Dedicated route and page content implemented: `industries/restaurants.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Cafés Growth Systems
- [x] Dedicated route and page content implemented: `industries/cafes.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Gyms & Fitness Studios Growth Systems
- [x] Dedicated route and page content implemented: `industries/gyms-fitness-studios.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Personal Trainers Growth Systems
- [x] Dedicated route and page content implemented: `industries/personal-trainers.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Salons & Barbershops Growth Systems
- [x] Dedicated route and page content implemented: `industries/salons-barbershops.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Spas Growth Systems
- [x] Dedicated route and page content implemented: `industries/spas.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Dental Practices Growth Systems
- [x] Dedicated route and page content implemented: `industries/dental-practices.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Healthcare Practices Growth Systems
- [x] Dedicated route and page content implemented: `industries/healthcare-practices.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Real Estate Agencies Growth Systems
- [x] Dedicated route and page content implemented: `industries/real-estate-agencies.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Contractors Growth Systems
- [x] Dedicated route and page content implemented: `industries/contractors.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Home Service Businesses Growth Systems
- [x] Dedicated route and page content implemented: `industries/home-service-businesses.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Cleaning Companies Growth Systems
- [x] Dedicated route and page content implemented: `industries/cleaning-companies.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Automotive Businesses Growth Systems
- [x] Dedicated route and page content implemented: `industries/automotive-businesses.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Retail Stores Growth Systems
- [x] Dedicated route and page content implemented: `industries/retail-stores.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### E-commerce Businesses Growth Systems
- [x] Dedicated route and page content implemented: `industries/ecommerce-businesses.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Professional Services Growth Systems
- [x] Dedicated route and page content implemented: `industries/professional-services.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Educational Organizations Growth Systems
- [x] Dedicated route and page content implemented: `industries/educational-organizations.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Nonprofits Growth Systems
- [x] Dedicated route and page content implemented: `industries/nonprofits.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Startups Growth Systems
- [x] Dedicated route and page content implemented: `industries/startups.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Local Small Businesses Growth Systems
- [x] Dedicated route and page content implemented: `industries/local-small-businesses.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### MathifyX
- [x] Dedicated route and page content implemented: `portfolio/mathifyx.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Friendly Fridge
- [x] Dedicated route and page content implemented: `portfolio/friendly-fridge.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Nereus LLC
- [x] Dedicated route and page content implemented: `portfolio/nereus-llc.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Transcontinental
- [x] Dedicated route and page content implemented: `portfolio/transcontinental.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Gesher LLC
- [x] Dedicated route and page content implemented: `portfolio/gesher-llc.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### European Birch
- [x] Dedicated route and page content implemented: `portfolio/european-birch.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### AllRoad
- [x] Dedicated route and page content implemented: `portfolio/allroad.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Solar Gulf Shipping
- [x] Dedicated route and page content implemented: `portfolio/solar-gulf-shipping.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Lost Revenue Calculator
- [x] Dedicated route and page content implemented: `tools/lost-revenue-calculator.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Missed Lead Calculator
- [x] Dedicated route and page content implemented: `tools/missed-lead-calculator.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Lead Reactivation Opportunity Calculator
- [x] Dedicated route and page content implemented: `tools/lead-reactivation-calculator.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Advertising ROI Calculator
- [x] Dedicated route and page content implemented: `tools/advertising-roi-calculator.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Customer Acquisition Cost Calculator
- [x] Dedicated route and page content implemented: `tools/customer-acquisition-cost-calculator.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Customer Lifetime Value Calculator
- [x] Dedicated route and page content implemented: `tools/customer-lifetime-value-calculator.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Automation Savings Calculator
- [x] Dedicated route and page content implemented: `tools/automation-savings-calculator.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Website Conversion Calculator
- [x] Dedicated route and page content implemented: `tools/website-conversion-calculator.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Interactive CRM Demonstration
- [x] Dedicated route and page content implemented: `demos/crm.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### AI Receptionist Demonstration
- [x] Dedicated route and page content implemented: `demos/ai-receptionist.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Lead Follow-Up Demonstration
- [x] Dedicated route and page content implemented: `demos/lead-follow-up.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Review Automation Demonstration
- [x] Dedicated route and page content implemented: `demos/review-automation.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Sales Coaching Demonstration
- [x] Dedicated route and page content implemented: `demos/sales-coaching.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

### Advertising Dashboard Demonstration
- [x] Dedicated route and page content implemented: `demos/advertising-dashboard.html`.
- [ ] Open the public URL directly and confirm the correct unique content renders.
- [ ] Confirm page title, description, canonical URL and Open Graph preview.
- [ ] Check all page actions, internal links, keyboard use and mobile layout.

## Shared component and feature acceptance
- [ ] Header: mobile menu open/close, focus order, visible focus, route links.
- [ ] Footer: all legal, support, contact and social URLs.
- [ ] Seven system cards: links, detailed capabilities and provider-status statements.
- [ ] Service catalog: every preserved service has a dedicated destination.
- [ ] Industry guides: problem, recommended systems, implementation sequence and relevant metrics.
- [ ] Portfolio entries: source accuracy, supplied URL availability and no unverified outcome claims.
- [ ] Pricing: each approved name, category, starting price and scope notes.
- [ ] Calculators: formula, zero/empty/large inputs, percentage and currency behavior.
- [ ] Assessments: answers remain local and summary language avoids certification claims.
- [ ] Contact intake: field validation and mail draft content on phone and desktop mail clients.
- [ ] Consent: analytics stays off until choice; reject and allow choices persist; event names verified.
- [ ] Demos: all data fictional, interactions responsive, no actual send or external integration.
- [ ] Legal pages: reviewed and approved for current providers and jurisdictions.
- [ ] Accessibility: keyboard-only pass, screen reader landmarks, contrast, zoom and reduced motion.
- [ ] Responsive review: current phone, tablet, desktop and small-window dimensions.
- [ ] SEO review: sitemap links, robots, canonical URL, structured data and sharing preview on staging.
- [ ] Security review: no public secrets, unsafe injection paths, real customer data or unauthorized provider actions.
- [ ] FlowPilot connection: schema, auth, tenant RLS, export/deletion and audit behavior verified with test accounts.
- [ ] Deployment: confirm every generated route returns, check all assets, and document rollback steps. GitHub Actions, HTTPS and selected direct routes are verified.
