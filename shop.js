// Sales switch on and off by themselves (Swiss time). Keep these equal to the sales in Payhip.
const SALES=[
 {from:'2026-12-08T00:00+01:00',to:'2026-12-21T00:00+01:00',off:45,text:'Launch sale: 45% off all paid plans, until midnight December 20 (Swiss time)'},
 {from:'2027-01-01T00:00+01:00',to:'2027-01-08T00:00+01:00',off:30,text:'New Year sale: 30% off all paid plans, until midnight January 7 (Swiss time)'}];
{const n=Date.now(),s=SALES.find(x=>n>=Date.parse(x.from)&&n<Date.parse(x.to)),usd=v=>'$'+(v%1?v.toFixed(2):v);
if(s){const e=document.getElementById('sale');e.textContent=s.text;e.hidden=false;
 document.querySelectorAll('[data-p]').forEach(e=>{const p=+e.dataset.p;e.innerHTML=`<s>${usd(p)}</s>${usd(Math.round(p*(100-s.off))/100)}`});
 document.querySelectorAll('.off').forEach(e=>{e.textContent=s.off+'% off';e.hidden=false})}}
