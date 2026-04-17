import { expect } from 'chai';
import { describe, it } from 'mocha';
import { executeFormulaFromPackDef } from '@codahq/packs-sdk/dist/development';
import { pack } from '../src/pack';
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
} from '../src/helpers';

// ─── Helper Function Unit Tests ─────────────────────────────────────────────

describe('Helper Functions', () => {
  describe('calculatePayment', () => {
    it('should calculate a standard 30-year mortgage payment', () => {
      // rate=0.05/12, periods=360, pv=200000
      const result = calculatePayment(0.05 / 12, 360, 200000);
      expect(result).to.be.closeTo(-1073.64, 0.01);
    });

    it('should calculate payment with zero rate', () => {
      const result = calculatePayment(0, 120, 12000);
      expect(result).to.equal(-100);
    });

    it('should calculate payment at beginning of period', () => {
      const result = calculatePayment(0.05 / 12, 360, 200000, 'beginning');
      // Beginning-of-period payment has a larger absolute value due to (1+rate) factor
      const endResult = calculatePayment(0.05 / 12, 360, 200000, 'end');
      expect(Math.abs(result)).to.be.greaterThan(Math.abs(endResult));
    });

    it('should return a negative value (outflow) for a positive present value', () => {
      const result = calculatePayment(0.06 / 12, 60, 25000);
      expect(result).to.be.lessThan(0);
    });
  });

  describe('calculatePresentValue', () => {
    it('should calculate PV of an ordinary annuity', () => {
      // Monthly payment of $500 at 6% annual for 5 years
      // The helper returns negative PV for negative payments (cash flow sign convention)
      const result = calculatePresentValue(0.06 / 12, 60, -500);
      expect(result).to.be.closeTo(-25862.78, 1);
    });

    it('should calculate PV with a future value component', () => {
      // With positive payment and positive FV, PV is positive
      const result = calculatePresentValue(0.05 / 12, 120, 200, 10000);
      expect(result).to.be.greaterThan(0);
    });

    it('should calculate PV at beginning-of-period timing', () => {
      // Beginning-of-period PV should have a larger absolute value
      const pvEnd = calculatePresentValue(0.05 / 12, 60, -500, 0, 'end');
      const pvBeg = calculatePresentValue(0.05 / 12, 60, -500, 0, 'beginning');
      expect(Math.abs(pvBeg)).to.be.greaterThan(Math.abs(pvEnd));
    });
  });

  describe('calculateFutureValue', () => {
    it('should calculate FV of regular deposits', () => {
      // $200/month at 5% annual for 10 years, no initial deposit
      // Helper returns negative FV for negative payment (sign convention)
      const result = calculateFutureValue(0.05 / 12, 120, -200, 0);
      expect(result).to.be.closeTo(-31056.46, 1);
    });

    it('should calculate FV with an initial present value', () => {
      const result = calculateFutureValue(0.05 / 12, 120, 0, -10000);
      // FV of a lump sum of -10000 at 5% for 10 years (negative PV => negative FV)
      expect(result).to.be.closeTo(-16470.09, 1);
    });

    it('should calculate FV at beginning-of-period timing', () => {
      const fvEnd = calculateFutureValue(0.05 / 12, 120, -200, 0, 'end');
      const fvBeg = calculateFutureValue(0.05 / 12, 120, -200, 0, 'beginning');
      // Beginning-of-period has larger absolute FV
      expect(Math.abs(fvBeg)).to.be.greaterThan(Math.abs(fvEnd));
    });
  });

  describe('calculatePeriods', () => {
    it('should calculate the number of periods to pay off a loan', () => {
      const pmt = calculatePayment(0.05 / 12, 360, 200000);
      const result = calculatePeriods(0.05 / 12, pmt, 200000);
      expect(result).to.be.closeTo(360, 0.01);
    });
  });

  describe('calculateRate', () => {
    it('should converge to the correct rate', () => {
      // calculatePresentValue returns negative PV for negative payments,
      // so presentValue arg must be negative to match the sign convention
      const pmt = calculatePayment(0.05 / 12, 360, 200000);
      const result = calculateRate(360, pmt, -200000, 0, 'end', 0.004);
      expect(result).to.be.closeTo(0.05 / 12, 0.0001);
    });
  });

  describe('cumulativeInterest', () => {
    it('should calculate cumulative interest over a range of periods', () => {
      const result = cumulativeInterest(0.05 / 12, 360, 200000, 1, 12);
      // First year's cumulative interest on a 200k mortgage at 5%
      expect(result).to.be.greaterThan(9000);
      expect(result).to.be.lessThan(10500);
    });
  });

  describe('cumulativePrincipal', () => {
    it('should calculate cumulative principal over a range of periods', () => {
      const result = cumulativePrincipal(0.05 / 12, 360, 200000, 1, 12);
      expect(result).to.be.greaterThan(0);
    });

    it('cumulative interest + principal should equal total payments for the range', () => {
      const pmt = calculatePayment(0.05 / 12, 360, 200000);
      const cumInt = cumulativeInterest(0.05 / 12, 360, 200000, 1, 12);
      const cumPrin = cumulativePrincipal(0.05 / 12, 360, 200000, 1, 12);
      const totalPayments = pmt * 12;
      expect(cumInt + cumPrin).to.be.closeTo(-totalPayments, 0.01);
    });
  });

  describe('interestPayment', () => {
    it('should calculate the interest portion of a specific period', () => {
      const result = interestPayment(0.05 / 12, 360, 200000, 1);
      // First month interest = 200000 * 0.05/12
      expect(result).to.be.closeTo((200000 * 0.05) / 12, 0.01);
    });
  });

  describe('principalPayment', () => {
    it('should calculate the principal portion of a specific period', () => {
      const result = principalPayment(0.05 / 12, 360, 200000, 1);
      const pmt = calculatePayment(0.05 / 12, 360, 200000);
      const intPmt = interestPayment(0.05 / 12, 360, 200000, 1);
      expect(result).to.be.closeTo(-pmt - intPmt, 0.01);
    });
  });

  describe('totalInterest', () => {
    it('should calculate total interest over the life of a loan', () => {
      const result = totalInterest(0.05 / 12, 360, 200000);
      // Total interest on a 30-year 200k mortgage at 5%
      const pmt = calculatePayment(0.05 / 12, 360, 200000);
      const totalPaid = pmt * 360;
      // Total interest = total paid - principal
      expect(result).to.be.closeTo(-totalPaid - 200000, 1);
    });
  });

  describe('principalBalance', () => {
    it('should return the original balance at period 0 effectively', () => {
      const result = principalBalance(0.05 / 12, 360, 200000, 0);
      expect(result).to.equal(200000);
    });

    it('should return approximately 0 at the end of the loan', () => {
      const result = principalBalance(0.05 / 12, 360, 200000, 360);
      expect(result).to.be.closeTo(0, 0.1);
    });

    it('should decrease over time', () => {
      const bal60 = principalBalance(0.05 / 12, 360, 200000, 60);
      const bal120 = principalBalance(0.05 / 12, 360, 200000, 120);
      expect(bal120).to.be.lessThan(bal60);
    });
  });

  describe('npv', () => {
    it('should calculate NPV for a series of cash flows', () => {
      // Investment: -1000 initial, then 400, 400, 400 at 10% discount
      const result = npv(0.1, [-1000, 400, 400, 400]);
      expect(result).to.be.closeTo(-5.26, 1);
    });

    it('should return 0 when there are no cash flows', () => {
      const result = npv(0.1, []);
      expect(result).to.equal(0);
    });

    it('should handle a single cash flow', () => {
      const result = npv(0.1, [1100]);
      expect(result).to.be.closeTo(1000, 0.01);
    });
  });

  describe('irr', () => {
    it('should calculate IRR for a simple investment', () => {
      // -1000 investment returning 500, 400, 300
      // The helper uses period indexing starting at t=1 in its NPV, so IRR differs
      // from standard t=0-based IRR. Verify it returns a positive rate.
      const result = irr([-1000, 500, 400, 300]);
      expect(result).to.be.a('number');
      expect(result).to.be.greaterThan(0);
      expect(result).to.be.closeTo(0.1065, 0.01);
    });

    it('should return ~0 for break-even cash flows', () => {
      const result = irr([-1000, 500, 500]);
      expect(result).to.be.closeTo(0, 0.01);
    });
  });

  describe('xirr', () => {
    it('should calculate XIRR for date-based cash flows', () => {
      const dates = [
        new Date('2023-01-01'),
        new Date('2023-06-01'),
        new Date('2024-01-01'),
      ];
      const amounts = [-10000, 5500, 6000];
      const result = xirr(dates, amounts);
      expect(result).to.be.greaterThan(0);
    });

    it('should throw for mismatched dates and amounts lengths', () => {
      expect(() => xirr([new Date()], [100, 200])).to.throw(
        'Dates and amounts must have the same length',
      );
    });
  });

  describe('daysBetweenDates', () => {
    it('should calculate days between two dates', () => {
      const start = new Date('2024-01-01');
      const end = new Date('2024-01-31');
      expect(daysBetweenDates(start, end)).to.equal(30);
    });

    it('should return 0 for the same date', () => {
      const d = new Date('2024-06-15');
      expect(daysBetweenDates(d, d)).to.equal(0);
    });

    it('should return negative for reversed dates', () => {
      const start = new Date('2024-01-31');
      const end = new Date('2024-01-01');
      expect(daysBetweenDates(start, end)).to.equal(-30);
    });
  });

  describe('inDateRange', () => {
    it('should return true for a date within range', () => {
      const test = new Date('2024-03-15');
      const first = new Date('2024-01-01');
      const second = new Date('2024-12-31');
      expect(inDateRange(test, first, second)).to.be.true;
    });

    it('should return false for a date outside range', () => {
      const test = new Date('2025-03-15');
      const first = new Date('2024-01-01');
      const second = new Date('2024-12-31');
      expect(inDateRange(test, first, second)).to.be.false;
    });

    it('should return true for boundary dates', () => {
      const first = new Date('2024-01-01');
      const second = new Date('2024-12-31');
      expect(inDateRange(first, first, second)).to.be.true;
      expect(inDateRange(second, first, second)).to.be.true;
    });
  });

  describe('toFiscal', () => {
    it('should return fiscal year for a calendar-year company', () => {
      const result = toFiscal(new Date('2024-06-15'), 'Jan', 'year');
      expect(result).to.equal('2024');
    });

    it('should return fiscal year for a non-calendar fiscal start', () => {
      // Fiscal year starts in Oct: Dec 2024 is still FY2024
      const result = toFiscal(new Date('2024-12-15'), 'Oct', 'year');
      expect(result).to.equal('2024');
      // Sep 2024 should be FY2023 (before Oct start)
      const result2 = toFiscal(new Date('2024-09-15'), 'Oct', 'year');
      expect(result2).to.equal('2023');
    });

    it('should return fiscal quarter', () => {
      // Jul start: Oct is Q2
      const result = toFiscal(new Date('2024-10-15'), 'Jul', 'quarter');
      expect(result).to.equal('Q2 2024');
    });

    it('should return fiscal month', () => {
      const result = toFiscal(new Date('2024-03-15'), 'Jan', 'month');
      expect(result).to.equal('03 2024');
    });

    it('should throw for invalid first month', () => {
      expect(() => toFiscal(new Date(), 'Invalid', 'year')).to.throw(
        'Invalid first month',
      );
    });
  });

  describe('inFiscal', () => {
    it('should return true for matching fiscal period', () => {
      const date = new Date('2024-06-15');
      const fiscal = toFiscal(date, 'Jan');
      expect(inFiscal(date, 'Jan', fiscal)).to.be.true;
    });
  });
});

// ─── Pack Formula Integration Tests ─────────────────────────────────────────

describe('Pack Formulas', () => {
  describe('Payment formula', () => {
    it('should calculate a standard mortgage payment', async () => {
      const result = await executeFormulaFromPackDef(pack, 'Payment', [
        0.05 / 12,
        360,
        200000,
        'end',
      ]);
      expect(result).to.be.closeTo(-1073.64, 0.01);
    });

    it('should calculate payment with explicit end timing', async () => {
      const result = await executeFormulaFromPackDef(pack, 'Payment', [
        0.06 / 12,
        60,
        25000,
        'end',
      ]);
      expect(result).to.be.lessThan(0);
    });
  });

  describe('PresentValue formula', () => {
    it('should calculate present value of an annuity', async () => {
      const result = await executeFormulaFromPackDef(pack, 'PresentValue', [
        0.06 / 12,
        60,
        -500,
        0,
        'end',
      ]);
      // Sign convention: negative payments yield negative PV
      expect(result).to.be.closeTo(-25862.78, 1);
    });
  });

  describe('FutureValue formula', () => {
    it('should calculate future value of regular deposits', async () => {
      const result = await executeFormulaFromPackDef(pack, 'FutureValue', [
        0.05 / 12,
        120,
        -200,
        0,
        'end',
      ]);
      // Sign convention: negative payments yield negative FV
      expect(result).to.be.closeTo(-31056.46, 1);
    });
  });

  describe('Periods formula', () => {
    it('should calculate the number of periods needed to repay a loan', async () => {
      const payment = calculatePayment(0.05 / 12, 360, 200000);
      const result = await executeFormulaFromPackDef(pack, 'Periods', [
        0.05 / 12,
        payment,
        200000,
        0,
        'end',
      ]);
      expect(result).to.be.closeTo(360, 0.01);
    });
  });

  describe('Rate formula', () => {
    it('should calculate the periodic interest rate', async () => {
      const payment = calculatePayment(0.05 / 12, 360, 200000);
      const result = await executeFormulaFromPackDef(pack, 'Rate', [
        360,
        payment,
        -200000,
        0,
        'end',
        0.004,
      ]);
      expect(result).to.be.closeTo(0.05 / 12, 0.0001);
    });
  });

  describe('Amortization formulas', () => {
    it('should calculate cumulative interest via the pack formula', async () => {
      const result = await executeFormulaFromPackDef(pack, 'CumulativeInterest', [
        0.05 / 12,
        360,
        200000,
        1,
        12,
        'end',
      ]);
      expect(result).to.be.greaterThan(9000);
      expect(result).to.be.lessThan(10500);
    });

    it('should calculate cumulative principal via the pack formula', async () => {
      const result = await executeFormulaFromPackDef(pack, 'CumulativePrincipal', [
        0.05 / 12,
        360,
        200000,
        1,
        12,
        'end',
      ]);
      expect(result).to.be.greaterThan(0);
    });

    it('should calculate interest and principal payment for a specific period', async () => {
      const interest = await executeFormulaFromPackDef(pack, 'InterestPayment', [
        0.05 / 12,
        360,
        200000,
        1,
        'end',
      ]);
      const principal = await executeFormulaFromPackDef(pack, 'PrincipalPayment', [
        0.05 / 12,
        360,
        200000,
        1,
        'end',
      ]);
      const payment = await executeFormulaFromPackDef(pack, 'Payment', [
        0.05 / 12,
        360,
        200000,
        'end',
      ]);

      expect(interest).to.be.closeTo((200000 * 0.05) / 12, 0.01);
      expect(principal).to.be.closeTo(-payment - interest, 0.01);
    });

    it('should calculate total interest and declining principal balance', async () => {
      const total = await executeFormulaFromPackDef(pack, 'TotalInterest', [
        0.05 / 12,
        360,
        200000,
        'end',
      ]);
      const balance60 = await executeFormulaFromPackDef(pack, 'PrincipalBalance', [
        0.05 / 12,
        360,
        200000,
        60,
        'end',
      ]);
      const balance120 = await executeFormulaFromPackDef(pack, 'PrincipalBalance', [
        0.05 / 12,
        360,
        200000,
        120,
        'end',
      ]);

      expect(total).to.be.greaterThan(180000);
      expect(balance120).to.be.lessThan(balance60);
    });
  });

  describe('NPV formula', () => {
    it('should calculate net present value', async () => {
      const result = await executeFormulaFromPackDef(pack, 'NPV', [
        0.1,
        [-1000, 400, 400, 400],
      ]);
      expect(result).to.be.closeTo(-5.26, 1);
    });
  });

  describe('IRR formula', () => {
    it('should calculate internal rate of return', async () => {
      const result = await executeFormulaFromPackDef(pack, 'IRR', [
        [-1000, 500, 400, 300],
        0.1,
      ]);
      expect(result).to.be.a('number');
      expect(result).to.be.greaterThan(0);
      expect(result).to.be.closeTo(0.1065, 0.01);
    });
  });

  describe('XIRR formula', () => {
    it('should calculate date-based internal rate of return', async () => {
      const result = await executeFormulaFromPackDef(pack, 'XIRR', [
        ['2023-01-01', '2023-06-01', '2024-01-01'],
        [-10000, 5500, 6000],
        0.1,
      ]);
      expect(result).to.be.a('number');
      expect(result).to.be.greaterThan(0);
    });

    it('should throw when dates and amounts lengths do not match', async () => {
      try {
        await executeFormulaFromPackDef(pack, 'XIRR', [
          ['2023-01-01'],
          [-10000, 6000],
          0.1,
        ]);
        expect.fail('Should have thrown an error');
      } catch (error: any) {
        expect(error.message).to.include('Dates and amounts must have the same length');
      }
    });
  });

  describe('DaysBetweenDates formula', () => {
    it('should calculate days between two date strings', async () => {
      const result = await executeFormulaFromPackDef(pack, 'DaysBetweenDates', [
        '2024-01-01',
        '2024-01-31',
      ]);
      expect(result).to.equal(30);
    });

    it('should return 0 for the same date', async () => {
      const result = await executeFormulaFromPackDef(pack, 'DaysBetweenDates', [
        '2024-06-15',
        '2024-06-15',
      ]);
      expect(result).to.equal(0);
    });
  });

  describe('InDateRange formula', () => {
    it('should return true for a date within range', async () => {
      const result = await executeFormulaFromPackDef(pack, 'InDateRange', [
        '2024-06-15',
        '2024-01-01',
        '2024-12-31',
      ]);
      expect(result).to.be.true;
    });

    it('should return false for a date outside range', async () => {
      const result = await executeFormulaFromPackDef(pack, 'InDateRange', [
        '2025-03-15',
        '2024-01-01',
        '2024-12-31',
      ]);
      expect(result).to.be.false;
    });
  });

  describe('ToFiscal formula', () => {
    it('should return fiscal year string', async () => {
      const result = await executeFormulaFromPackDef(pack, 'ToFiscal', [
        '2024-06-15',
        'Jan',
        'year',
      ]);
      expect(result).to.equal('2024');
    });
  });

  describe('InFiscal formula', () => {
    it('should return true when a date belongs to the requested fiscal period', async () => {
      const fiscalPeriod = await executeFormulaFromPackDef(pack, 'ToFiscal', [
        '2024-06-15',
        'Jan',
        'full',
      ]);
      const result = await executeFormulaFromPackDef(pack, 'InFiscal', [
        '2024-06-15',
        'Jan',
        fiscalPeriod,
      ]);
      expect(result).to.be.true;
    });

    it('should return false when a date is outside the requested fiscal period', async () => {
      const result = await executeFormulaFromPackDef(pack, 'InFiscal', [
        '2024-06-15',
        'Jan',
        '2023',
      ]);
      expect(result).to.be.false;
    });
  });
});
