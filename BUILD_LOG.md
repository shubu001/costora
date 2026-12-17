<h1 align="center">Costora — Development Build Log</h1>

<p align="center">
  <img src="./public/costora-logo.webp" alt="Costora logo" width="320" />
</p>

<p align="center">
  <strong>Smarter AI. Lower Costs. Better Decisions.</strong>
</p>

<p align="center">
  <a href="https://costora-ai.vercel.app/">Live Demo</a> •
  <a href="https://github.com/shubu001/costora">GitHub Repository</a>
</p>

---

## Project Details

| Field | Details |
| :--- | :--- |
| **Project** | Costora |
| **Developer** | Shubham |
| **Project Type** | LLM Cost Optimizer |
| **Repository** | [github.com/shubu001/costora](https://github.com/shubu001/costora) |
| **Live Deployment** | [costora-ai.vercel.app](https://costora-ai.vercel.app/) |

---

## Development Milestones

### 1. Project Initialization

- Created the Costora project using React, TypeScript, and Vite.
- Established the initial application structure.
- Created the core landing page and workload analysis interface.
- Set up the GitHub repository and Vercel deployment.

### 2. Workload Analysis Engine

- Implemented workload input for provider, model, monthly requests, and token usage.
- Created model pricing data covering six provider categories.
- Developed deterministic cost calculation logic.
- Added monthly and annual spending estimates.
- Implemented input validation and error handling.

### 3. Optimization Engine

Implemented sequential optimization estimates for:

- Smart model routing.
- Prompt caching.
- Batch processing.
- Committed-capacity discount.

Documented optimization assumptions and added safeguards against double-counting savings.

### 4. Dashboard and Visualization

- Developed the cost optimization dashboard.
- Added current and optimized spending summaries.
- Displayed estimated monthly and annual savings.
- Implemented model cost comparison charts.
- Added alternative model recommendations.

### 5. Backend Integration

- Connected Supabase to the application.
- Created the leads database table.
- Enabled Row Level Security.
- Implemented lead submission.
- Integrated Resend for email notifications.
- Added basic honeypot-based spam protection to the email API endpoint.

### 6. AI-Powered Workload Intake

- Integrated the Google Gemini API through a server-side endpoint.
- Implemented natural-language workload extraction.
- Added structured response validation.
- Added support for extracting provider, model, request volume, and token usage.
- Preserved manual input as a fallback.

### 7. Shareable Reports

- Created a Supabase reports table.
- Implemented report creation and retrieval.
- Developed public report pages.
- Added dynamic Open Graph and Twitter metadata for report sharing.
- Implemented PNG social preview generation.

### 8. Automated Testing and CI

- Integrated Vitest.
- Created automated tests for the cost calculator.
- Implemented eight unit test cases.
- Verified that all eight tests pass.
- Added a GitHub Actions CI workflow to run tests and production builds.

### 9. Landing Page and UI/UX Development

- Developed a dedicated public landing page.
- Separated the public landing page from the application dashboard.
- Created a consistent Costora visual identity.
- Added custom branding, logo integration, and a loading screen.
- Implemented a dark visual theme with a custom background.
- Improved responsive layouts for desktop and mobile devices.
- Added website-level Open Graph and Twitter metadata with a social preview image.

### 10. Performance Optimization

- Conducted Lighthouse performance and quality audits.
- Identified the large logo image as a significant mobile loading issue.
- Converted the logo from PNG to WebP and reduced its dimensions.
- Updated image references and redeployed the application.
- Improved the mobile Lighthouse performance score from **67 to 92**.

#### Latest Lighthouse Results

| Category | Desktop | Mobile |
| :--- | ---: | ---: |
| Performance | 97 | 92 |
| Accessibility | 100 | 96 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

*Lighthouse scores may vary between audit runs and testing conditions.*

### 11. Deployment

- Connected the GitHub repository to Vercel.
- Configured production environment variables.
- Deployed the application publicly.
- Verified the live application and backend integrations.

**Live URL:** [https://costora-ai.vercel.app/](https://costora-ai.vercel.app/)

---

## Current Development Status

| Area | Status |
| :--- | :--- |
| React + TypeScript frontend | Completed |
| Multi-provider pricing data | Implemented |
| Workload cost calculator | Implemented |
| Optimization engine | Implemented |
| Cost comparison dashboard | Implemented |
| Gemini natural-language intake | Implemented |
| Supabase lead capture | Implemented |
| Resend email notifications | Implemented |
| Public shareable reports | Implemented |
| Dynamic social metadata and PNG endpoint | Implemented |
| Website social preview metadata | Deployed |
| Automated unit tests | 8 passing |
| GitHub Actions CI | Passing |
| Public Vercel deployment | Live |
| Responsive UI improvements | Implemented |
| Lighthouse audits | Completed |

---

## Remaining Improvements

- Expand automated test coverage.
- Improve API abuse protection and implement rate limiting.
- Validate social preview behavior across different platforms.
- Conduct and document three genuine customer interviews.
- Continue validating provider pricing and optimization assumptions.
- Monitor performance and accessibility after future updates.

---

## Development Note

This log records implemented functionality, development milestones, and remaining work.

Features are not considered complete solely because they have been planned or documented. Customer interviews and other pending validation activities will only be marked complete after they have actually been conducted.
