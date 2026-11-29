/* Preview catalog. Never use browser prices as payment authority. */
(function(root){'use strict';
const catalog=Object.freeze({
 launch:{name:'Launch',setup:1400,regular:2400,monthly:99,description:'Custom website, mobile speed + click-to-call, quote form and a 15-second jingle. Exclusive in your state.'},
 orbit:{name:'Orbit',setup:2400,regular:4200,monthly:129,description:'Everything in Launch, plus Google Business Profile setup, keywords + SEO, a monthly report and a 30-second jingle.'},
 warp:{name:'Warp',setup:3400,regular:6400,monthly:149,description:'Everything in Orbit, plus 5 service-area town pages, review-request texts, the full jingle with cuts and on-hold version, and ongoing support.'},
 hyperspace:{name:'Hyperspace',setup:5400,regular:9400,monthly:199,description:'Everything in Warp, plus a 60-second video ad, 10 service-area towns, weekly Google posts, missed-call text-back, quote follow-ups and appointment reminders.'}});
const aliases={discovered:'warp'};
const normalize=id=>{id=String(id||'').toLowerCase();return aliases[id]||id};
const valid=id=>Object.prototype.hasOwnProperty.call(catalog,normalize(id));
const totals=id=>{id=normalize(id);return valid(id)?{setup:catalog[id].setup,deposit:catalog[id].setup/2,balance:catalog[id].setup/2,monthly:catalog[id].monthly}:null};
const api={catalog,valid,totals,normalize};if(typeof module!=='undefined')module.exports=api;else root.SpaceDCommerce=api;
})(typeof window==='undefined'?globalThis:window);
