# Costora — System Architecture

## 1. Project Overview

Costora is an LLM Cost Optimizer that helps businesses understand their AI API spending and identify opportunities to reduce costs.

The application analyzes monthly token usage, compares model pricing, and estimates potential savings through model selection, caching, batching, and intelligent routing.

## 2. Technology Stack

- Frontend: React + TypeScript
- Build Tool: Vite
- Styling: CSS
- Backend: Supabase
- Database: Supabase PostgreSQL
- Server-side Logic: Supabase Edge Functions
- AI Workload Extraction: LLM API through a secure server-side function
- Deployment: Vercel
- Version Control: Git and GitHub

## 3. High-Level Architecture

The application follows a frontend and backend architecture.

1. User enters workload details.
2. The frontend validates the input.
3. Optional AI intake extracts structured workload information.
4. User reviews and confirms extracted values.
5. The deterministic cost engine calculates current and optimized costs.
6. The dashboard displays cost comparisons and estimated savings.
7. Users can submit their details through the lead form.
8. Supabase securely stores lead information.
9. Public reports use shareable URLs without exposing private information.

## 4. Main Application Modules

### A. Workload Input
- AI provider selection
- Model selection
- Monthly API requests
- Average input tokens
- Average output tokens
- Manual workload entry

### B. AI Workload Extraction
- Accepts plain-English descriptions
- Extracts structured workload data
- Validates extracted values
- Allows users to review and edit information
- Provides manual entry as a fallback

### C. Cost Calculation Engine
- Calculates current monthly spending
- Compares alternative model costs
- Estimates model downgrade savings
- Estimates caching savings
- Estimates batch processing savings
- Estimates intelligent routing savings
- Supports committed-capacity discounts
- Prevents double counting of savings

### D. Results Dashboard
- Current monthly spending
- Optimized monthly spending
- Estimated annual savings
- Model comparison
- Cost breakdown
- Savings visualization

### E. Lead Capture
- Collects business contact information
- Validates form submissions
- Stores leads securely
- Uses server-side processing for email notifications
- Includes abuse protection

### F. Public Shareable Reports
- Generates unique report URLs
- Removes private information
- Displays report summaries
- Supports dynamic social sharing previews

## 5. Database Design

Planned database tables:

### leads
- id
- name
- email
- company
- created_at

### reports
- id
- public_id
- report_data
- created_at

Only sanitized report information will be exposed publicly.

## 6. Security

- Never expose secret API keys in frontend code.
- Store secrets in server-side environment variables.
- Validate all incoming user data.
- Apply Row Level Security where appropriate.
- Protect lead submission endpoints against abuse.
- Avoid storing sensitive information in public reports.

## 7. Cost Optimization Principles

Costora uses deterministic calculations for financial estimates.

AI is used only where natural-language extraction is useful. Pricing calculations must not depend on AI-generated guesses.

All pricing assumptions should be documented in PRICING_SOURCES.md.

## 8. Deployment

- Frontend deployment: Vercel
- Database and backend: Supabase
- Source code: GitHub
- CI checks: GitHub Actions

## 9. Future Improvements

- More LLM providers and models
- Historical spending analysis
- Team-based workspaces
- Advanced routing recommendations
- Usage analytics