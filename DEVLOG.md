Costora — Development Log

Project Overview

Project Name: Costora
Tagline: Smarter AI. Lower Costs. Better Decisions.
Project Type: LLM Cost Optimizer
Technology Stack: React, TypeScript, Vite, Supabase, Gemini API, Resend, Vercel.

Development Objective

Build a practical LLM Cost Optimizer that helps developers and businesses understand their AI workload costs, compare model pricing, identify optimization opportunities, and generate shareable cost reports.

Development Progress

Phase 1 — Project Setup

* Initialized the React + TypeScript + Vite project.
* Established the application structure.
* Created the initial landing page and application layout.
* Configured the GitHub repository and deployment workflow.

Phase 2 — Pricing and Cost Calculation

* Created structured model pricing data.
* Added support for multiple AI providers.
* Implemented deterministic workload cost calculations.
* Developed optimization strategies for caching, batching, routing, and committed-capacity discounts.
* Added model comparison functionality.

Phase 3 — AI-Assisted Workload Intake

* Integrated Gemini API through a server-side API endpoint.
* Implemented structured workload extraction.
* Added input validation.
* Enabled users to review and edit extracted values.
* Preserved manual input as a fallback.

Phase 4 — Backend and Lead Capture

* Integrated Supabase for lead storage.
* Configured the lead submission workflow.
* Integrated Resend for email notifications.
* Added basic honeypot protection to the email endpoint.

Phase 5 — Optimization Dashboard

* Developed the cost comparison dashboard.
* Added optimization recommendations.
* Implemented savings calculations.
* Added visual cost comparisons and chart components.
* Optimized chart loading through lazy loading.

Phase 6 — Public Reports

* Implemented shareable public report URLs.
* Integrated public report retrieval.
* Added dynamic Open Graph and Twitter metadata infrastructure.
* Implemented report preview image generation.

Phase 7 — Documentation and Testing

* Created project architecture documentation.
* Documented model tiers and pricing sources.
* Added automated tests.
* Configured GitHub Actions CI workflow.
* Prepared business, unit economics, and go-to-market documentation.

Phase 8 — UI/UX and Branding Improvements

* Established the Costora visual identity.
* Created custom branding and logo assets.
* Developed a dedicated marketing landing page.
* Separated the landing page and optimizer dashboard.
* Added a branded loading experience.
* Improved responsive layouts for mobile and desktop.
* Added social sharing metadata for the main website.

Phase 9 — Performance Optimization

* Conducted desktop and mobile Lighthouse audits.
* Identified oversized logo image assets.
* Converted the logo from PNG to WebP.
* Resized the image to reduce transfer size.
* Improved mobile performance from 67 to 92.

Current Lighthouse Results

Category	Desktop	Mobile
Performance	97	92
Accessibility	100	96
Best Practices	100	100
SEO	100	100

Scores represent recorded production Lighthouse audit results and may vary between runs.

Technical Decisions

* Used deterministic calculations for predictable cost estimates.
* Kept sensitive API credentials on the server side.
* Used Supabase for persistent lead and report data.
* Used lazy loading to separate chart functionality from the main bundle.
* Used responsive image optimization to improve mobile performance.
* Maintained a manual workload input fallback alongside AI-assisted intake.

Current Project Status

* Core application features implemented.
* Backend integrations operational.
* Public deployment available.
* GitHub repository maintained.
* Automated build and test workflow configured.
* Documentation prepared.
* Performance optimization completed.

Remaining Work

* Final mobile responsiveness verification.
* Final documentation review.
* Genuine customer conversations and feedback.
* Final production testing.
* Submission preparation.

Development Philosophy

Costora is designed to make AI cost optimization understandable, practical, and accessible.

The focus throughout development has been on reliable calculations, transparent estimated savings, usable interfaces, and a production-ready experience.