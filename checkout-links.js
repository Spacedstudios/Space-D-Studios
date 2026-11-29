(function(){
  // Stripe is intentionally offline. Historical inactive links: ../agreement/stripe-old-links.md
  // Fill only this map with Payment Links from the future Space D-owned Stripe account.
  const links=Object.freeze({
    launch:'',orbit:'',warp:'',hyperspace:'',
    'gift-launch':'','gift-orbit':'','gift-discovered':'','gift-hyperspace':'',
    'gift-250':'','gift-500':'','gift-1000':''
  });
  const safeStripeUrl=value=>typeof value==='string'&&/^https:\/\/buy\.stripe\.com\/[A-Za-z0-9_-]+$/.test(value);
  const redirects=[];
  window.__spaceDCheckoutTest={redirects};
  const email=selection=>{
    const subject=selection.gift?'Gift Card Request — '+selection.label:'Reserve My Spot — '+selection.label;
    const body=selection.gift
      ?'Space D Studios gift card request\n\nGift: '+selection.label+'\n\nPlease help me confirm this gift card and arrange delivery by email.'
      :'Space D Studios reservation request\n\nPackage: '+selection.label+'\n\nName:\nBusiness name:\nTrade (what you do):\nState:\nBest phone number:\n\nPlease confirm my spot and send the invoice.';
    const mailto='mailto:reserve@spacedstudios.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    redirects.push(mailto);
    window.location.href=mailto;
  };
  const redirect=(form,url,selection)=>{
    if(safeStripeUrl(url)){form.setAttribute('aria-busy','true');window.location.assign(url);return}
    email(selection);
  };
  const reserve=document.getElementById('rf');
  if(reserve){
    document.getElementById('stripe-checkout')?.setAttribute('type','submit');
    const names={launch:'Launch — $1,400 + $99/month',orbit:'Orbit — $2,400 + $129/month',warp:'Warp — $3,400 + $149/month',hyperspace:'Hyperspace — $5,400 + $199/month'};
    reserve.addEventListener('submit',event=>{
      event.preventDefault();
      let requested=(document.getElementById('plan')?.value||new URLSearchParams(window.location.search).get('plan')||'').toLowerCase();
      if(requested==='discovered')requested='warp';
      const plan=Object.prototype.hasOwnProperty.call(names,requested)?requested:'warp';
      redirect(reserve,links[plan],{label:names[plan]});
    });
  }
  const gift=document.getElementById('gift-form');
  if(gift){
    document.getElementById('stripe-checkout')?.setAttribute('type','submit');
    const names={launch:'Launch plan — $1,400 Black Friday pricing',orbit:'Orbit plan — $2,400 Black Friday pricing',discovered:'Warp plan — $3,400 Black Friday pricing',hyperspace:'Hyperspace plan — $5,400 Black Friday pricing'};
    gift.addEventListener('submit',event=>{
      event.preventDefault();
      const selected=document.querySelector('input[name="gift"]:checked')?.value||'500';
      const label=names[selected]||('$'+Number(selected).toLocaleString('en-US')+' gift amount toward any Space D service');
      redirect(gift,links['gift-'+selected],{gift:true,label});
    });
  }
})();
