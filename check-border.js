(()=>{
const form=document.getElementById('border-tool');
const result=document.getElementById('border-result'),save=document.getElementById('save-readings');
const cells=[...form.querySelectorAll('[data-point]')];
let face=form.elements.face.value;
const data=new Map();
function update(){
 if(face!==form.elements.face.value){
  data.set(face,cells.map(c=>c.value));face=form.elements.face.value;
  cells.forEach((c,i)=>c.value=data.get(face)?.[i]||'');
 }
 const lo=form.elements.low.valueAsNumber,hi=form.elements.high.valueAsNumber;
 const ready=Number.isFinite(lo)&&Number.isFinite(hi)&&lo>=0&&hi>=lo;
 const rows=[],bad=[];
 let count=0;
 for(const input of cells){
  const x=input.valueAsNumber;
  const valid=input.validity.valid&&Number.isFinite(x);
  const outside=valid&&ready&&(x<lo||x>hi);
  input.style.background=outside?'#ffdfd4':'';
  if(valid)count++;
  if(outside)bad.push(input.dataset.point+' ('+x+' mm)');
  rows.push([form.elements.face.value,input.dataset.point,x,lo,hi,outside?'Review':'Within range']);
 }
 save.disabled=!ready||count!==12;
 result.textContent=!ready?'Enter both agreed limits. The upper limit must be at least the lower limit.':
 count+'/12 readings. '+(bad.length?'Hold for review: '+bad.join(', ')+'.':count===12?'All gaps on this face are in range. Check the reverse and other requirements separately.':'Complete the remaining measurements before deciding.');
 return rows;
}
form.addEventListener('input',update);
form.addEventListener('submit',e=>e.preventDefault());
form.addEventListener('reset',()=>{data.clear();face='Front';setTimeout(update,0)});
save.addEventListener('click',()=>{
 const rows=update();if(save.disabled)return;
 const csv=['Face,Point,Gap mm,Lower mm,Upper mm,Result',...rows.map(row=>row.join(','))].join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
 a.download='scarf-border-'+form.elements.face.value+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)
});
update();
})();
