// pack.ts

import * as coda from '@codahq/packs-sdk';
import {
  calculatePayment,
  calculatePresentValue,
  calculateFutureValue,
  calculatePeriods,
  calculateRate,
  cumulativeInterest,
  cumulativePrincipal,
  interestPayment,
  principalPayment,
  totalInterest,
  principalBalance,
  npv,
  irr,
  xirr,
  daysBetweenDates,
  inDateRange,
  toFiscal,
  inFiscal,
} from './helpers';

// Initialize the Coda Pack
export const pack = coda.newPack();

pack.setUserAuthentication({
  type: coda.AuthenticationType.None,
});

// Define formulas

pack.addFormula({
  name: 'Payment',
  description: 'Calculates the periodic payment on a loan or annuity.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'rate',
      description: 'The rate per period, expressed as a decimal.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'periods',
      description: 'The number of periods.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'presentValue',
      description: 'The principal amount or present value.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'paymentTiming',
      description: 'The assumed timing of payments. "end" or "beginning".',
      required: false,
      suggestedValue: 'end',
    }),
  ],
  examples: [
    {
      params: [0.05 / 12, 360, 300000, 'end'],
      result: -1610.46,
    },
    {
      params: [0.05 / 12, 360, 200000, 'end'],
      result: -1073.64,
    },
  ],
  // Output type
  resultType: coda.ValueType.Number,
  execute: async function (
    [rate, periods, presentValue, paymentTiming = 'end'],
    _context,
  ) {
    return calculatePayment(
      rate,
      periods,
      presentValue,
      paymentTiming as 'end' | 'beginning',
    );
  },
});

pack.addFormula({
  name: 'PresentValue',
  description:
    'Calculates the present value of an annuity and/or a future amount.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'rate',
      description: 'The rate per period, expressed as a decimal.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'periods',
      description: 'The number of periods.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'payment',
      description: 'The periodic payment.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'futureValue',
      description: 'A future amount after the last period.',
      required: false,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'paymentTiming',
      description: 'The assumed timing of payments. "end" or "beginning".',
      required: false,
      suggestedValue: 'end',
    }),
  ],
  examples: [
    {
      params: [0.05 / 12, 12, -200, -1000, 'end'],
      result: 3556.4,
    },
  ],
  resultType: coda.ValueType.Number,
  execute: async function (
    [rate, periods, payment, futureValue = 0, paymentTiming = 'end'],
    _context,
  ) {
    return calculatePresentValue(
      rate,
      periods,
      payment,
      futureValue,
      paymentTiming as 'end' | 'beginning',
    );
  },
});

pack.addFormula({
  name: 'FutureValue',
  description:
    'Calculates the future value of an annuity and/or a current amount.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'rate',
      description: 'The rate per period, expressed as a decimal.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'periods',
      description: 'The number of periods.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'payment',
      description: 'The periodic payment.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'presentValue',
      description: 'A current amount.',
      required: false,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'paymentTiming',
      description: 'The assumed timing of payments. "end" or "beginning".',
      required: false,
      suggestedValue: 'end',
    }),
  ],
  examples: [
    {
      params: [0.01, -100, 1000, 0, 'end'],
      result: 10.58,
    },
  ],
  resultType: coda.ValueType.Number,
  execute: async function (
    [rate, periods, payment, presentValue = 0, paymentTiming = 'end'],
    _context,
  ) {
    return calculateFutureValue(
      rate,
      periods,
      payment,
      presentValue,
      paymentTiming as 'end' | 'beginning',
    );
  },
});

pack.addFormula({
  name: 'Periods',
  description: 'Calculates the number of periods for a loan or annuity.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'rate',
      description:
        'The rate per period, expressed as a decimal. May be zero if a payment is provided.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'payment',
      description: 'The periodic payment. May be zero if a rate is provided.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'presentValue',
      description:
        'A current amount. May be zero if a futureValue is provided.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'futureValue',
      description: 'A future amount after the last period.',
      required: false,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'paymentTiming',
      description: 'The assumed timing of payments. "end" or "beginning".',
      required: false,
      suggestedValue: 'end',
    }),
  ],
  resultType: coda.ValueType.Number,
  execute: async function (
    [rate, payment, presentValue, futureValue = 0, paymentTiming = 'end'],
    _context,
  ) {
    return calculatePeriods(
      rate,
      payment,
      presentValue,
      futureValue,
      paymentTiming as 'end' | 'beginning',
    );
  },
});

pack.addFormula({
  name: 'Rate',
  description:
    'Calculates the interest rate on a loan or the rate of return on an annuity.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'periods',
      description: 'The number of periods.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'payment',
      description: 'The periodic payment.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'presentValue',
      description: 'A current amount.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'futureValue',
      description: 'A future amount after the last period.',
      required: false,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'paymentTiming',
      description: 'The assumed timing of payments. "end" or "beginning".',
      required: false,
      suggestedValue: 'end',
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'guess',
      description: 'Rate guess to help calculation.',
      required: false,
      suggestedValue: 0.1,
    }),
  ],
  resultType: coda.ValueType.Number,
  execute: async function (
    [
      periods,
      payment,
      presentValue,
      futureValue = 0,
      paymentTiming = 'end',
      guess = 0.1,
    ],
    _context,
  ) {
    return calculateRate(
      periods,
      payment,
      presentValue,
      futureValue,
      paymentTiming as 'end' | 'beginning',
      guess,
    );
  },
});

// Amortization Functions

pack.addFormula({
  name: 'CumulativeInterest',
  description:
    'Calculates the cumulative interest payments for a given range of periods of an amortized loan.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'rate',
      description: 'The rate per period, expressed as a decimal.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'periods',
      description: 'The number of periods.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'presentValue',
      description: 'The principal amount or present value.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'startPeriod',
      description: 'The first period of the range.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'endPeriod',
      description: 'The last period of the range.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'paymentTiming',
      description: 'The assumed timing of payments. "end" or "beginning".',
      required: false,
      suggestedValue: 'end',
    }),
  ],
  resultType: coda.ValueType.Number,
  execute: async function (
    [
      rate,
      periods,
      presentValue,
      startPeriod,
      endPeriod,
      paymentTiming = 'end',
    ],
    _context,
  ) {
    return cumulativeInterest(
      rate,
      periods,
      presentValue,
      startPeriod,
      endPeriod,
      paymentTiming as 'end' | 'beginning',
    );
  },
});

pack.addFormula({
  name: 'CumulativePrincipal',
  description:
    'Calculates the cumulative principal payments for a given range of periods of an amortized loan.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'rate',
      description: 'The rate per period, expressed as a decimal.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'periods',
      description: 'The number of periods.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'presentValue',
      description: 'The principal amount or present value.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'startPeriod',
      description: 'The first period of the range.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'endPeriod',
      description: 'The last period of the range.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'paymentTiming',
      description: 'The assumed timing of payments. "end" or "beginning".',
      required: false,
      suggestedValue: 'end',
    }),
  ],
  resultType: coda.ValueType.Number,
  execute: async function (
    [
      rate,
      periods,
      presentValue,
      startPeriod,
      endPeriod,
      paymentTiming = 'end',
    ],
    _context,
  ) {
    return cumulativePrincipal(
      rate,
      periods,
      presentValue,
      startPeriod,
      endPeriod,
      paymentTiming as 'end' | 'beginning',
    );
  },
});

pack.addFormula({
  name: 'InterestPayment',
  description:
    'Calculates the interest portion of an amortized loan payment for a given period.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'rate',
      description: 'The rate per period, expressed as a decimal.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'periods',
      description: 'The number of periods.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'presentValue',
      description: 'The principal amount or present value.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'period',
      description:
        'The period for which the interest payment is to be calculated.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'paymentTiming',
      description: 'The assumed timing of payments. "end" or "beginning".',
      required: false,
      suggestedValue: 'end',
    }),
  ],
  resultType: coda.ValueType.Number,
  execute: async function (
    [rate, periods, presentValue, period, paymentTiming = 'end'],
    _context,
  ) {
    return interestPayment(
      rate,
      periods,
      presentValue,
      period,
      paymentTiming as 'end' | 'beginning',
    );
  },
});

pack.addFormula({
  name: 'PrincipalPayment',
  description:
    'Calculates the principal portion payment of an amortized loan payment for a given period.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'rate',
      description: 'The rate per period, expressed as a decimal.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'periods',
      description: 'The number of periods.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'presentValue',
      description: 'The principal amount or present value.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'period',
      description:
        'The period for which the principal payment is to be calculated.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'paymentTiming',
      description: 'The assumed timing of payments. "end" or "beginning".',
      required: false,
      suggestedValue: 'end',
    }),
  ],
  resultType: coda.ValueType.Number,
  execute: async function (
    [rate, periods, presentValue, period, paymentTiming = 'end'],
    _context,
  ) {
    return principalPayment(
      rate,
      periods,
      presentValue,
      period,
      paymentTiming as 'end' | 'beginning',
    );
  },
});

pack.addFormula({
  name: 'TotalInterest',
  description:
    'Calculates the total interest that would be paid on an amortized loan.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'rate',
      description: 'The rate per period, expressed as a decimal.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'periods',
      description: 'The number of periods.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'presentValue',
      description: 'The principal amount or present value.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'paymentTiming',
      description: 'The assumed timing of payments. "end" or "beginning".',
      required: false,
      suggestedValue: 'end',
    }),
  ],
  resultType: coda.ValueType.Number,
  execute: async function (
    [rate, periods, presentValue, paymentTiming = 'end'],
    _context,
  ) {
    return totalInterest(
      rate,
      periods,
      presentValue,
      paymentTiming as 'end' | 'beginning',
    );
  },
});

pack.addFormula({
  name: 'PrincipalBalance',
  description:
    'Calculates the principal balance of an amortized loan as of a given period.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'rate',
      description: 'The rate per period, expressed as a decimal.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'periods',
      description: 'The number of periods.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'presentValue',
      description: 'The principal amount or present value.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'period',
      description:
        'The period for which the principal balance is to be calculated.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'paymentTiming',
      description: 'The assumed timing of payments. "end" or "beginning".',
      required: false,
      suggestedValue: 'end',
    }),
  ],
  resultType: coda.ValueType.Number,
  execute: async function (
    [rate, periods, presentValue, period, paymentTiming = 'end'],
    _context,
  ) {
    return principalBalance(
      rate,
      periods,
      presentValue,
      period,
      paymentTiming as 'end' | 'beginning',
    );
  },
});

// Discounted Cash Flow Analysis

pack.addFormula({
  name: 'NPV',
  description: 'Calculates the net present value of a series of cash flows.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'rate',
      description: 'The rate per period, expressed as a decimal.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      isArray: true,
      name: 'amounts',
      description:
        'A list of cash flows with one cash flow per period. Use negative values for outflows and positive values for inflows.',
      required: true,
    }),
  ],
  resultType: coda.ValueType.Number,
  examples: [
    {
      params: [0.1, [-1000, 300, 420, 680]],
      result: 118.84,
    },
  ],
  execute: async function ([rate, amounts], _context) {
    if (!Array.isArray(amounts)) {
      throw new Error('Amounts must be a defined array of numbers.');
    }
    return npv(rate, amounts);
  },
});

pack.addFormula({
  name: 'IRR',
  description:
    'Calculates the internal rate of return for a series of cash flows.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.Number,
      isArray: true,
      name: 'amounts',
      description:
        'A list of cash flows with one cash flow per period. Use negative values for outflows and positive values for inflows.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'guess',
      description: 'IRR guess to help calculation.',
      required: false,
      suggestedValue: 0.1,
    }),
  ],
  resultType: coda.ValueType.Number,
  examples: [
    {
      params: [[-1000, 300, 420, 680], 0.1],
      result: 0.1634,
    },
  ],
  execute: async function ([amounts, guess], _context) {
    if (!Array.isArray(amounts)) {
      throw new Error('Amounts must be a defined array of numbers.');
    }
    return irr(amounts as number[], guess);
  },
});

pack.addFormula({
  name: 'XIRR',
  description:
    'Calculates the extended internal rate of return for a series of dates and cash flows.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      isArray: true,
      name: 'dates',
      description:
        'A list of dates that corresponds to the list of amounts provided.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      isArray: true,
      name: 'amounts',
      description:
        'A list of cash flow amounts that corresponds to the dates provided.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.Number,
      name: 'guess',
      description: 'XIRR guess to help calculation.',
      required: false,
      suggestedValue: 0.1,
    }),
  ],
  resultType: coda.ValueType.Number,
  execute: async function ([dates, amounts, guess], _context) {
    if (!dates || !Array.isArray(dates)) {
      throw new Error('Dates must be a defined array of strings.');
    }
    if (!Array.isArray(amounts)) {
      throw new Error('Amounts must be a defined array of numbers.');
    }
    const parsedDates = (dates as string[]).map((d: string) => new Date(d));
    return xirr(parsedDates, amounts as number[], guess);
  },
});

// Date Functions

pack.addFormula({
  name: 'DaysBetweenDates',
  description: 'Calculates the number of days between two dates.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'startDate',
      description: 'The first date.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'endDate',
      description: 'The second date.',
      required: true,
    }),
  ],
  resultType: coda.ValueType.Number,
  examples: [
    {
      params: ['2024-01-01', '2024-01-31'],
      result: 30,
    },
  ],
  execute: async function (
    [startDate, endDate]: [string, string],
    _context,
  ): Promise<number> {
    return daysBetweenDates(new Date(startDate), new Date(endDate));
  },
});

pack.addFormula({
  name: 'InDateRange',
  description: 'Checks if a given date is within a range of dates.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'testDate',
      description: 'The date to test.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'firstDate',
      description: 'The first date in the range.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'secondDate',
      description: 'The second date in the range.',
      required: true,
    }),
  ],
  resultType: coda.ValueType.Boolean,
  execute: async function (
    [testDate, firstDate, secondDate]: [string, string, string],
    _context,
  ): Promise<boolean> {
    return inDateRange(
      new Date(testDate),
      new Date(firstDate),
      new Date(secondDate),
    );
  },
});

pack.addFormula({
  name: 'ToFiscal',
  description: 'Returns a fiscal date (as text) given a calendar date.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'date',
      description: 'A calendar date.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'firstMonth',
      description:
        "The first month of the fiscal year, such as 'Mar', 'May', or 'Oct'.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'type',
      description: 'The type of period to return.',
      required: false,
      suggestedValue: 'full',
      options: [
        { text: 'Full Date', value: 'full' },
        { text: 'Year', value: 'year' },
        { text: 'Quarter', value: 'quarter' },
        { text: 'Month', value: 'month' },
      ],
    }),
  ],
  resultType: coda.ValueType.String,
  execute: async function (
    [date, firstMonth, type = 'full']: [
      string,
      string,
      'full' | 'year' | 'quarter' | 'month',
    ],
    _context,
  ) {
    return toFiscal(
      new Date(date),
      firstMonth,
      type as 'full' | 'year' | 'quarter' | 'month',
    );
  },
});

pack.addFormula({
  name: 'InFiscal',
  description: 'Checks if a given date is within a fiscal period.',
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'date',
      description: 'A calendar date to test.',
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'firstMonth',
      description:
        "The first month of the fiscal year, such as 'Mar', 'May', or 'Oct'.",
      required: true,
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: 'fiscalPeriod',
      description:
        "The fiscal period to test date against, e.g., '1984' for year, 'Q2 1984' for quarter, or '05 1984' for month.",
      required: false,
    }),
  ],
  resultType: coda.ValueType.Boolean,
  execute: async function (
    [date, firstMonth, fiscalPeriod = '']: [string, string, string],
    _context,
  ) {
    return inFiscal(new Date(date), firstMonth, fiscalPeriod);
  },
});
