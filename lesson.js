'use strict'
const $=id=>document.getElementById(id)
const pieces=[
 ['A','Corner','2 × 2',4,4,'C','Included','Four corners match the current plan. Pass the bag to your partner with its matching note.'],
 ['B','Rail','2 × 5',4,3,'C','Included','One rail is missing. Recount the bag and check the cutting mat before replacing anything.'],
 ['C','Center','5 × 5',1,1,'B','Included','The bag says Rev B. Check the change notes against Rev C, even though the size and count match.'],
 ['D','Tab','1 × 2',2,2,'C','Unknown','The seam allowance is unconfirmed. Compare the cut dimensions and seam note with the original template.']
]
const ready=([,,,planned,found,rev,seam])=>planned===found&&rev==='C'&&seam==='Included'
const choices=new Map()
const cases=pieces.map(([id,name,size,need])=>id+' · '+name+'  /  '+need+' at '+size+' in')
$('pattern').innerHTML=cases.map(row=>'<strong>'+row+'</strong>').join('<br>')
const stitch=(i)=>'<svg aria-hidden="true" viewBox="0 0 60 60"><rect x="1" y="1" width="58" height="58" fill="#f2d59e" stroke="#203839"/><g transform="rotate('+(90*i)+' 30 30)"><path d="M1 1H59L30 30Z" fill="#1f5458"/><path d="M1 1L30 30L1 59Z" fill="#bb5736"/><path d="M30 30L59 59H1Z" fill="#fff9ed"/><path d="M30 30L59 1V59Z" fill="#e6ad5e"/><rect x="20" y="20" width="20" height="20" fill="#23454e"/></g></svg>'
$('bags').innerHTML=[2,0,3,1].map(i=>{
 const [id,name,size,,qty,rev,seam]=pieces[i]
 return '<article>'+stitch(i)+'<div><small>07 / REV '+rev+'</small><strong>'+id+' · '+name+'</strong><span>'+qty+' at '+size+' in</span><span>Seam allowance · '+seam.toLowerCase()+'</span></div></article>'
}).join('')
$('keytext').innerHTML=pieces.map(row=>'<p><b>'+row[0]+' · '+row[1]+' / '+(ready(row)?'Ready':'Hold')+'</b> &nbsp;'+row[7]+'</p>').join('')
function refresh(){
 for(const b of document.querySelectorAll('[data-piece]'))b.setAttribute('aria-pressed',String(choices.get(b.dataset.piece)===b.dataset.state))
 $('answers').hidden=true
 $('score').textContent=choices.size+' of 4 marked. Compare every field before checking.'
}
pieces.forEach(([id,name])=>{
 const row=document.createElement('div')
 row.className='record'
 row.innerHTML='<b>'+id+' · '+name+'</b><span class="print">Ready / Hold &nbsp; Reason ______________________________</span>'
 for(const state of ['Ready','Hold']){
  const b=document.createElement('button')
  b.textContent=state
  b.dataset.piece=id;b.dataset.state=state
  b.setAttribute('aria-label',id+' '+name+' '+state)
  b.onclick=()=>{choices.set(id,state);refresh()}
  row.append(b)
 }
 $('decisions').append(row)
})
$('check').onclick=()=>{
 if(choices.size!==4){$('score').textContent='Choose Ready or Hold for every bag first.';return}
 const correct=pieces.filter(p=>ready(p)===(choices.get(p[0])==='Ready')).length
 $('score').textContent=correct+' of 4 correct. See the reasons below.'
 $('answers').hidden=false
}
$('clear').onclick=()=>{choices.clear();refresh()}
$('paper').onclick=()=>{document.body.classList.remove('key');window.print()}
$('teacher').onclick=()=>{document.body.classList.add('key');window.print()}
window.addEventListener('afterprint',()=>document.body.classList.remove('key'))
refresh()
