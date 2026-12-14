const el=id=>document.getElementById(id)
if(el('duration')){
 const update=()=>{
 let n=Number(el('duration').value)
 el('hours').textContent=n
 el('verdict').innerHTML=[['Presage',41],['Prospex',70]].map(([s,h])=>'<p>'+s+' · '+(h===n?'At the limit':Math.abs(h-n)+' h '+(h>n?'left':'short'))+'</p><meter min="0" max="96" value="'+Math.max(h-n,0)+'"></meter>').join('')
 }
 el('duration').oninput=update
 el('reset').onclick=()=>{el('duration').value=62;update()}
 update()
}
if(el('filters')){
 const f=el('filters')
 function apply(){
 let count=0
 for(const row of document.querySelectorAll('[data-model]')){
 const d=row.dataset
 row.hidden=!(d.model.includes(f.elements.q.value.toLowerCase().replace(/[^a-z0-9]/g,''))&&d.model.includes(f.elements.brand.value)&&d.kind.includes(f.elements.kind.value)&&(d.height?Number(d.height)<=Number(f.elements.height.value):f.elements.height.value==="99"))
 if(!row.hidden)count++
 }
 el('count').textContent=count?count+' of 11 references':'No matches. Clear the filters to see all three.'
 }
 f.oninput=apply;f.onsubmit=e=>e.preventDefault();f.onreset=()=>setTimeout(apply,0);apply()
}