Costora — Testing Documentation

1. Overview

Costora uses Vitest for automated unit testing.

The current automated test suite focuses on validating the deterministic cost calculation engine, including token usage calculations, pricing calculations, input validation, and model alternative comparisons.

Testing helps ensure that core calculations produce consistent and predictable results.

2. Test Environment

Component	Technology
Testing Framework	Vitest
Programming Language	TypeScript
Application Framework	React
Build Tool	Vite
Continuous Integration	GitHub Actions

3. Test Execution

Run the following command from the project root:

npm test -- --run

To verify the production build:

npm run build

4. Implemented Automated Test Cases

The cost calculator test suite currently covers eight test cases.

Test No.	Test Case	Expected Behaviour
1	Total token calculation	Calculates total monthly input and output tokens correctly.
2	Monthly and annual cost calculation	Calculates model costs using the configured pricing data.
3	Missing provider validation	Rejects workload input with a missing provider.
4	Zero request validation	Rejects zero monthly requests.
5	Negative token validation	Rejects negative token values.
6	Fractional usage validation	Rejects fractional usage values where whole numbers are required.
7	Model alternative comparison	Returns cheaper alternatives from the same provider.
8	USD formatting	Formats monetary values correctly in USD.

5. Test Results

Latest recorded test execution:

Metric	Result
Total automated tests	8
Passing tests	8
Failed tests	0
Production build	Successful
GitHub Actions CI	Passing

Overall status: All eight implemented automated tests are passing.

6. Manual Testing

In addition to automated unit tests, the following application workflows have been manually tested:

* Workload input and analysis.
* Gemini-powered natural-language workload extraction.
* Review and editing of extracted workload information.
* Optimization result generation.
* Lead form submission.
* Supabase lead storage.
* Resend email notifications.
* Public report creation and retrieval.
* Production application deployment.

Manual testing does not replace automated integration or end-to-end testing.

7. Continuous Integration

Costora uses GitHub Actions for continuous integration.

The workflow automatically executes:

1. Dependency installation.
2. Automated test execution.
3. Production build verification.

The CI workflow is maintained at:

.github/workflows/ci.yml

The latest recorded CI status is passing.

8. Testing Limitations

The current automated test coverage is focused primarily on the cost calculation engine.

The following areas do not yet have dedicated automated integration or end-to-end test coverage:

* Optimization engine.
* Serverless API endpoint validation.
* Supabase lead submission.
* Resend email delivery.
* Public report creation and retrieval.
* Browser-based user workflows.

These areas are currently covered through manual testing where applicable.

9. Future Testing Improvements

Planned improvements include:

* Expand automated test coverage for the optimization engine.
* Add API endpoint validation tests.
* Add integration tests for lead submission.
* Add report creation and retrieval tests.
* Introduce end-to-end browser testing.
* Add regression tests for pricing and optimization changes.

10. Conclusion

Costora currently has eight passing automated unit tests covering its core cost calculation functionality.

The application also uses manual workflow verification and GitHub Actions CI to support development quality.

Further automated testing will be added as the application evolves.