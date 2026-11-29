/* Separate visitor-facing site-tour entry. A logo film is not a site tour. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory;else factory(root.document,root);})(typeof window!=='undefined'?window:globalThis,function(doc,win){
'use strict';
const actions=doc.querySelector('.hero-actions');
if(!actions||doc.getElementById('space-d-site-tour-entry'))return null;
const raw=doc.currentScript&&doc.currentScript.getAttribute('data-site-tour-src');
let source='';
if(raw&&raw.trim()){try{const url=new win.URL(raw.trim(),doc.baseURI),base=new win.URL(doc.baseURI);if(url.origin===base.origin&&['https:','http:','file:'].includes(url.protocol)&&/\.mp4$/i.test(url.pathname))source=url.href;}catch(_){}}
const entry=doc.createElement(source?'a':'button');entry.id='space-d-site-tour-entry';entry.className='button ghost';
if(source){entry.href=source;entry.textContent='Watch the Space D site tour';entry.setAttribute('data-walkthrough','');entry.setAttribute('data-title','Space D Studios website');}
else{entry.type='button';entry.disabled=true;entry.textContent='Space D site tour — coming soon';}
actions.prepend(entry);
return {entry,source};
});
