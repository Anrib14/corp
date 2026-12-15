import test from 'node:test';
import assert from 'node:assert/strict';
import {calculate, formatMetric} from '../metrics.mjs';
import {pacing} from '../analytics.mjs';

const store = {spend:1000,revenue:1800,variableCost:200,impressions:100000,clicks:2000,conversions:40};
test('store launch benchmarks', () => {
  assert.deepEqual(calculate(store), {
    profit:600,roas:1.8,roi:0.6,cpa:25,cpc:0.5,cpm:10,ctr:0.02,cvr:0.02,
    breakEvenCpa:40,breakEvenRoas:1.125
  });
});
test('fractional event counts rejected', () => {
  for (const key of ['clicks','impressions','conversions'])
    assert.throws(() => calculate({...store,[key]:1.2}), /whole/);
});
test('units stay distinct', () => {
  assert.equal(formatMetric(12,'money','EUR'),'€12.00');
  assert.equal(formatMetric(12,'count'),'12');
  assert.equal(formatMetric(null),'—');
  assert.equal(formatMetric(.02,'percent'),'2%');
  assert.equal(formatMetric(1.8,'multiple'),'1.8×');
});
test('projection can exceed budget', () => {
  const result = pacing({budget:1000,spent:600,days:30,elapsed:10});
  assert.equal(result.projected,1800);
  assert.equal(result.requiredDaily,20);
});
