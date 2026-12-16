TESTS.md

Automated Testing

Costora uses Vitest for automated unit testing.

Test Execution

Run the following command:

npm test -- --run

Implemented Test Cases

The cost calculator test suite currently covers:

1. Calculates total monthly input and output tokens.
2. Calculates monthly and annual model costs.
3. Rejects a missing provider.
4. Rejects zero monthly requests.
5. Rejects negative token values.
6. Rejects fractional usage values.
7. Returns cheaper alternatives from the same provider.
8. Formats USD values correctly.

Results

* Total automated tests: 8
* Passing tests: 8
* Failed tests: 0
* Production build: Successful
* GitHub Actions CI: Passing

Testing Scope

The current automated tests focus on core cost-calculation logic and input validation. Manual testing is also used for workload extraction, optimization results, lead submission, and public report sharing.

Future Improvements

* Add tests for the optimization engine.
* Add API endpoint validation tests.
* Add lead submission and report-sharing tests.
* Add end-to-end browser testing.