import assert from 'node:assert/strict';
import {
  BS_MONTH_DAYS,
  calculateAgeAndSpan,
  convertAdToBs,
  convertBsToAd,
  getTodayNepaliDate,
  getUpcomingNepalTaxDeadlines,
  toNepaliDigits,
} from '../utils/nepaliDateEngine';
import { getCurrentBikramSambatDate } from '../utils/nepaliTextConverter';

console.log('Running Bikram Sambat (BS <-> AD) Date & IRD Deadline tests...');

// 1. Known Nepal Panchanga Baisakh 1 anchor dates across decades
const anchors: Array<{ ad: [number, number, number]; bsIso: string }> = [
  { ad: [1943, 4, 14], bsIso: '2000-01-01' },
  { ad: [1990, 4, 14], bsIso: '2047-01-01' },
  { ad: [2000, 4, 13], bsIso: '2057-01-01' },
  { ad: [2013, 4, 14], bsIso: '2070-01-01' },
  { ad: [2020, 4, 13], bsIso: '2077-01-01' },
  { ad: [2023, 4, 14], bsIso: '2080-01-01' },
  { ad: [2024, 4, 13], bsIso: '2081-01-01' },
  { ad: [2025, 4, 14], bsIso: '2082-01-01' },
  { ad: [2026, 4, 14], bsIso: '2083-01-01' },
  { ad: [2026, 12, 24], bsIso: '2083-09-09' },
];

for (const { ad, bsIso } of anchors) {
  const res = convertAdToBs(ad[0], ad[1], ad[2]);
  assert.equal(res.bsIso, bsIso, `Expected AD ${ad.join('-')} -> ${bsIso}, got ${res.bsIso}`);
  const back = convertBsToAd(res.bsYear, res.bsMonth, res.bsDay);
  assert.equal(back.adIso, res.adIso, `Round-trip failed for ${bsIso}`);
}

// 2. Exhaustive month-boundary round-trip across 2075–2086 BS
for (let y = 2075; y <= 2086; y += 1) {
  const months = BS_MONTH_DAYS[y];
  for (let m = 1; m <= 12; m += 1) {
    const first = convertBsToAd(y, m, 1);
    assert.equal(first.bsYear, y);
    assert.equal(first.bsMonth, m);
    assert.equal(first.bsDay, 1);

    const lastDay = months[m - 1];
    const last = convertBsToAd(y, m, lastDay);
    assert.equal(last.bsYear, y);
    assert.equal(last.bsMonth, m);
    assert.equal(last.bsDay, lastDay);
  }
}

// 3. Nepal Standard Time (UTC+05:45) midnight boundary test
// 2026-12-24 18:10 UTC == 2026-12-24 23:55 NPT (2083-09-09)
const beforeMidnightNpt = getTodayNepaliDate(new Date('2026-12-24T18:10:00Z'));
assert.equal(beforeMidnightNpt.adIso, '2026-12-24');
assert.equal(beforeMidnightNpt.bsIso, '2083-09-09');
assert.equal(beforeMidnightNpt.fiscalYearLabel, 'FY 2083/84');
assert.equal(beforeMidnightNpt.fiscalQuarter, 'Q2 (Kartik–Poush)');

// 2026-12-24 18:20 UTC == 2026-12-25 00:05 NPT (2083-09-10)
const afterMidnightNpt = getTodayNepaliDate(new Date('2026-12-24T18:20:00Z'));
assert.equal(afterMidnightNpt.adIso, '2026-12-25');
assert.equal(afterMidnightNpt.bsIso, '2083-09-10');

// 4. Legacy getCurrentBikramSambatDate() wrapper consistency
const legacyNow = getCurrentBikramSambatDate();
const engineNow = getTodayNepaliDate();
assert.equal(legacyNow.bsYear, engineNow.bsYear);
assert.equal(legacyNow.bsMonthName, engineNow.bsMonthName);
assert.equal(legacyNow.bsDay, engineNow.bsDay);
assert.ok(legacyNow.formattedBs.includes(toNepaliDigits(engineNow.bsYear)));

// 5. Age calculation & IRD tax deadlines
const age = calculateAgeAndSpan('2000-01-15', '2026-12-24');
assert.ok(age);
assert.equal(age.years, 26);
assert.equal(age.months, 11);
assert.equal(age.days, 9);
assert.equal(age.daysUntilNextBirthday, 22);
assert.equal(calculateAgeAndSpan('2030-01-01', '2026-12-24'), null);

const deadlines = getUpcomingNepalTaxDeadlines(new Date('2026-12-24T10:00:00Z'));
assert.ok(deadlines.length >= 2 && deadlines.length <= 4);
assert.ok(deadlines[0].daysLeft <= deadlines[1].daysLeft);
assert.ok(deadlines.some((d) => d.category === 'Monthly VAT & TDS'));

// 6. Invalid input guards
assert.throws(() => convertBsToAd(1999, 1, 1));
assert.throws(() => convertBsToAd(2083, 9, 32));
assert.throws(() => convertAdToBs(2025, 2, 29));

console.log('✅ All BS <-> AD calendar, NST boundary, age, and IRD deadline tests passed!');
