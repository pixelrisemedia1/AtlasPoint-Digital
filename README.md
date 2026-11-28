# AtlasPoint Digital — independent website rebuild

An independently hosted, multi-page static website for AtlasPoint Digital. It uses no Base44 runtime, authentication, database, hosting or media dependencies. All page paths are emitted as individual HTML files with unique metadata, canonical URLs, Open Graph fields, organization and breadcrumb structured data, a sitemap and robots file.

## Local development

Requirements: Node.js 20 or later. No runtime package dependencies are required.

```sh
npm test
npm run build
npm run preview
```

Open `http://localhost:4173`. `dist/` contains the static site output. GitHub Actions runs the checks and publishes the artifact to GitHub Pages. The repository's Pages deployment must be enabled for GitHub Actions in repository settings if it is not already enabled.

## Functionality and boundaries

- Browser-only calculators, assessments and fictional workflow demonstrations.
- Contact and project forms prepare an email draft; they do not store or send data.
- The dashboard and five demos use fictional sample data.
- Optional Google Analytics is initialized only after an explicit visitor choice. Confirm the privacy notice and measurement configuration before production.
- The client login, registration and portal are not connected to authentication or client data.
- Email, SMS, voice, calendar, advertising, review-provider and payment integrations need secure provider configuration and end-to-end testing. No advertising, checkout, SMS or phone services are active.
- FlowPilot is a separate repository and existing Supabase-backed project. This public site does not expose credentials or directly connect to its backend.

## Business information carried forward

Existing service categories, approved price entries, FAQ answers, contact information, GA4 measurement ID, social links and eight portfolio records were retrieved from the current Base44 application. Portfolio links have not been independently verified as part of this rebuild.

## Deployment and domain transition

The production domain remains on the current host until the independent staging deployment, routes, forms, accessibility, analytics consent, provider setup, legal review and rollback process are verified. Do not change DNS until the production transition has been explicitly approved. Preserve existing mail-related DNS records.

## Configuration

See `.env.example`. The static build does not read secrets from frontend variables. A future FlowPilot connection must use only a publishable client key in the browser and rely on server-side authorization and database row-level security. Never place service-role keys or provider secrets in this repository's browser code.
