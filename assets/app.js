
function money(n){return '$'+n.toFixed(2)}
function track(name,params){if(window.gtag)gtag('event',name,params||{})}
document.addEventListener('click',function(e){var a=e.target.closest('a');if(a&&a.hostname&&a.hostname!==location.hostname)track('outbound_click',{link_url:a.href})});
function calc(){
 var p=parseFloat(document.getElementById('price').value)||0;
 var shipEl=document.getElementById('ship');var ship=shipEl?(parseFloat(shipEl.value)||0):0;
 var cost=parseFloat(document.getElementById('cost').value)||0;
 var cfg=window.FEE_CFG,fee=0,lines=[];
 if(cfg.type==='ebay'){
   var sel=document.getElementById('cat');var rate=parseFloat(sel.value);
   var total=p+ship;var per=total<=10?0.30:0.40;
   if(sel.dataset.noper)per=0;
   var cap=parseFloat(sel.dataset.cap||7500),over=parseFloat(sel.dataset.over||2.35);
   fee=Math.min(total,cap)*rate/100+Math.max(0,total-cap)*over/100+per;
   lines=[['Total amount of sale',money(total)],['Final value fee ('+rate+'%)','-'+money(fee-per)],['Per-order fee','-'+money(per)]];
 }else if(cfg.type==='shopify'){
   var plan=document.getElementById('cat');var r=parseFloat(plan.value);
   fee=p*r/100+0.30;
   lines=[['Order total',money(p)],['Card processing ('+r+'% + 30\u00a2)','-'+money(fee)]];
   if(document.getElementById('third').checked){var t=p*0.02;fee+=t;lines.push(['Third-party transaction fee (2%)','-'+money(t)])}
 }else if(cfg.type==='poshmark'){
   fee=p<15?2.95:p*0.20;
   lines=[['Sale price',money(p)],['Poshmark commission','-'+money(fee)]];
 }else if(cfg.type==='mercari'){
   var base=p+ship;fee=base*0.10;var buyer=base*0.036;
   lines=[['Item price + buyer-paid shipping',money(base)],['Seller fee (10%)','-'+money(fee)],['Buyer Protection fee (3.6%, paid by buyer)',money(buyer)]];
 }
 var keep=(cfg.type==='shopify'?p:p+ (cfg.type==='poshmark'?0:ship))-fee;
 var html=lines.map(function(l){return '<div><span>'+l[0]+'</span><span class="fee">'+l[1]+'</span></div>'}).join('');
 html+='<div class="keep"><span>You keep</span><span>'+money(keep)+'</span></div>';
 if(cost>0)html+='<div><span>Profit after item cost</span><span>'+money(keep-cost)+'</span></div>';
 var pct=p>0?(fee/p*100):0;
 html+='<div><span>Effective fee rate</span><span>'+pct.toFixed(1)+'% of item price</span></div>';
 document.getElementById('out').innerHTML=html;
 track('calculate',{platform:cfg.type,price:p,fee:Math.round(fee*100)/100});
}
document.addEventListener('DOMContentLoaded',function(){
 ['price','ship','cost','cat','third'].forEach(function(id){var el=document.getElementById(id);if(el)el.addEventListener('input',calc)});
 calc();
});
