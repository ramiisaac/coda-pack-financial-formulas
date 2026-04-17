// helpers.ts

export function calculatePayment(
  rate: number,
  periods: number,
  presentValue: number,
  paymentTiming: 'end' | 'beginning' = 'end',
): number {
  if (rate === 0) return -presentValue / periods;
  const factor = paymentTiming === 'beginning' ? 1 + rate : 1;
  return -(rate * presentValue * factor) / (1 - Math.pow(1 + rate, -periods));
}

export function calculatePresentValue(
  rate: number,
  periods: number,
  payment: number,
  futureValue: number = 0,
  paymentTiming: 'end' | 'beginning' = 'end',
): number {
  if (rate === 0) {
    return -(payment * periods + futureValue);
  }
  const pvPayments =
    paymentTiming === 'beginning'
      ? (payment * (1 + rate) * (1 - Math.pow(1 + rate, -periods))) / rate
      : (payment * (1 - Math.pow(1 + rate, -periods))) / rate;
  const pvFuture = futureValue / Math.pow(1 + rate, periods);
  return pvPayments + pvFuture;
}

export function calculateFutureValue(
  rate: number,
  periods: number,
  payment: number,
  presentValue: number = 0,
  paymentTiming: 'end' | 'beginning' = 'end',
): number {
  if (rate === 0) {
    return -(payment * periods + presentValue);
  }
  const fvPayments =
    paymentTiming === 'beginning'
      ? ((payment * (Math.pow(1 + rate, periods) - 1)) / rate) * (1 + rate)
      : (payment * (Math.pow(1 + rate, periods) - 1)) / rate;
  const fvPresent = presentValue * Math.pow(1 + rate, periods);
  return fvPayments + fvPresent;
}

export function calculatePeriods(
  rate: number,
  payment: number,
  presentValue: number,
  futureValue: number = 0,
  paymentTiming: 'end' | 'beginning' = 'end',
): number {
  const denominator =
    payment +
    rate * presentValue * (paymentTiming === 'beginning' ? 1 + rate : 1);
  if (denominator === 0) throw new Error('Denominator cannot be zero');
  return (
    Math.log((payment + rate * futureValue) / denominator) / Math.log(1 + rate)
  );
}

export function calculateRate(
  periods: number,
  payment: number,
  presentValue: number,
  futureValue: number = 0,
  paymentTiming: 'end' | 'beginning' = 'end',
  guess: number = 0.1,
): number {
  const maxIterations = 1000;
  const tolerance = 1e-7;
  let rate = guess;

  for (let i = 0; i < maxIterations; i++) {
    const f =
      calculatePresentValue(
        rate,
        periods,
        payment,
        futureValue,
        paymentTiming,
      ) - presentValue;
    const delta = 1e-8;
    const f1 =
      calculatePresentValue(
        rate + delta,
        periods,
        payment,
        futureValue,
        paymentTiming,
      ) - presentValue;
    const derivative = (f1 - f) / delta;
    const newRate = rate - f / derivative;
    if (Math.abs(newRate - rate) < tolerance) {
      return newRate;
    }
    rate = newRate;
  }
  throw new Error('Rate calculation did not converge');
}

export function cumulativeInterest(
  rate: number,
  periods: number,
  presentValue: number,
  startPeriod: number,
  endPeriod: number,
  paymentTiming: 'end' | 'beginning' = 'end',
): number {
  let totalInterest = 0;
  let balance = presentValue;

  for (let p = 1; p <= endPeriod; p++) {
    const interest = balance * rate;
    if (p >= startPeriod) {
      totalInterest += interest;
    }
    const payment = calculatePayment(
      rate,
      periods,
      presentValue,
      paymentTiming,
    );
    balance = balance + interest + payment;
  }
  return totalInterest;
}

export function cumulativePrincipal(
  rate: number,
  periods: number,
  presentValue: number,
  startPeriod: number,
  endPeriod: number,
  paymentTiming: 'end' | 'beginning' = 'end',
): number {
  let totalPrincipal = 0;
  let balance = presentValue;

  for (let p = 1; p <= endPeriod; p++) {
    const interest = balance * rate;
    const payment = calculatePayment(
      rate,
      periods,
      presentValue,
      paymentTiming,
    );
    const principal = -payment - interest;
    if (p >= startPeriod) {
      totalPrincipal += principal;
    }
    balance = balance + interest + payment;
  }
  return totalPrincipal;
}

export function interestPayment(
  rate: number,
  periods: number,
  presentValue: number,
  period: number,
  paymentTiming: 'end' | 'beginning' = 'end',
): number {
  let balance = presentValue;
  for (let p = 1; p <= period; p++) {
    const interest = balance * rate;
    const payment = calculatePayment(
      rate,
      periods,
      presentValue,
      paymentTiming,
    );
    balance = balance + interest + payment;
    if (p === period) {
      return interest;
    }
  }
  throw new Error('Period out of range');
}

export function principalPayment(
  rate: number,
  periods: number,
  presentValue: number,
  period: number,
  paymentTiming: 'end' | 'beginning' = 'end',
): number {
  const interest = interestPayment(
    rate,
    periods,
    presentValue,
    period,
    paymentTiming,
  );
  const payment = calculatePayment(rate, periods, presentValue, paymentTiming);
  return -payment - interest;
}

export function totalInterest(
  rate: number,
  periods: number,
  presentValue: number,
  paymentTiming: 'end' | 'beginning' = 'end',
): number {
  let total = 0;
  let balance = presentValue;
  const payment = calculatePayment(rate, periods, presentValue, paymentTiming);
  for (let p = 1; p <= periods; p++) {
    const interest = balance * rate;
    total += interest;
    balance = balance + interest + payment;
  }
  return total;
}

export function principalBalance(
  rate: number,
  periods: number,
  presentValue: number,
  period: number,
  paymentTiming: 'end' | 'beginning' = 'end',
): number {
  let balance = presentValue;
  const payment = calculatePayment(rate, periods, presentValue, paymentTiming);
  for (let p = 1; p <= period; p++) {
    const interest = balance * rate;
    balance = balance + interest + payment;
  }
  return balance;
}

export function npv(rate: number, amounts: number[]): number {
  return amounts.reduce(
    (acc, curr, idx) => acc + curr / Math.pow(1 + rate, idx + 1),
    0,
  );
}

export function irr(amounts: number[], guess: number = 0.1): number {
  const maxIterations = 1000;
  const tolerance = 1e-7;
  let rate = guess;

  for (let i = 0; i < maxIterations; i++) {
    let npvValue = 0;
    let derivative = 0;
    for (let t = 0; t < amounts.length; t++) {
      npvValue += amounts[t] / Math.pow(1 + rate, t + 1);
      derivative -= ((t + 1) * amounts[t]) / Math.pow(1 + rate, t + 2);
    }
    const newRate = rate - npvValue / derivative;
    if (Math.abs(newRate - rate) < tolerance) {
      return newRate;
    }
    rate = newRate;
  }
  throw new Error('IRR calculation did not converge');
}

export function xirr(
  dates: Date[],
  amounts: number[],
  guess: number = 0.1,
): number {
  if (dates.length !== amounts.length)
    throw new Error('Dates and amounts must have the same length');
  const maxIterations = 1000;
  const tolerance = 1e-7;
  let rate = guess;

  const daysBetween = (start: Date, end: Date) =>
    (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24);

  const npvFunc = (r: number) => {
    return amounts.reduce((acc, curr, idx) => {
      const days = daysBetween(dates[0], dates[idx]);
      return acc + curr / Math.pow(1 + r, days / 365);
    }, 0);
  };

  const derivativeFunc = (r: number) => {
    return amounts.reduce((acc, curr, idx) => {
      const days = daysBetween(dates[0], dates[idx]);
      return acc - ((days / 365) * curr) / Math.pow(1 + r, days / 365 + 1);
    }, 0);
  };

  for (let i = 0; i < maxIterations; i++) {
    const npvValue = npvFunc(rate);
    const derivative = derivativeFunc(rate);
    const newRate = rate - npvValue / derivative;
    if (Math.abs(newRate - rate) < tolerance) {
      return newRate;
    }
    rate = newRate;
  }
  throw new Error('XIRR calculation did not converge');
}

export function daysBetweenDates(startDate: Date, endDate: Date): number {
  const msInDay = 1000 * 60 * 60 * 24;
  return Math.floor((endDate.getTime() - startDate.getTime()) / msInDay);
}

export function inDateRange(
  testDate: Date,
  firstDate: Date,
  secondDate: Date,
): boolean {
  return testDate >= firstDate && testDate <= secondDate;
}

export function toFiscal(
  date: Date,
  firstMonth: string,
  type: 'full' | 'year' | 'quarter' | 'month' = 'full',
): string {
  const monthMap: { [key: string]: number } = {
    Jan: 0,
    Feb: 1,
    Mar: 2,
    Apr: 3,
    May: 4,
    Jun: 5,
    Jul: 6,
    Aug: 7,
    Sep: 8,
    Oct: 9,
    Nov: 10,
    Dec: 11,
  };
  const firstMonthIndex = monthMap[firstMonth];
  if (firstMonthIndex === undefined) throw new Error('Invalid first month');
  let fiscalYear = date.getFullYear();
  if (date.getMonth() < firstMonthIndex) fiscalYear -= 1;
  let fiscalPeriod = '';
  switch (type) {
    case 'year':
      fiscalPeriod = `${fiscalYear}`;
      break;
    case 'quarter': {
      const fiscalQuarter =
        Math.floor(((date.getMonth() - firstMonthIndex + 12) % 12) / 3) + 1;
      fiscalPeriod = `Q${fiscalQuarter} ${fiscalYear}`;
      break;
    }
    case 'month': {
      const fiscalMonth = ((date.getMonth() - firstMonthIndex + 12) % 12) + 1;
      fiscalPeriod = `${fiscalMonth.toString().padStart(2, '0')} ${fiscalYear}`;
      break;
    }
    case 'full':
    default:
      fiscalPeriod = `${date.toISOString().split('T')[0]}`;
  }
  return fiscalPeriod;
}

/** Detects fiscal period format and compares using the matching toFiscal type. */
export function inFiscal(
  date: Date,
  firstMonth: string,
  fiscalPeriod: string,
): boolean {
  let type: 'full' | 'year' | 'quarter' | 'month';
  if (/^Q\d\s+\d{4}$/.test(fiscalPeriod)) {
    type = 'quarter';
  } else if (/^\d{2}\s+\d{4}$/.test(fiscalPeriod)) {
    type = 'month';
  } else if (/^\d{4}$/.test(fiscalPeriod)) {
    type = 'year';
  } else {
    type = 'full';
  }
  const fiscal = toFiscal(date, firstMonth, type);
  return fiscal === fiscalPeriod;
}
