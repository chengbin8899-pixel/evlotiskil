(()=>{
const $=id=>document.getElementById(id), out=$('breakdown'),link=$('use-plan');
const result=$('minimum-result'), more=$('raise-total'), fewer=$('reduce-count');
function apply(id,button){
 $(id).value=button.dataset.amount;
 calc();
 $(id).focus();
}
more.onclick=()=>apply('pieces',more);
fewer.onclick=()=>apply('designs',fewer);
function calc(){
 $('alternatives').hidden=true;
 result.textContent='';

 const q=$('pieces').valueAsNumber,d=$('designs').valueAsNumber,fee=$('setup').valueAsNumber,price=$('price').valueAsNumber,other=$('other').valueAsNumber;
 link.hidden=true;
 if(![$('pieces'),$('designs'),$('each-min'),$('lot-min'),$('price'),$('setup'),$('other')].every(i=>i.validity.valid)||d>q){out.textContent='Use whole quantities, at least one piece per design, and non-negative prices.';return}
 let a=Math.floor(q/d),r=q%d;
 let values=Array.from({length:d},(_,i)=>a+(i<r?1:0));
 const per=Number($('each-min').value), lot=Number($('lot-min').value);
 const required=Math.max(per*d,lot), possible=per?Math.floor(q/per):d;
 if(!per&&!lot)result.textContent='Enter a quoted limit to check the split. Only quantities go into your brief.';
 else if(q>=required)result.textContent='Meets the limits entered.'+(!per?' Per-design minimum unchecked.':'')+(!lot?' Fabric minimum unchecked.':'')+' Confirm the split before ordering.';
 else{
  result.textContent='Short by '+(required-q)+' pieces. Keeping '+d+' runs requires at least '+required+' total under the limits entered.'+(!lot||!per?' The blank limit is unchecked.':'')+' Recheck rates after changing the split.';
  if(required<=999999){
   $('alternatives').hidden=false;
   more.dataset.amount=required;
   more.textContent='Use '+required+' pieces';
   $('reduce-wrap').hidden=!(q>=lot && possible>=1 && possible<d);
   fewer.dataset.amount=possible;
   fewer.textContent='Keep '+q+' · use '+possible+(possible===1?' run':' runs');
  }
 }
 let parts=(r?r+' × '+(a+1)+' plus ':'')+(d-r)+' × '+a+' = '+q+' pieces.';
 if([price,fee,other].every(Number.isFinite)){
 let cost=price*q+fee*d+other;
 parts+=' Estimate: '+cost.toFixed(2)+' total, '+(cost/q).toFixed(2)+' per piece in your currency.';
 }else parts+=' For a cost estimate, fill in all three cost fields. Use 0 for charges that do not apply.';
 out.textContent=parts;
 link.textContent=q<required?'Ask about this smaller split ↗':'Use this split in my brief ↗';
 link.href='project-brief.html?product=90cm-double-sided-silk-scarf&plan='+values.join(',');
 link.hidden=false;
}
$('order-plan').addEventListener('input',calc);
$('order-plan').addEventListener('submit',e=>{e.preventDefault();calc()});calc();
})();
