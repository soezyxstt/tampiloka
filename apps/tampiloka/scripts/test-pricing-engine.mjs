import {test} from 'node:test';
import assert from 'node:assert/strict';
import {calculatePricing as quote,tierCost} from '../lib/pricing-engine.mjs';
import {families,serviceBilling,availableBillingCycles,normalizeBillingCycle} from '../lib/service-pricing.mjs';
import {selectedFamily,familyUrl} from '../lib/service-selection.mjs';
import {rates} from '../lib/pricing-rates-v1.mjs';
const base={family:'cafe',level:2,operations:true,fnbLocations:5,warehouses:1,attendance:0,website:false,sameSku:true,membership:false,capacity:0};
test('single packages retain published promo prices',()=>{for(const f of families) for(let i=0;i<f.plans.length;i++){const q=quote({requirements:[{family:f.id,minLevel:i}]}); assert.deepEqual([q.setup,q.monthly],f.plans[i].slice(4,6).map(n=>n*1000),`${f.id} ${i}`)}});
test('multilocation example and additions',()=>{let q=quote(base); assert.deepEqual([q.setup,q.monthly],[5314000,529000]); q=quote({...base,website:true}); assert.deepEqual([q.setup,q.monthly],[5663000,539000]); q=quote({...base,website:true,attendance:30}); assert.equal(q.monthly,618000)});
test('incremental stock and F&B tiers',()=>{assert.deepEqual(tierCost(4,rates.fnbTiers),[596,76]);assert.deepEqual(tierCost(5,rates.fnbTiers),[715,91]);assert.deepEqual(tierCost(10,rates.stockTiers),[2640,426])});
test('shared data and workspace use maximum, separate scope pays again',()=>{const requirements=[{family:'cafe',minLevel:2},{family:'operations'}]; const shared=quote({requirements}); const separate=quote({requirements:[requirements[0],{...requirements[1],data:'other'}]}); assert.deepEqual([separate.setup-shared.setup,separate.monthly-shared.monthly],[-40000,13000]); assert.ok(!separate.lines.some(x=>x.id==='connector')); const otherOrg=quote({requirements:[requirements[0],{...requirements[1],organization:'other'}]}); assert.ok(otherOrg.setup>separate.setup); assert.ok(shared.unknown.includes('crossDomainIntegration'))});
test('cashier coverage is per outlet, not warehouse or other workspace',()=>{const cafe={family:'cafe',minLevel:2,outlets:['a','b']}; const op={family:'operations',locations:3,cashierOutlets:['a','b']}; let q=quote({requirements:[cafe,op]}); assert.equal(q.selected[1].level,0); q=quote({requirements:[cafe,{...op,cashierOutlets:['a','c']}]}); assert.equal(q.selected[1].level,1); q=quote({requirements:[cafe,{...op,workspace:'other'}]}); assert.equal(q.selected[1].level,1)});
test('dependencies select cheapest eligible first year',()=>{let q=quote({requirements:[{family:'commerce'}],membership:true}); assert.equal(q.selected[0].level,2); q=quote({requirements:[{family:'cafe'},{family:'commerce'}],gateway:true}); assert.ok(q.selected.some(x=>x.level===3)); const alternatives=[quote({requirements:[{family:'cafe',minLevel:3},{family:'commerce'}]}),quote({requirements:[{family:'cafe'},{family:'commerce',minLevel:3}]})]; assert.equal(q.firstYear,Math.min(...alternatives.map(x=>x.firstYear)))});
test('capacity uses ceiling blocks and unpriced conditions remain visible',()=>{let q=quote({requirements:[{family:'booking',minLevel:2,providers:11},{family:'school',minLevel:2,students:201}],attendance:21,flags:['recipes','offline']}); assert.equal(q.lines.filter(x=>x.id==='capacity').reduce((a,x)=>a+x.monthly,0),2*29+2*49); assert.equal(q.lines.find(x=>x.id==='attendance').monthly,79); assert.ok(q.unknown.includes('recipes')); assert.ok(q.unknown.includes('offline'))});
test('invalid inputs rejected',()=>{for(const n of [-1,1.5,NaN,Infinity,1000]) assert.throws(()=>quote({...base,attendance:n}),RangeError); for(const x of [{requirements:[]},{requirements:[{family:'cafe',minLevel:4}]},{requirements:[{family:'operations',locations:1,cashierOutlets:['a','b']}]},{requirements:[{family:'cafe'}],membership:true},{requirements:[{family:'website'}],gateway:true},{requirements:[{family:'cafe'}],website:'invalid'}]) assert.throws(()=>quote(x),RangeError)});

test('shared line ownership follows exact scopes without changing totals', () => {
 const separate=quote({requirements:[{family:'cafe',organization:'a',workspace:'a'},{family:'commerce',organization:'b',workspace:'b'}]});
 const accounts=separate.lines.filter(x=>x.id==='shared:account');
 assert.deepEqual(accounts.map(x=>x.families),[['cafe'],['commerce']]);
 const together=quote({requirements:[{family:'cafe'},{family:'commerce'}]});
 assert.deepEqual(together.lines.filter(x=>x.id==='shared:account').map(x=>x.families),[['cafe','commerce']]);
 assert.equal(separate.lines.reduce((n,x)=>n+x.setup,0)*1000,separate.setup);
 assert.equal(together.lines.reduce((n,x)=>n+x.monthly,0)*1000,together.monthly);
});

test('published package prices match the November brief, including normal rates', () => {
 const expected = {
  cafe: [[499,69,799,109],[899,99,1490,159],[1390,129,2290,199],[1790,149,2990,249]],
  commerce: [[799,79,1290,129],[1090,99,1790,159],[1490,139,2490,219],[1890,169,3190,279]],
  booking: [[899,79,1490,129],[1190,109,1990,179],[1590,149,2590,239],[1990,179,3290,299]],
  school: [[990,89,1690,149],[1390,119,2290,199],[1890,159,3190,259],[2490,199,4190,329]],
  website: [[599,49,990,null,290],[899,79,1490,null,470]],
 };
 for(const family of families) assert.deepEqual(family.plans.map(plan=>plan.slice(4)),expected[family.id],family.id);
});

test('annual billing charges ten months and setup appears only in the first year', () => {
 const monthly = quote({requirements:[{family:'cafe',minLevel:3}],billingCycle:'monthly'});
 const annual = quote({requirements:[{family:'cafe',minLevel:3}],billingCycle:'annual'});
 assert.deepEqual([monthly.invoiceAmount,monthly.firstYear,monthly.secondYear],[149000,3578000,1788000]);
 assert.deepEqual([annual.invoiceAmount,annual.firstYear,annual.secondYear,annual.annualSavings],[1490000,3280000,1490000,298000]);
 assert.equal(annual.billingMonths,12);
 for(const family of families.filter(f=>f.id!=='website')) for(let level=0;level<family.plans.length;level++) {
  const preview=serviceBilling(family.id,level,'annual');
  const calculation=quote({requirements:[{family:family.id,minLevel:level}],billingCycle:'annual'});
  assert.deepEqual([calculation.setup,calculation.invoiceAmount,calculation.firstYear,calculation.secondYear],[preview.setup,preview.invoiceAmount,preview.firstYear,preview.secondYear]);
  assert.equal(calculation.annualRecurring,calculation.monthly*10);
 }
});

test('website invoices use explicit six-month prices and never bill monthly', () => {
 const cases = [
  [0,'semiannual',290000,1179000,580000],
  [0,'annual',490000,1089000,490000],
  [1,'semiannual',470000,1839000,940000],
  [1,'annual',790000,1689000,790000],
 ];
 for(const [level,billingCycle,invoice,first,second] of cases) {
  const preview=serviceBilling('website',level,billingCycle);
  const calculation=quote({requirements:[{family:'website',minLevel:level}],billingCycle});
  for(const value of [preview,calculation]) assert.deepEqual([value.invoiceAmount,value.firstYear,value.secondYear],[invoice,first,second]);
  assert.equal(preview.normalMonthly,null);
  assert.equal(preview.normalInvoiceAmount,null);
 }
 assert.deepEqual(availableBillingCycles('website'),['semiannual','annual']);
 assert.deepEqual(availableBillingCycles(['commerce','website']),['semiannual','annual']);
 assert.equal(normalizeBillingCycle(undefined,'website'),'semiannual');
 assert.equal(normalizeBillingCycle('quarterly','website'),'semiannual');
 assert.equal(normalizeBillingCycle(undefined,'cafe'),'quarterly');
 assert.throws(()=>normalizeBillingCycle('weekly','cafe'),RangeError);
 assert.throws(()=>quote({requirements:[{family:'cafe'}],billingCycle:['annual']}),RangeError);
 assert.equal(quote({requirements:[{family:'website'}],billingCycle:'monthly'}).billingCycle,'semiannual');
});

test('combined billing keeps shared savings and the website adjustment exactly once', () => {
 const requirements=[{family:'cafe',minLevel:2},{family:'website',minLevel:0}];
 const semiannual=quote({requirements,billingCycle:'semiannual'});
 // Base prices: 1,390 + 599 setup, 129 + 49 monthly; shared account: 99 / 9.
 assert.deepEqual([semiannual.setup,semiannual.monthly,semiannual.invoiceAmount,semiannual.firstYear,semiannual.secondYear],[1890000,169000,1010000,3910000,2020000]);
 assert.deepEqual(semiannual.savings,{setup:99000,monthly:9000});
 const annual=quote({requirements,billingCycle:'annual'});
 assert.deepEqual([annual.invoiceAmount,annual.firstYear,annual.secondYear],[1690000,3580000,1690000]);
 const separate=quote({requirements:[requirements[0],{...requirements[1],organization:'other',workspace:'other'}],billingCycle:'semiannual'});
 assert.deepEqual([separate.setup, separate.invoiceAmount],[1989000,1064000]);
});

test('annual optimization still chooses the lowest eligible first-year total', () => {
 const requirements=[{family:'cafe'},{family:'commerce'}];
 const chosen=quote({requirements,gateway:true,billingCycle:'annual'});
 const alternatives=[
  quote({requirements:[{family:'cafe',minLevel:3},{family:'commerce'}],billingCycle:'annual'}),
  quote({requirements:[{family:'cafe'},{family:'commerce',minLevel:3}],billingCycle:'annual'}),
 ];
 assert.equal(chosen.firstYear,Math.min(...alternatives.map(value=>value.firstYear)));
 assert.equal(chosen.invoiceAmount,chosen.monthly*10);
});

test('public family aliases preserve existing IDs and navigation state', () => {
 assert.equal(selectedFamily('toko'),'commerce');
 assert.equal(selectedFamily('pendidikan'),'school');
 assert.equal(selectedFamily('commerce'),'commerce');
 assert.equal(selectedFamily('school'),'school');
 assert.equal(selectedFamily('__proto__'),'cafe');
 assert.equal(familyUrl('https://tampiloka.site/en/paket?billing=annual&estimate=saved#estimasi','toko'),'/en/paket?billing=annual&estimate=saved&family=toko#estimasi');
 assert.equal(serviceBilling('toko',0,'annual').invoiceAmount,790000);
 assert.equal(serviceBilling('pendidikan',0,'annual').invoiceAmount,890000);
});
