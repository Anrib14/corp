import {test} from 'node:test';import assert from 'node:assert/strict';import {calculate,forecast,utm} from '../metrics.mjs';
test('campaign metrics',()=>{const r=calculate({spend:1000,impressions:100000,clicks:2000,conversions:40,revenue:1800,variableCost:200});assert.equal(r.profit,600);assert.equal(r.roas,1.8);assert.equal(r.roi,.6);assert.equal(r.cpa,25);assert.equal(r.cpc,.5);assert.equal(r.cpm,10);assert.equal(r.ctr,.02);assert.equal(r.cvr,.02);assert.equal(r.breakEvenCpa,40);assert.equal(r.breakEvenRoas,1.125);});
test('zero denominators',()=>{const r=calculate({spend:0,impressions:0,clicks:0,conversions:0,revenue:0,variableCost:0});assert.equal(r.profit,0);assert.equal(r.roas,null);assert.equal(r.cpa,null);assert.equal(r.breakEvenRoas,null);});
test('invalid inputs rejected',()=>assert.throws(()=>forecast({payout:1,cpa:-1,goal:1})));
test('planner rounds up',()=>assert.deepEqual(forecast({payout:40,cpa:25,goal:5000}),{margin:15,conversions:334,budget:8350,revenue:13360}));
test('unprofitable plan',()=>assert.equal(forecast({payout:25,cpa:25,goal:100}).budget,null));
test('UTM encoding and existing parameters',()=>{const u=new URL(utm('https://example.com/?id=1#section',{source:'paid social',campaign:'winter'}));assert.equal(u.searchParams.get('id'),'1');assert.equal(u.searchParams.get('utm_source'),'paid social');assert.equal(u.hash,'#section');});
test('reject unsafe scheme',()=>assert.throws(()=>utm('javascript:alert(1)',{source:'a'})));
