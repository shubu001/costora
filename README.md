Costora

Smarter AI. Lower Costs. Better Decisions.

Costora is an LLM Cost Optimizer that helps developers, startups, and businesses understand their AI API spending, compare model costs, and discover potential savings through intelligent workload analysis.

<p align="center">
  <a href="https://costora-ai.vercel.app/">Live Demo</a> •
  <a href="https://github.com/shubu001/costora">GitHub Repository</a>
</p>

⸻

Overview

As businesses increasingly integrate Large Language Models (LLMs) into their applications, managing AI API costs becomes an important challenge.

Different providers offer different pricing structures, models, and optimization opportunities. Choosing the right model and managing workloads efficiently can significantly affect operational expenses.

Costora simplifies this process by providing workload analysis, AI-powered input extraction, model comparisons, and an optimization dashboard that estimates potential cost savings.

Key Features

* Workload Analysis: Calculate estimated monthly and annual AI API expenses using request volume and token usage.
* AI-Powered Natural Language Intake: Describe workloads in plain English and extract structured information using the Gemini API.
* Multi-Provider Model Comparison: Compare estimated pricing across six supported provider categories.
* Smart Model Routing: Explore lower-cost model alternatives for suitable workloads.
* Prompt Caching: Estimate savings from repeated input tokens.
* Batch Processing: Evaluate eligible workloads using documented batch-discount assumptions.
* Committed Capacity: Estimate potential savings using an illustrative 20% discount assumption.
* Optimization Dashboard: View current spending, optimized spending, and estimated savings.
* Visual Cost Comparison: Compare model costs through an interactive chart.
* Lead Capture: Collect business enquiries using Supabase and email notifications through Resend.
* Shareable Reports: Generate public report links with dynamic Open Graph and Twitter metadata.

Supported AI Providers

Costora currently includes six provider categories:

Provider	Supported Category
OpenAI	Proprietary LLMs
Anthropic	Claude Models
Google Gemini	Gemini Models
Mistral	Mistral Models
DeepSeek	DeepSeek Models
Hosted Open-Weight	Open-weight models

Model pricing and tier classifications are maintained in the project data and documented in PRICING_SOURCES.md and MODEL_TIERS.md.

Technology Stack

Technology	Purpose
React	Frontend development
TypeScript	Type-safe application logic
Vite	Development and build tooling
CSS	User interface styling
Supabase	Database and backend integration
Google Gemini API	Natural-language workload extraction
Resend	Email notifications
Vercel	Deployment and serverless API functions
Vitest	Automated testing
GitHub Actions	Continuous integration

Getting Started

Prerequisites

Make sure you have installed:

* Node.js
* npm
* Git
* A code editor such as Visual Studio Code

1. Clone the Repository

git clone https://github.com/shubu001/costora.git

2. Navigate to the Project

cd costora

3. Install Dependencies

npm install

4. Configure Environment Variables

Create a .env.local file in the project root and configure the required environment variables.

VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_key
GEMINI_API_KEY=your_gemini_api_key
RESEND_API_KEY=your_resend_api_key

Important: Never commit .env.local or expose private API keys in frontend code. Server-side secrets must remain on the backend.

5. Start the Development Server

npm run dev

Open the local URL displayed in your terminal.

6. Run Automated Tests

npm test -- --run

7. Create a Production Build

npm run build

Project Structure

costora/
│
├── api/
│   ├── parse-workload.ts
│   ├── send-lead-email.ts
│   ├── share/
│   └── og/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── CostComparisonChart.tsx
│   │   ├── WorkloadIntake.tsx
│   │   ├── LeadCapture.tsx
│   │   └── PublicReport.tsx
│   │
│   ├── data/
│   │   └── modelPricing.ts
│   │
│   ├── lib/
│   │   ├── supabase.ts
│   │   ├── emailService.ts
│   │   └── reportService.ts
│   │
│   ├── optimization/
│   │   └── optimizationEngine.ts
│   │
│   ├── utils/
│   │   ├── costCalculator.ts
│   │   └── costCalculator.test.ts
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── ARCHITECTURE.md
├── BUILD_LOG.md
├── CUSTOMER_CONVERSATIONS.md
├── GTM.md
├── LANDING_COPY.md
├── METRICS.md
├── MODEL_TIERS.md
├── PRICING_SOURCES.md
├── PROMPTS.md
├── RETRO.md
├── TESTS.md
├── UNIT_ECONOMICS.md
├── README.md
└── vercel.json

Cost Calculation Methodology

Costora estimates model spending using:

* Monthly API request volume.
* Average input tokens per request.
* Average output tokens per request.
* Model-specific input and output token pricing.

The basic calculation is:

Monthly Cost = Input Token Cost + Output Token Cost

Optimization estimates are calculated using sequential optimization stages:

1. Smart model routing.
2. Prompt caching.
3. Batch processing.
4. Committed-capacity discount.

The optimization engine avoids double-counting savings and applies documented assumptions.

Note: All results are estimates, not guaranteed savings. Actual costs depend on provider pricing, workload characteristics, model availability, and implementation details.

Security and Privacy

Costora follows several security practices:

* Private API credentials are stored in server-side environment variables.
* User inputs are validated before processing.
* Lead records are stored through Supabase with Row Level Security enabled.
* Public reports contain summarized workload information rather than private user details.
* A basic honeypot mechanism is used to discourage automated spam submissions.

Testing and Continuous Integration

Costora uses Vitest for automated unit testing.

Current automated test coverage includes:

* Token usage calculations.
* Monthly and annual cost calculations.
* Input validation.
* Invalid usage rejection.
* Model alternative comparisons.
* USD formatting.

Current test results: 8 passing tests.

GitHub Actions automatically runs the test suite and production build when changes are pushed to the repository.

Project Documentation

Additional project documentation:

File	Description
ARCHITECTURE.md	Application architecture
BUILD_LOG.md	Development progress
TESTS.md	Testing strategy and results
PRICING_SOURCES.md	Model pricing references
MODEL_TIERS.md	Model classification
PROMPTS.md	AI prompt documentation
GTM.md	Go-to-market strategy
UNIT_ECONOMICS.md	Business economics
CUSTOMER_CONVERSATIONS.md	Customer interview records
LANDING_COPY.md	Product messaging
METRICS.md	Product success metrics
RETRO.md	Project retrospective

Future Improvements

Potential areas for further development:

* Expanded automated and end-to-end testing.
* More advanced workload optimization.
* Additional model providers and pricing updates.
* Improved API abuse protection and rate limiting.
* More detailed workload analytics.
* Enhanced social sharing previews.

Author

Shubham

Full-Stack Developer | Web & Android App Development

* GitHub: @shubu001
* Portfolio: shubhamhub.vercel.app

License

This project is currently developed as part of a web development internship assignment. License terms are yet to be finalized.