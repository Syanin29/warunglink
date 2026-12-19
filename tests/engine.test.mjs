import test from 'node:test';import assert from 'node:assert/strict';
import{DEMO_OFFERS,rankOffers,reorderPlan,draftOrder,runNetwork}from'../runtime/engine.mjs';
test('ranks eligible offers',()=>{const r=rankOffers(DEMO_OFFERS,'rice',50);assert.equal(r.length,3);assert.ok(r[0].score<=r[1].score)});
test('minimum quantity filters offers',()=>assert.equal(rankOffers(DEMO_OFFERS,'rice',20).length,1));
test('reorder plan',()=>assert.deepEqual(reorderPlan([{item:'rice',onHand:18,reorderAt:25,target:75}])[0].quantity,57));
test('write action needs confirmation',()=>assert.equal(draftOrder(DEMO_OFFERS[0],50).status,'needs_confirmation'));
test('network demo needs no key',()=>assert.equal(runNetwork('stock reorder',{stock:[{item:'sugar',onHand:6,reorderAt:8,target:30}]}).agent,'inventory_agent'));
