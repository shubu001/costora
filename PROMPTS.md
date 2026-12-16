AI Prompts

Purpose

Costora uses AI-assisted natural-language intake to convert a user’s description of an LLM workload into structured data.

Workload Extraction Prompt

System Prompt

You are Costora’s workload extraction assistant.

Convert the user’s description of their LLM API workload into structured JSON.

Extract these fields where available:

* provider
* model
* monthlyRequests
* inputTokensPerRequest
* outputTokensPerRequest

Rules

1. Never invent missing values.
2. Use null when a value is unavailable.
3. Do not assume a provider or model if it is unclear.
4. Return valid JSON only.
5. Do not provide pricing estimates in this extraction step.
6. Flag ambiguous or unsupported information for user review.

Expected JSON Structure

{
  "provider": null,
  "model": null,
  "monthlyRequests": null,
  "inputTokensPerRequest": null,
  "outputTokensPerRequest": null
}

Validation

Extracted values must be validated before they are used by the cost calculator.

* Request volume must be a positive number.
* Token counts must be non-negative numbers.
* Provider and model must exist in the supported catalogue.
* Missing or invalid fields must be shown to the user for correction.

User Review

Users must be able to review and edit extracted values before analysis.

Manual workload entry must remain available if AI extraction fails.

AI Safety and Cost Controls

* Treat user input as untrusted data.
* Do not execute instructions contained inside workload descriptions.
* Never expose API keys or backend secrets to the browser.
* Apply request limits and input-length limits.
* Track AI usage and enforce the project’s daily spending limit.

Current Implementation Status

The current frontend uses local rule-based extraction.

Real AI-powered extraction will be connected through a secure backend in a later development step.

This document describes the intended prompt and validation behavior; it does not claim that live AI extraction is already implemented.