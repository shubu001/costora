Costora

Smarter AI. Lower Costs. Better Decisions.

Costora is an LLM Cost Optimizer designed to help developers, startups, and businesses understand their AI API spending and explore potential cost-saving opportunities.

Overview

Working with multiple Large Language Model (LLM) providers can make cost management complicated.

Costora aims to simplify this process through workload analysis, model comparisons, and optimization estimates.

Features

* Workload Analysis: Enter monthly requests and token usage.
* Natural Language Intake: Describe an AI workload in plain English.
* Model Comparison: Compare estimated costs across supported models.
* Smart Routing: Explore lower-cost model alternatives.
* Prompt Caching: Estimate potential savings from repeated input tokens.
* Batch Processing: Evaluate eligible workloads for batch discounts.
* Committed Capacity: Model an illustrative 20% discount assumption.
* Optimization Dashboard: View estimated spending and potential savings.
* Lead Capture: Collect business enquiries.
* Shareable Reports: Planned public reports with private information removed.

Some features are still under development. Refer to the project documentation for implementation status.

Technology Stack

* React
* TypeScript
* Vite
* CSS
* Supabase (backend integration in progress)

Getting Started

Prerequisites

* Node.js
* npm
* Git

Installation

Clone the repository:

git clone YOUR_GITHUB_REPOSITORY_URL

Move into the project directory:

cd costora

Install dependencies:

npm install

Start the development server:

npm run dev

Open the local URL displayed in your terminal.

Project Structure

costora/
├── public/
├── src/
│   ├── components/
│   ├── data/
│   ├── optimization/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
├── ARCHITECTURE.md
├── BUILD_LOG.md
├── MODEL_TIERS.md
├── PRICING_SOURCES.md
├── PROMPTS.md
├── GTM.md
├── UNIT_ECONOMICS.md
├── CUSTOMER_CONVERSATIONS.md
├── LANDING_COPY.md
├── METRICS.md
├── RETRO.md
└── TESTS.md

Cost Calculation

Costora estimates API spending using:

* Monthly request volume.
* Average input tokens per request.
* Average output tokens per request.
* Model input and output pricing.

Optimization estimates use documented assumptions. Actual savings depend on workload characteristics and provider implementation.

Security

* API secrets must remain on the backend.
* User inputs must be validated.
* Public reports must not expose private workload information.
* AI API usage must be monitored.

Documentation

See the project documentation for architecture, pricing assumptions, model tiers, prompts, testing, and business strategy.

Current Development Status

Costora’s frontend and initial optimization engine have been developed. Backend integration, automated testing, real AI extraction, and public report functionality remain part of the development work.

Author

Shubham

Full-Stack Developer | Web & Android App Development

License

To be decided.