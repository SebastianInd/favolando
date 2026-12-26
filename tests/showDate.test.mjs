import assert from 'node:assert/strict';
import test from 'node:test';
import { isPastShow, parseShowDate } from '../src/pages/showDate.ts';

test('parses Italian dates and rejects unrecognized or invalid dates', () => {
  const date = parseShowDate(' 21 FEBBRAIO 2027 ');
  assert.ok(date);
  assert.equal(date.getFullYear(), 2027);
  assert.equal(date.getMonth(), 1);
  assert.equal(date.getDate(), 21);
  assert.equal(parseShowDate('29 febbraio 2027'), null);
  assert.ok(parseShowDate('29 febbraio 2028'));
  assert.equal(parseShowDate('12 unknown 2027'), null);
  assert.equal(parseShowDate('2027-02-21'), null);
});

test('shows become past only after their local calendar day', () => {
  const date = parseShowDate('20 dicembre 2026');
  assert.equal(isPastShow(date, new Date(2026, 11, 19, 23, 59)), false);
  assert.equal(isPastShow(date, new Date(2026, 11, 20, 23, 59)), false);
  assert.equal(isPastShow(date, new Date(2026, 11, 21)), true);
  assert.equal(isPastShow(null, new Date(2026, 11, 21)), false);
});
