import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateEconomics,defaultEconomics} from '../src/economics.ts';
test('reduced-rate downtime values only the lost rate differential',()=>{
 const r=calculateEconomics({...defaultEconomics,baselineHours:24,improvedHours:0});
 assert.ok(Math.abs(r.modeledRevenueDifference-41200)<0.00001);
});
test('ordering outside the restoration critical path produces no revenue benefit',()=>{
 const r=calculateEconomics({...defaultEconomics,changesCriticalPath:false});
 assert.equal(r.modeledRevenueDifference,0);assert.ok(r.modeledNet<0);
});
test('slower restoration is reported as a negative benefit, not clipped away',()=>{
 assert.ok(calculateEconomics({...defaultEconomics,improvedHours:96}).modeledRevenueDifference<0);
});
test('full paid standby has no downtime revenue exposure or finite breakeven',()=>{
 const r=calculateEconomics({...defaultEconomics,paidFraction:1});assert.equal(r.modeledRevenueDifference,0);assert.equal(r.breakEvenHours,null);
});
test('invalid economic inputs fail explicitly',()=>{
 assert.throws(()=>calculateEconomics({...defaultEconomics,paidFraction:1.1}));
 assert.throws(()=>calculateEconomics({...defaultEconomics,dayrate:NaN}));
});
test('a cheaper alternative retains its negative direct-cost difference',()=>{
 const r=calculateEconomics({...defaultEconomics,baselineHours:24,improvedHours:24,incrementalPurchase:-30000,setup:0,maintenance:0,review:0,inference:0});
 assert.equal(r.modeledNet,30000);assert.equal(r.breakEvenHours,0);
});
