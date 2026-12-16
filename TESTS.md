# Costora — Testing Plan

## 1. Testing Objective

This document describes the testing strategy for Costora.

The goal is to verify that workload inputs, cost calculations, optimization recommendations, database operations, and report sharing work correctly.

## 2. Unit Tests

The following test cases will be implemented for the cost calculation engine.

| Test ID | Test Case | Expected Result |
|---|---|---|
| TC01 | Calculate input token cost | Correct input cost |
| TC02 | Calculate output token cost | Correct output cost |
| TC03 | Calculate total monthly cost | Correct combined cost |
| TC04 | Compare two different models | Correct cost comparison |
| TC05 | Calculate model downgrade savings | Correct savings estimate |
| TC06 | Calculate caching savings | No double counting |
| TC07 | Calculate batch processing savings | Correct optimized cost |
| TC08 | Apply committed-capacity discount | Correct discount |
| TC09 | Handle zero token usage | Zero cost |
| TC10 | Reject negative token values | Validation error |

## 3. Input Validation Tests

- Provider selection must be valid.
- Model selection must be valid.
- Token values must not be negative.
- API request count must be valid.
- Missing required fields must be rejected.
- Invalid AI-extracted data must not be applied automatically.

## 4. Integration Tests

- Verify frontend and Supabase connectivity.
- Verify secure lead submission.
- Verify server-side AI workload extraction.
- Verify public report generation.
- Verify that private information is not exposed in public reports.

## 5. Security Tests

- Confirm secret API keys are not exposed in frontend code.
- Confirm environment files are excluded from Git.
- Verify database access policies.
- Validate incoming form submissions.
- Check public report data for private information.

## 6. Performance Tests

- Check application loading performance.
- Check responsive layout on mobile and desktop.
- Check Lighthouse performance, accessibility, best practices, and SEO.

## 7. Testing Status

Status: Planned

Tests will be implemented and executed during development. Results will be updated here after verification.