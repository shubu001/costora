Costora — System Architecture

1. Project Overview

Costora is an LLM Cost Optimizer that helps developers, startups, and businesses understand their AI API spending and identify opportunities to reduce costs.

The application analyzes workload requirements, compares model pricing, and estimates potential savings through intelligent model selection, prompt caching, batch processing, routing, and committed-capacity discounts.

Product tagline: Smarter AI. Lower Costs. Better Decisions.

2. Technology Stack

Layer	Technology
Frontend	React + TypeScript
Build Tool	Vite
Styling	CSS
Database	Supabase PostgreSQL
Backend Services	Supabase
Server-side API Endpoints	Vercel Serverless Functions
AI Workload Extraction	Google Gemini API
Email Notifications	Resend
Automated Testing	Vitest
CI/CD	GitHub Actions
Deployment	Vercel
Version Control	Git and GitHub

3. High-Level Architecture

Costora follows a frontend, serverless API, and database architecture.

Main Application Flow

1. User enters workload details manually or describes their workload in plain English.
2. The frontend validates manually entered information.
3. AI workload intake sends the description to a server-side Vercel API endpoint.
4. The endpoint communicates with the Gemini API and returns structured workload information.
5. The user reviews and edits extracted values before applying them.
6. The deterministic cost engine calculates current and optimized costs.
7. The optimization engine evaluates available cost-saving strategies.
8. The dashboard displays estimated spending, savings, and model comparisons.
9. Users can generate public shareable reports.
10. Interested users can submit their contact information through the lead form.

4. Main Application Modules

A. Workload Input

Responsible for collecting the information required for cost analysis.

* AI provider selection.
* Model selection.
* Monthly API requests.
* Average input tokens.
* Average output tokens.
* Manual workload entry.
* Input validation.

B. AI Workload Extraction

Uses the Google Gemini API through a server-side Vercel endpoint.

* Accepts plain-English workload descriptions.
* Extracts structured workload information.
* Validates the returned structure.
* Supports provider, model, request volume, and token usage extraction.
* Allows users to review and edit extracted values.
* Provides manual entry as a fallback.

AI assists with information extraction; it does not determine the final financial calculations.

C. Cost Calculation Engine

A deterministic calculation module responsible for estimating AI API costs.

* Calculates current monthly spending.
* Estimates annual spending.
* Compares alternative model costs.
* Evaluates model downgrade savings.
* Estimates prompt caching savings.
* Estimates batch processing savings.
* Evaluates intelligent routing savings.
* Supports committed-capacity discount assumptions.
* Applies sequential optimization logic to avoid double-counting savings.

D. Optimization Engine

Evaluates potential cost-saving strategies using predefined rules and assumptions.

The engine processes optimization opportunities sequentially and estimates the impact of applicable strategies.

Optimization results are estimates, not guaranteed reductions in actual provider invoices.

E. Results Dashboard

Displays the results of workload analysis.

* Current monthly spending.
* Optimized monthly spending.
* Estimated annual savings.
* Cost breakdown.
* Alternative model recommendations.
* Model cost comparisons.
* Savings visualization.

F. Lead Capture

Collects contact information from interested users.

* Collects business contact information.
* Validates form submissions.
* Stores lead records in Supabase.
* Uses a Vercel serverless API endpoint for Resend email notifications.
* Includes basic honeypot-based spam protection on the email endpoint.

G. Public Shareable Reports

Allows users to share workload analysis results through public URLs.

* Generates unique report identifiers.
* Stores report data in Supabase.
* Retrieves reports for public viewing.
* Excludes private contact information from public report content.
* Provides dynamic Open Graph and Twitter metadata through a server-side sharing endpoint.
* Generates PNG social preview images.

5. Database Design

Costora uses Supabase PostgreSQL for persistent application data.

A. leads

Stores contact information submitted through the lead capture form.

Expected fields include:

* id
* name
* email
* company
* created_at

B. reports

Stores data associated with shareable workload reports.

Expected fields include:

* id
* public_id
* report_data
* created_at

The actual database schema and constraints are defined in Supabase.

Only the information required for public report presentation should be exposed through public report access.

6. Server-side API Architecture

Costora uses Vercel serverless functions for server-side operations.

Endpoint	Responsibility
/api/parse-workload	Processes natural-language workload descriptions using Gemini
/api/send-lead-email	Sends lead notification emails using Resend
/api/share/:id	Provides social-sharing metadata for reports
/api/og/:id	Generates PNG social preview images

These endpoints keep third-party API secrets outside the browser environment.

7. Security and Data Protection

* Secret API keys are stored in server-side environment variables.
* Frontend code does not contain private API credentials.
* Supabase Row Level Security is enabled for the leads table.
* Incoming workload data is validated before processing.
* AI-generated workload information is reviewed by the user before analysis.
* Basic honeypot protection is implemented on the email notification endpoint.
* Public reports should expose only the information necessary for sharing.
* Production environment variables are configured through Vercel.

Rate limiting and stronger API abuse protection remain future improvements.

8. Cost Optimization Principles

Costora follows a deterministic approach to financial calculations.

* Model pricing is maintained in application pricing data.
* Cost calculations use defined input and output token rates.
* Optimization strategies use documented assumptions.
* Savings are calculated through sequential optimization steps.
* Double-counting of optimization savings is avoided.
* AI is used for workload extraction, not for inventing financial results.
* Pricing assumptions and references are documented in PRICING_SOURCES.md.

All savings are estimates and depend on workload characteristics and provider pricing.

9. Testing and Continuous Integration

* Vitest is used for automated unit testing.
* The cost calculator has eight implemented unit test cases.
* GitHub Actions runs automated tests and production builds.
* Production builds are verified before deployment.

10. Deployment Architecture

Component	Platform
Frontend application	Vercel
Serverless API endpoints	Vercel
Database	Supabase
Email notifications	Resend
AI workload extraction	Google Gemini API
Source code	GitHub
CI workflow	GitHub Actions

Production URL: https://costora-ai.vercel.app/

Repository: https://github.com/shubu001/costora

11. Future Improvements

* Additional LLM providers and model pricing support.
* Historical spending analysis.
* Team-based workspaces.
* Advanced routing recommendations.
* Stronger API rate limiting and abuse protection.
* Expanded automated test coverage.
* Usage analytics and product performance monitoring.