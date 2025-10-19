# Coda Financial Formulas Pack

A comprehensive collection of financial calculation formulas for Coda, providing essential tools for loan analysis, investment evaluation, cash flow modeling, and fiscal date management. This pack brings Excel-like financial functions directly into your Coda documents with enhanced capabilities for complex financial modeling.

## Features

- **Loan and Annuity Calculations**: Calculate payments, present value, future value, periods, and interest rates
- **Amortization Analysis**: Detailed amortization schedules with interest and principal breakdowns
- **Cash Flow Analysis**: Net Present Value (NPV), Internal Rate of Return (IRR), and Extended IRR calculations
- **Date and Fiscal Period Functions**: Advanced date calculations and fiscal year management
- **Flexible Payment Timing**: Support for both beginning-of-period and end-of-period payment scenarios
- **High Precision**: Accurate financial calculations suitable for professional use

## Installation

1. In your Coda document, click "Packs" in the left sidebar
2. Search for "Financial Formulas" or install this pack directly
3. Click "Install"
4. No authentication required - all calculations are performed locally

## Formula Categories

### Basic Financial Functions

These core functions handle fundamental time value of money calculations.

#### Payment

Calculate the periodic payment amount for loans or annuities.

**Syntax:** `Payment(rate, periods, presentValue, [paymentTiming])`

**Parameters:**

- `rate` (required): Interest rate per period as decimal (e.g., 0.05 for 5%)
- `periods` (required): Total number of payment periods
- `presentValue` (required): Principal amount or present value
- `paymentTiming` (optional): "end" (default) or "beginning" of period

**Example:**

```
Payment(0.005, 360, 200000)  // Monthly payment on $200k, 30-year mortgage at 6% annual (0.5% monthly)
// Returns: -1199.10
```

#### PresentValue

Calculate the present value of an annuity or future sum.

**Syntax:** `PresentValue(rate, periods, payment, [futureValue], [paymentTiming])`

**Parameters:**

- `rate` (required): Interest rate per period as decimal
- `periods` (required): Number of periods
- `payment` (required): Periodic payment amount
- `futureValue` (optional): Future value after final period
- `paymentTiming` (optional): Payment timing ("end" or "beginning")

**Example:**

```
PresentValue(0.08, 10, 1000)  // Present value of $1000 annual payments for 10 years at 8%
// Returns: 6710.08
```

#### FutureValue

Calculate the future value of an investment or annuity.

**Syntax:** `FutureValue(rate, periods, payment, [presentValue], [paymentTiming])`

**Parameters:**

- `rate` (required): Interest rate per period as decimal
- `periods` (required): Number of periods
- `payment` (required): Periodic payment amount
- `presentValue` (optional): Initial investment amount
- `paymentTiming` (optional): Payment timing ("end" or "beginning")

**Example:**

```
FutureValue(0.06, 20, 500, 5000)  // Future value of $5k initial + $500 annual for 20 years at 6%
// Returns: 34394.59
```

#### Periods

Calculate the number of periods required to reach a financial goal.

**Syntax:** `Periods(rate, payment, presentValue, [futureValue], [paymentTiming])`

**Parameters:**

- `rate` (required): Interest rate per period as decimal
- `payment` (required): Periodic payment amount
- `presentValue` (required): Current amount
- `futureValue` (optional): Target future amount
- `paymentTiming` (optional): Payment timing ("end" or "beginning")

**Example:**

```
Periods(0.07, -500, 10000)  // Years to pay off $10k at 7% with $500 monthly payments
// Returns: 23.79
```

#### Rate

Calculate the interest rate for a loan or investment.

**Syntax:** `Rate(periods, payment, presentValue, [futureValue], [paymentTiming], [guess])`

**Parameters:**

- `periods` (required): Number of periods
- `payment` (required): Periodic payment amount
- `presentValue` (required): Principal amount
- `futureValue` (optional): Future value
- `paymentTiming` (optional): Payment timing ("end" or "beginning")
- `guess` (optional): Initial rate estimate (default: 0.1)

**Example:**

```
Rate(360, -1500, 250000)  // Interest rate for $250k loan with $1500 monthly payments over 30 years
// Returns: 0.0051 (approximately 6.12% annual)
```

### Amortization Functions

Detailed analysis of loan payment schedules and principal/interest breakdowns.

#### CumulativeInterest

Calculate total interest paid over a range of periods.

**Syntax:** `CumulativeInterest(rate, periods, presentValue, startPeriod, endPeriod, [paymentTiming])`

**Example:**

```
CumulativeInterest(0.005, 360, 200000, 1, 12)  // Interest paid in first year of mortgage
// Returns: -11943.34
```

#### CumulativePrincipal

Calculate total principal paid over a range of periods.

**Syntax:** `CumulativePrincipal(rate, periods, presentValue, startPeriod, endPeriod, [paymentTiming])`

**Example:**

```
CumulativePrincipal(0.005, 360, 200000, 1, 12)  // Principal paid in first year
// Returns: -2446.86
```

#### InterestPayment

Calculate interest portion of a specific payment.

**Syntax:** `InterestPayment(rate, periods, presentValue, period, [paymentTiming])`

**Example:**

```
InterestPayment(0.005, 360, 200000, 1)  // Interest in first payment
// Returns: -1000.00
```

#### PrincipalPayment

Calculate principal portion of a specific payment.

**Syntax:** `PrincipalPayment(rate, periods, presentValue, period, [paymentTiming])`

**Example:**

```
PrincipalPayment(0.005, 360, 200000, 1)  // Principal in first payment
// Returns: -199.10
```

#### TotalInterest

Calculate total interest over the life of a loan.

**Syntax:** `TotalInterest(rate, periods, presentValue, [paymentTiming])`

**Example:**

```
TotalInterest(0.005, 360, 200000)  // Total interest on 30-year mortgage
// Returns: -231676.38
```

#### PrincipalBalance

Calculate remaining principal balance after a specific period.

**Syntax:** `PrincipalBalance(rate, periods, presentValue, period, [paymentTiming])`

**Example:**

```
PrincipalBalance(0.005, 360, 200000, 60)  // Balance after 5 years of payments
// Returns: 186108.56
```

### Cash Flow Analysis

Advanced functions for investment analysis and return calculations.

#### NPV (Net Present Value)

Calculate the net present value of a series of cash flows.

**Syntax:** `NPV(rate, amounts)`

**Parameters:**

- `rate` (required): Discount rate per period as decimal
- `amounts` (required): Array of cash flows (negative for outflows, positive for inflows)

**Example:**

```
NPV(0.10, [-1000, 300, 300, 300, 300])  // NPV of investment with initial cost and returns
// Returns: -49.02
```

#### IRR (Internal Rate of Return)

Calculate the internal rate of return for a series of cash flows.

**Syntax:** `IRR(amounts, [guess])`

**Parameters:**

- `amounts` (required): Array of cash flows (must include both positive and negative values)
- `guess` (optional): Initial rate estimate (default: 0.1)

**Example:**

```
IRR([-1000, 300, 300, 300, 300])  // IRR for investment cash flows
// Returns: 0.0796 (7.96%)
```

#### XIRR (Extended Internal Rate of Return)

Calculate IRR for irregularly spaced cash flows.

**Syntax:** `XIRR(dates, amounts, [guess])`

**Parameters:**

- `dates` (required): Array of dates corresponding to cash flows
- `amounts` (required): Array of cash flows matching the dates
- `guess` (optional): Initial rate estimate (default: 0.1)

**Example:**

```
XIRR([Date(2023,1,1), Date(2023,6,15), Date(2024,1,1)], [-1000, 500, 600])
// Returns: 0.1834 (18.34% annual)
```

### Date and Fiscal Functions

Specialized functions for date calculations and fiscal period management.

#### DaysBetweenDates

Calculate the number of days between two dates.

**Syntax:** `DaysBetweenDates(startDate, endDate)`

**Example:**

```
DaysBetweenDates(Date(2023,1,1), Date(2023,12,31))  // Days in 2023
// Returns: 364
```

#### InDateRange

Check if a date falls within a specified range.

**Syntax:** `InDateRange(testDate, firstDate, secondDate)`

**Example:**

```
InDateRange(Date(2023,6,15), Date(2023,1,1), Date(2023,12,31))
// Returns: true
```

#### ToFiscal

Convert a calendar date to fiscal period notation.

**Syntax:** `ToFiscal(date, firstMonth, [type])`

**Parameters:**

- `date` (required): Calendar date to convert
- `firstMonth` (required): First month of fiscal year (e.g., "Apr", "Oct")
- `type` (optional): Return format - "full" (default), "year", "quarter", or "month"

**Example:**

```
ToFiscal(Date(2023,6,15), "Apr", "quarter")  // Q1 fiscal period starting in April
// Returns: "Q1 2024"
```

#### InFiscal

Check if a date falls within a specified fiscal period.

**Syntax:** `InFiscal(date, firstMonth, [fiscalPeriod])`

**Parameters:**

- `date` (required): Calendar date to test
- `firstMonth` (required): First month of fiscal year
- `fiscalPeriod` (optional): Fiscal period to test against (default: current year)

**Example:**

```
InFiscal(Date(2023,6,15), "Apr", "2024")  // Check if date is in fiscal year 2024
// Returns: true
```

## Use Cases

### Loan Analysis

Build comprehensive loan comparison tables with payment schedules, total interest calculations, and amortization breakdowns.

### Investment Evaluation

Analyze investment opportunities using NPV, IRR, and XIRR calculations for both regular and irregular cash flow patterns.

### Budget Planning

Create sophisticated budget models with present value calculations for future expenses and savings goals.

### Financial Reporting

Generate fiscal period reports with automatic date range calculations and period-over-period comparisons.

### Retirement Planning

Model retirement savings scenarios with future value calculations and payment requirements.

## Best Practices

### Rate Conversion

- Convert annual rates to period rates: Annual rate ÷ periods per year
- Example: 6% annual rate with monthly payments = 0.06 ÷ 12 = 0.005

### Cash Flow Conventions

- Use negative values for money going out (payments, investments)
- Use positive values for money coming in (receipts, returns)
- Maintain consistency throughout your calculations

### Period Alignment

- Ensure rate and periods use the same time unit
- Monthly payments require monthly rates and period counts
- Annual analysis uses annual rates and year counts

### Precision Considerations

- Financial calculations are performed with high precision
- Results may show small rounding differences from other tools
- Use appropriate rounding for display purposes

## Error Handling

### Common Issues

**"Invalid rate or periods"**

- Verify rate is provided as decimal (0.05 for 5%)
- Ensure periods is a positive number
- Check for division by zero scenarios

**"Cannot calculate rate/IRR"**

- Try different guess values
- Verify cash flows include both positive and negative values
- Check for unrealistic scenarios (extremely high returns)

**"Date calculation errors"**

- Ensure dates are properly formatted
- Verify date ranges are logical (start before end)
- Check fiscal year setup for valid month names

### Troubleshooting Tips

1. **Verify Input Types**: Ensure numbers are numeric and dates are date objects
2. **Check Sign Conventions**: Confirm cash flow signs follow conventions
3. **Rate Period Matching**: Verify rate and period units align
4. **Realistic Parameters**: Ensure inputs represent realistic financial scenarios

## Limitations

- Maximum calculation precision is limited by JavaScript number handling
- Some iterative calculations (Rate, IRR, XIRR) may not converge for extreme scenarios
- Date functions assume Gregorian calendar
- Fiscal year calculations support monthly periods only

## Version History

- **1.0.0**: Initial release with comprehensive financial calculation suite

## Author

Created by **Rami Isaac**  
GitHub: [github.com/ramiisaac](https://github.com/ramiisaac)

## License

ISC License
