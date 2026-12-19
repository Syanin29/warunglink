export const DEMO_OFFERS=[
 {id:'sup-a',supplier:'Supplier A',item:'rice',unit:'kg',price:12500,leadDays:1,minimum:25},
 {id:'sup-b',supplier:'Supplier B',item:'rice',unit:'kg',price:12100,leadDays:3,minimum:50},
 {id:'coop',supplier:'Village Cooperative',item:'rice',unit:'kg',price:12350,leadDays:2,minimum:20},
 {id:'sup-a-oil',supplier:'Supplier A',item:'cooking oil',unit:'L',price:17800,leadDays:1,minimum:12},
 {id:'coop-oil',supplier:'Village Cooperative',item:'cooking oil',unit:'L',price:17400,leadDays:2,minimum:10}
];
export function rankOffers(offers,item,quantity){
 if(!item||!Number.isFinite(quantity)||quantity<=0) throw new Error('item and positive quantity required');
 return offers.filter(o=>o.item===item&&quantity>=o.minimum)
  .map(o=>({...o,total:o.price*quantity,score:o.price*quantity+o.leadDays*1000}))
  .sort((a,b)=>a.score-b.score);
}
export function reorderPlan(stock){
 return stock.filter(x=>x.onHand<=x.reorderAt).map(x=>({item:x.item,quantity:Math.max(x.target-x.onHand,0),reason:`${x.onHand} left; reorder point ${x.reorderAt}`}));
}
export function draftOrder(offer,quantity,confirmed=false){
 if(!confirmed) return {status:'needs_confirmation',offer,quantity,total:offer.price*quantity};
 return {status:'draft_created',id:`WL-${offer.id}-${quantity}`,offer,quantity,total:offer.price*quantity,payment:'not_collected'};
}
export function runNetwork(input,state){
 const q=String(input||'').toLowerCase();
 if(q.includes('stock')||q.includes('reorder')) return {agent:'inventory_agent',result:reorderPlan(state.stock)};
 const item=q.includes('oil')?'cooking oil':'rice';
 const quantity=Number((q.match(/\d+/)||[50])[0]);
 const ranked=rankOffers(DEMO_OFFERS,item,quantity);
 return {agent:'procurement_agent',item,quantity,recommendation:ranked[0]||null,alternatives:ranked.slice(1),guardrail:'Draft only. Owner confirmation is required before any order.'};
}
