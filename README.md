# Financial Formulas

Financial Formulas is a Coda pack for loan, annuity, amortization, cash flow, date, and fiscal-period calculations. It is intended for spreadsheet-style financial analysis inside Coda.

## Overview

- Purpose: Provide reusable finance formulas for payments, present value, rates, cash flows, and fiscal date logic.
- Inputs: Numeric financial parameters, arrays of cash flows or dates, and fiscal period settings.
- Outputs: Numbers, booleans, and fiscal period labels.
- Audience: Coda users building financial models, planning tools, or reporting workflows.

## Requirements

- Account(s): Coda account.
- Credentials: None.
- External setup: Not applicable.
- Limits: Numerical methods such as `Rate`, `IRR`, and `XIRR` depend on convergence and valid inputs.

## Installation

1. Install the pack in a Coda doc.
2. No authentication is required.
3. Use the formulas directly in your financial model or reporting table.

## Authentication

This pack does not use external authentication.

- Method: None.
- Required scopes or permissions: Not applicable.
- Where credentials are entered in Coda: Not applicable.

## Formulas

| Name                  | Type    | Description                                                | Inputs                                                                 | Returns |
| --------------------- | ------- | ---------------------------------------------------------- | ---------------------------------------------------------------------- | ------- |
| `Payment`             | Formula | Calculates periodic payment amount.                        | Rate, periods, present value, optional future value and timing         | Number  |
| `PresentValue`        | Formula | Calculates present value of a payment stream.              | Rate, periods, payment, optional future value and timing               | Number  |
| `FutureValue`         | Formula | Calculates future value of recurring payments.             | Rate, periods, payment, optional present value and timing              | Number  |
| `Periods`             | Formula | Calculates the number of periods required.                 | Rate, payment, present value, optional future value and timing         | Number  |
| `Rate`                | Formula | Solves for interest rate numerically.                      | Periods, payment, present value, optional future value and timing      | Number  |
| `CumulativeInterest`  | Formula | Sums interest paid over a range of periods.                | Rate, periods, present value, start period, end period, timing         | Number  |
| `CumulativePrincipal` | Formula | Sums principal paid over a range of periods.               | Rate, periods, present value, start period, end period, timing         | Number  |
| `InterestPayment`     | Formula | Returns interest paid in a specific period.                | Rate, period, periods, present value, optional future value and timing | Number  |
| `PrincipalPayment`    | Formula | Returns principal paid in a specific period.               | Rate, period, periods, present value, optional future value and timing | Number  |
| `TotalInterest`       | Formula | Calculates total interest across the full loan life.       | Rate, periods, present value, optional future value and timing         | Number  |
| `PrincipalBalance`    | Formula | Returns remaining principal balance for a period.          | Rate, period, periods, present value, optional future value and timing | Number  |
| `NPV`                 | Formula | Calculates net present value.                              | Discount rate and cash flows                                           | Number  |
| `IRR`                 | Formula | Calculates internal rate of return.                        | Cash flows                                                             | Number  |
| `XIRR`                | Formula | Calculates internal rate of return for dated cash flows.   | Cash flow amounts and dates                                            | Number  |
| `DaysBetweenDates`    | Formula | Returns the number of days between two dates.              | Start date, end date                                                   | Number  |
| `InDateRange`         | Formula | Tests whether a date falls within a range.                 | Date, start date, end date                                             | Boolean |
| `ToFiscal`            | Formula | Converts a date to a fiscal year, quarter, or month label. | Date, first fiscal month, output type                                  | Text    |
| `InFiscal`            | Formula | Tests whether a date belongs to a fiscal period.           | Date, first fiscal month, fiscal period spec                           | Boolean |

## Example usage

### Evaluate a loan payment and payoff pattern

1. Call `Payment()` with the periodic rate, loan term, and principal.
2. Add `CumulativeInterest()` or `PrincipalBalance()` to inspect repayment behavior over time.
3. Use the returned values in a Coda financial model or dashboard.

## Limitations

- Numerical formulas can fail or behave poorly with invalid or non-converging inputs.
- This pack does not fetch market data, exchange rates, or tax rules.
- Results should be validated before use in legal, tax, or other high-stakes workflows.

## Troubleshooting

| Problem                        | Likely cause                                               | Resolution                                                   |
| ------------------------------ | ---------------------------------------------------------- | ------------------------------------------------------------ |
| `Rate`, `IRR`, or `XIRR` fails | Inputs do not converge to a valid solution                 | Check sign conventions, date arrays, and payment assumptions |
| Unexpected sign on result      | Cash inflow and outflow conventions differ from your sheet | Review positive and negative input conventions               |
| Fiscal output looks wrong      | Incorrect first fiscal month or period spec                | Verify fiscal calendar inputs                                |

## Development notes

- Entry point: `src/pack.ts`
- Build: `pnpm run build`
- Lint: `pnpm run lint`
- Test: `pnpm run test`

## Repository

- Source: https://github.com/ramiisaac/coda-pack-financial-formulas
- Issue tracking: https://github.com/ramiisaac/coda-pack-financial-formulas/issues

## License

[MIT](LICENSE). Copyright (c) 2026 Rami Isaac.

## Author

Author: Rami Isaac <https://github.com/ramiisaac>

Last Edited: 2026-03-26
