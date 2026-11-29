import { test } from 'node:test';
import assert from 'node:assert/strict';
import { decodeEstimate, encodeEstimate, estimateDefaults } from './estimate-url.mjs';
test('round trips all estimate fields', () => {
 const state={...estimateDefaults,levels:{cafe:2,commerce:1},values:{...estimateDefaults.values,outlets:'12',staff:'33'},shared:true,sku:true,membership:true,gateway:true,site:'dynamic',flags:['offline','recipes'],billingCycle:'annual'};
 assert.deepEqual(decodeEstimate(encodeEstimate(state)),state);
});
test('rejects untrusted versions, identifiers, quantities and oversized data', () => {
 const valid=JSON.parse(encodeEstimate(estimateDefaults));
 for(const payload of [{...valid,v:3},{...valid,levels:{evil:0}},{...valid,levels:{cafe:999}},{...valid,values:{...valid.values,staff:'999999'}},{...valid,flags:['evil']},{...valid,site:'evil'},{...valid,shared:'true'},{...valid,billingCycle:'weekly'},{...valid,billingCycle:12},{...valid,levels:{website:0},billingCycle:'monthly'},{...valid,unexpected:true}]) assert.equal(decodeEstimate(JSON.stringify(payload)),null);
 assert.equal(decodeEstimate('x'.repeat(1501)),null);
 assert.equal(decodeEstimate('{'),null);
});

test('version 1 links retain selections and adopt the applicable billing default', () => {
 const {billingCycle, ...state}=estimateDefaults;
 assert.equal(billingCycle,'quarterly');
 const previous={v:1,...state,levels:{cafe:2,commerce:1},shared:true};
 assert.deepEqual(decodeEstimate(JSON.stringify(previous)),{...state,levels:previous.levels,shared:true,billingCycle:'quarterly'});
 const previousWebsite={...previous,levels:{website:1}};
 assert.equal(decodeEstimate(JSON.stringify(previousWebsite)).billingCycle,'semiannual');
 // Version 1 never accepted arbitrary billing state or extra keys.
 assert.equal(decodeEstimate(JSON.stringify({...previous,billingCycle:'annual'})),null);
});

test('version 2 keeps both allowed website billing choices and omits no fields', () => {
 for(const billingCycle of ['semiannual','annual']) {
  const state={...estimateDefaults,levels:{website:1,booking:2},billingCycle};
  const encoded=encodeEstimate(state);
  assert.equal(JSON.parse(encoded).v,2);
  assert.deepEqual(decodeEstimate(encoded),state);
 }
 const {billingCycle,...incomplete}=estimateDefaults;
 assert.ok(billingCycle);
 assert.equal(encodeEstimate(incomplete),null);
});
