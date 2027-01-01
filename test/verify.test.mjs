import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const raw = fs.readFileSync(new URL('../data/us-tax-params-2026-2027.json', import.meta.url), 'utf8');
const dataset = JSON.parse(raw);

test('dataset metadata and supported years are present', () => {
  assert.equal(dataset.publisher, 'SoloTakeHome');
  assert.equal(dataset.url, 'https://solotakehome.com');
  assert.equal(dataset.methodologyUrl, 'https://solotakehome.com/methodology/');
  assert.deepEqual(dataset.supportedTaxYears, [2026, 2027]);
});

for (const year of [2026, 2027]) {
  test(`Tax Year ${year}: OASDI caps, Schedule SE multiplier, and primary sources are consistent`, () => {
    const p = dataset.federal[String(year)];
    assert.ok(p, `Missing federal parameters for ${year}`);
    assert.equal(p.year, year);
    assert.equal(p.scheduleSeNetEarningsMultiplier, 0.9235);
    assert.equal(
      Number((p.socialSecurityWageBase * p.socialSecurityRateEmployee).toFixed(2)),
      p.maxSocialSecurityTaxEmployee
    );
    assert.equal(
      Number((p.socialSecurityWageBase * p.socialSecurityRateSelfEmployed).toFixed(2)),
      p.maxSocialSecurityTaxSelfEmployed
    );
    assert.ok(p.sources.irsInflation.startsWith('https://www.irs.gov/'));
    assert.ok(p.sources.ssaWageBase.startsWith('https://www.ssa.gov/'));
  });

  test(`Tax Year ${year}: federal income tax brackets are contiguous across all 4 filing statuses`, () => {
    const p = dataset.federal[String(year)];
    for (const status of ['single', 'mfj', 'hoh', 'mfs']) {
      const brackets = p.brackets[status];
      assert.equal(brackets.length, 7, `${year} ${status} must have 7 brackets`);
      assert.equal(brackets[0].min, 0);
      assert.equal(brackets[brackets.length - 1].max, null);
      for (let i = 1; i < brackets.length; i += 1) {
        assert.equal(brackets[i].min, brackets[i - 1].max, `${year} ${status} gap at index ${i}`);
        assert.ok(brackets[i].rate > brackets[i - 1].rate, `${year} ${status} rate not monotonic`);
      }
    }
  });
}

test('verified 2026 vs. 2027 statutory anchor constants match primary IRS & SSA releases', () => {
  const p26 = dataset.federal['2026'];
  const p27 = dataset.federal['2027'];

  assert.equal(p26.socialSecurityWageBase, 184_500);
  assert.equal(p27.socialSecurityWageBase, 192_300);

  assert.equal(p26.standardDeduction.single, 16_100);
  assert.equal(p27.standardDeduction.single, 16_600);
  assert.equal(p26.standardDeduction.mfj, 32_200);
  assert.equal(p27.standardDeduction.mfj, 33_200);

  assert.equal(p26.qbi.phaseIn.single.threshold, 201_750);
  assert.equal(p27.qbi.phaseIn.single.threshold, 208_300);
  assert.equal(p27.qbi.activeMinDeductionFloor, 415);

  // IRC §6041(a): OBBBA for 2026 payments; IRS Rev. Proc. 2026-35 §4.52 for 2027 payments
  assert.equal(p26.form1099NecThreshold, 2_000);
  assert.equal(p27.form1099NecThreshold, 2_100);

  assert.equal(p26.retirement.solo401kEmployeeDeferral, 24_500);
  assert.equal(p27.retirement.solo401kEmployeeDeferral, 25_500);
  assert.equal(p26.retirement.superCatchUpAge60To63, 11_250);
  assert.equal(p27.retirement.superCatchUpAge60To63, 11_750);
  assert.equal(p26.retirement.section415cDefinedContributionCap, 72_000);
  assert.equal(p27.retirement.section415cDefinedContributionCap, 75_000);
});
