(()=>{
const $=id=>document.getElementById(id), out=$('breakdown'),link=$('use-plan');
function calc(){
 const q=$('pieces').valueAsNumber,d=$('designs').valueAsNumber,fee=$('setup').valueAsNumber,price=$('price').valueAsNumber,other=$('other').valueAsNumber;
 link.hidden=true;
 if(![$('pieces'),$('designs'),$('price'),$('setup'),$('other')].every(i=>i.validity.valid)||d>q){out.textContent='Use whole quantities, at least one piece per design, and non-negative prices.';return}
 let a=Math.floor(q/d),r=q%d;
 let values=Array.from({length:d},(_,i)=>a+(i<r?1:0));
 let parts=(r?r+' × '+(a+1)+' plus ':'')+(d-r)+' × '+a+' = '+q+' pieces.';
 if([price,fee,other].every(Number.isFinite)){
 let cost=price*q+fee*d+other;
 parts+=' Estimate: '+cost.toFixed(2)+' total, '+(cost/q).toFixed(2)+' per piece in your currency.';
 }else parts+=' For a cost estimate, fill in all three cost fields. Use 0 for charges that do not apply.';
 out.textContent=parts;
 link.href='project-brief.html?product=90cm-double-sided-silk-scarf&plan='+values.join(',');
 link.hidden=false;
}
$('order-plan').addEventListener('input',calc);
$('order-plan').addEventListener('submit',e=>{e.preventDefault();calc()});calc();
})();
