import { test } from 'node:test';
import assert from 'node:assert/strict';
import { direction, parseRelated, parseTrendsJson } from '../src/sources/trends.mjs';
import { summarizeSignals } from '../src/signals.mjs';

test('trends: strips the anti-XSSI prefix', () => {
  assert.deepEqual(parseTrendsJson(")]}',\n{\"a\":1}"), { a: 1 });
});

test('trends: direction compares the last 8 weeks with the whole period', () => {
  assert.equal(direction([...Array(44).fill(20), ...Array(8).fill(60)]), 'rising');
  assert.equal(direction([...Array(44).fill(60), ...Array(8).fill(10)]), 'falling');
  assert.equal(direction(Array(52).fill(30)), 'flat');
  assert.equal(direction([1, 2, 3]), 'flat');
});

test('trends: related queries split into top and rising', () => {
  const data = {
    default: {
      rankedList: [
        { rankedKeyword: [{ query: 'best amp sim', formattedValue: '100' }] },
        { rankedKeyword: [{ query: 'roomtone amp sim', formattedValue: 'Breakout' }] },
      ],
    },
  };
  assert.deepEqual(parseRelated(data), {
    top: [{ query: 'best amp sim', value: '100' }],
    rising: [{ query: 'roomtone amp sim', value: 'Breakout' }],
  });
  assert.deepEqual(parseRelated({}), { top: [], rising: [] });
});

test('signals summary includes Trends and Search Console', () => {
  const out = summarizeSignals({
    autocomplete: [], reddit: [], news: [], youtube: [],
    searchConsole: [{ query: 'mixe metal', impressions: 40, clicks: 1, position: 12.3 }],
    trends: [{ keyword: 'amp sim', geo: 'world', direction: 'flat', top: [{ query: 'best amp sim' }], rising: [{ query: 'roomtone amp sim', value: 'Breakout' }] }],
  });
  assert.match(out, /mixe metal \| 40 \| 1 \| 12.3/);
  assert.match(out, /"amp sim" \[world\] flat \| top: best amp sim \| rising: roomtone amp sim \(Breakout\)/);
});
