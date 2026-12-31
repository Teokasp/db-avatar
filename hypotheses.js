(()=>{
'use strict'
const mentor=document.currentScript.dataset.role==='mentor',view=document.querySelector('#view-hyp')
if(!view)return
let host=view.querySelector('#team-hyp')
if(mentor){
 const questions=view.querySelector('#mentor-hyp-asks')
 if(!questions)return
 host=document.createElement('div');host.id='team-hyp'
 view.replaceChildren(host,questions)
}
if(!host)return

host.classList.toggle('mentor',mentor)
const root=host.attachShadow({mode:'open'}),$=q=>root.querySelector(q),uid=()=>crypto.randomUUID()
root.innerHTML="<style>\n*{box-sizing:border-box}:host{margin:0;background:#f3f3f8;color:#202034;--accent:#5031a1;--tint:#eee9ff;--mint:#b6f2de;--ink:#1d1b36;font:16px/1.45 -apple-system,BlinkMacSystemFont,\"Helvetica Neue\",Arial,sans-serif;overflow-wrap:anywhere}:host(.mentor){--accent:#b22516;--tint:#fbece7;--mint:#ffb5a0;--ink:#272729;background:#f3f3f2;color:#272729}\nbutton,input,textarea{font:inherit;color:inherit}button,a,summary,label.attach{cursor:pointer;touch-action:manipulation}button,a,.attach{transition:background .16s,color .16s}button{border:none;background:none}a{color:var(--accent);text-underline-offset:3px}button:hover,.attach:hover{background:#0001}button:focus-visible,summary:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid #639ced;outline-offset:3px}\nheader,.row,.tools,.switch,.spread,.links{display:flex;align-items:center;gap:12px}.spread,header{justify-content:space-between}.row,.tools,.spread,.links{flex-wrap:wrap}\nheader{background:white;border-bottom:1px solid #dcdce7;padding:15px max(5%,(100% - 1120px)/2);flex-wrap:wrap}.brand{font-size:21px;font-weight:780;letter-spacing:-.7px}.brand img{width:94px;max-height:36px;object-fit:contain}.brand span{border-left:1px solid #d5d5df;padding-left:16px}.switch{border-radius:24px;padding:4px;background:#eeeef3;gap:2px}.switch button,.btn,.attach{font-size:14px;font-weight:600;padding:10px 16px;border-radius:20px}.switch button[aria-pressed=true]{background:var(--ink);color:white}.btn,.attach{color:var(--accent);background:var(--tint)}.btn:hover,.attach:hover{filter:brightness(.95)}.primary{background:var(--accent);color:white}.danger{color:#ae2618;background:#ffefeb}.muted,small{font-size:14px;color:#66657a}.label{font-weight:690;font-size:12px;letter-spacing:1.55px;text-transform:uppercase}\nmain{width:min(1120px,90%);margin:32px auto 70px}.top{margin:22px 0}h1,h2,h3,p{margin:0}h1{font-size:clamp(34px,4vw,48px);letter-spacing:-.045em;line-height:1.1}h2{font-size:clamp(26px,3vw,39px);line-height:1.09;letter-spacing:-.035em;text-wrap:balance;max-width:720px}\narticle{overflow:hidden;background:white;border-radius:16px;box-shadow:0 2px 6px #19173909;margin:20px 0}summary{list-style:none}summary::-webkit-details-marker{display:none}.hero{position:relative;isolation:isolate;color:white;background:var(--ink);padding:30px 35px;display:grid;grid-template-columns:1fr 250px;align-items:center;gap:20px;overflow:hidden}.hero small{color:#d8d6e5}.hero .label{color:var(--mint)}.hero h2{margin:16px 0 23px}.hero .row{gap:20px}.hero .stats{gap:12px;font-size:14px}.meter{display:flex;gap:4px;width:112px}.meter i{height:6px;border-radius:2px;background:#ffffff42;flex:1}.meter i.on{background:var(--mint)}\n.art{position:absolute;z-index:-1;right:1%;width:30%;top:50%;transform:translateY(-50%);pointer-events:none}.arr{display:inline-grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#ffffff20;font-size:19px;transition:transform .2s}.hero>.arr{justify-self:end;background:var(--ink);border:1px solid #ffffff88}.task .arr{background:#f3f3f7}.sheet[open]>.hero>.arr,.task[open]>summary>.arr{transform:rotate(180deg)}\n.inner{padding:24px 35px 30px}.tools{gap:6px}.tools button,.plain{padding:7px 10px;font-size:14px;font-weight:560;border-radius:7px;color:var(--accent)}button.del{color:#aa281d}h3{font-size:21px;letter-spacing:-.5px}.list{margin:14px 0 22px}.line{display:grid;grid-template-columns:25px 1fr;gap:14px;border-top:1px solid #e6e5ed;align-items:start}.line:last-child{border-bottom:1px solid #e6e5ed}.check{margin:22px 0 0;width:22px;height:22px;accent-color:var(--accent);cursor:pointer}.check:disabled{opacity:1;cursor:default}.task{min-width:0}.task summary{min-height:66px;display:grid;grid-template-columns:32px minmax(0,1fr) auto 34px;gap:12px;align-items:center;padding:12px 0}.task summary:hover b{color:var(--accent)}.task summary b{font-size:17px;line-height:1.28;letter-spacing:-.3px}.num{font:14px ui-monospace,monospace;color:#757389}.verdict{font-size:13px;font-weight:550;padding:5px 10px;background:#f0f1f5;color:#505466;border-radius:5px}.task[open] .verdict{background:var(--tint);color:var(--accent)}.panel{padding:4px 0 24px 44px}.note{white-space:pre-wrap;max-width:78ch;margin:5px 0 12px}.links{margin:12px 0}.doc{background:#f6f6f9;padding:9px 14px;border-radius:7px;display:inline-flex;gap:8px;align-items:center;max-width:100%;font-size:14px}.doc button{border-radius:4px}.block{padding:22px 0 4px;margin-top:18px;border-top:1px solid #dddde7}.block .note{font-size:18px}.tag{color:var(--accent);background:var(--tint);padding:5px 10px;font-size:13px;font-weight:600;border-radius:5px}.preview{font-size:14px;color:#615f73}.preview button{text-decoration:underline;text-underline-offset:3px}.empty{padding:40px 0;text-align:center}.hint{margin-top:5px}.smallrow{display:flex;flex-wrap:wrap;gap:10px;align-items:center}\ndialog{border:none;border-radius:17px;width:min(560px,94vw);padding:26px;color:inherit;max-height:90dvh}dialog::backdrop{background:#13112788}dialog h2{font-size:27px}label.field{display:block;font-size:14px;font-weight:600;margin:18px 0}input:not([type=checkbox]),textarea{width:100%;font-size:16px;border:1px solid #b9b8cb;background:#fafafd;border-radius:8px;padding:12px;margin-top:5px;font-weight:400}textarea{resize:vertical;min-height:120px}.end{justify-content:flex-end;margin-top:22px}#msg{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);color:white;background:#232136;padding:12px 20px;max-width:90%;width:max-content;border-radius:12px}#msg:empty{display:none}.error{color:#a62315}.task[open] .panel,.sheet[open] .inner{animation:appear .2s ease-out}@keyframes appear{from{opacity:0;transform:translateY(-4px)}}\n@media(max-width:780px){.hero{grid-template-columns:1fr 28px;padding:23px;gap:8px}.art{opacity:.17;width:52%}.inner{padding:19px}.task summary{grid-template-columns:1fr 32px;gap:5px}.task .arr{grid-area:1/2/3/3}.num{display:none}.verdict{width:fit-content}.panel{padding:0 0 18px}.line{gap:10px}.task summary b{font-size:16px}.check{margin-top:16px}.hero .row{gap:8px}.hero .stats{gap:10px}.brand{font-size:17px}.brand img{width:74px}.switch{width:100%}.switch button{flex:1}.top .btn{padding:9px 13px}.top{gap:14px}main{margin-top:18px}.label{font-size:11px}.hero h2{margin:12px 0 20px}.inner>.spread{gap:5px}.tools button{padding:6px}.hero>.arr{width:30px;height:30px}.meter{width:82px}.preview{font-size:13px}dialog{padding:19px}.block .note{font-size:16px}}\n.outcomes{display:grid;grid-template-columns:1.45fr 1fr;gap:16px;margin-top:24px;align-items:start}\n.outcome{--tone:var(--accent);border-radius:14px;background:color-mix(in srgb,var(--tint) 78%,white);border:1px solid color-mix(in srgb,var(--tone) 14%,white);min-width:0}\n.common{--tone:#206555;background:#eff9f5}\n.mentor .common{--tone:#414f63;background:#eff3f7}\n.outcome summary{display:grid;align-items:center;grid-template-columns:25px 1fr 32px;gap:12px;padding:18px 22px;letter-spacing:-.4px;font-size:20px;line-height:1.25;color:var(--tone);border-radius:14px}\n.outcome summary:hover{background:#ffffff6b}\n.outcome svg{fill:none;stroke:currentColor;stroke-width:1.7;stroke-linejoin:round;width:24px}\n.outcome .arr{background:white;width:32px;height:32px;padding-bottom:6px}\n.outcome[open] .arr{transform:rotate(180deg)}\n.outcome .content{padding:0 22px 22px;animation:appear .24s ease-out}\n.outcome .note{font-size:17px;line-height:1.52;margin:0 0 18px}\n.outcome .btn,.jump,.qty{background:white;color:var(--tone)}\n.qty{padding:3px 8px;font-size:14px;vertical-align:middle;border-radius:8px}\n.common .links{margin:0}.common .doc{background:white}\n.related{margin-top:20px;border-top:1px solid #0002;padding-top:12px}\n.related small{color:var(--tone)}.related .smallrow{gap:6px;margin-top:8px}\n.jump{border-radius:6px;padding:6px 10px;font-size:14px;font-weight:600}\n.jump:hover,.outcome .btn:hover{color:white;background:var(--tone)}\n.excerpt{grid-column:1/-1;color:#484556;letter-spacing:0;font:15px/1.45 -apple-system,Arial,sans-serif;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.outcome[open] .excerpt{display:none}\n@media(max-width:980px){.outcomes{grid-template-columns:1fr}}\n@media(max-width:520px){.outcome summary{font-size:17px;gap:7px;padding:14px;grid-template-columns:21px 1fr 32px}.outcome svg{width:20px}.outcome .content{padding:0 14px 16px}.outcome .note{font-size:16px}}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n :host{display:block;min-width:0;background:transparent;text-align:left;letter-spacing:normal;text-transform:none;padding-bottom:24px}\n:host(.mentor){background:transparent}main{width:100%;margin:0 auto}.top{margin:8px 0 16px}.top h1{font-size:clamp(24px,3vw,34px)}[hidden]{display:none!important}.state{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.state button{color:var(--accent)}button{max-width:100%;overflow-wrap:anywhere}#msg{z-index:500}button:disabled{opacity:.6;cursor:default}</style><main><div class=\"state\"><span class=\"muted\" id=\"sync\" role=\"status\">Загружаем гипотезы…</span><button class=\"plain\" id=\"refresh\">Обновить</button></div><div class=\"spread top\"><h1>Гипотезы команды</h1><button id=\"create\" hidden class=\"btn primary\">＋ Добавить</button></div>\n<div id=\"items\"></div><p class=\"muted\" id=\"foot\"></p></main>\n<dialog id=\"dialog\"><form id=\"form\"><h2 id=\"ttl\"></h2><div id=\"fields\"></div><p class=\"error\" role=\"alert\"></p><div class=\"row end\"><button type=\"button\" class=\"plain\" id=\"cancel\">Отмена</button><button id=\"submit\" class=\"btn primary\">Сохранить</button></div></form></dialog><div id=\"msg\" role=\"status\"></div>\n"
let data=[],opened=new Set(['electro','g0']),timer,version=-1,busy=false,loading=false
const endpoint='/api/hypotheses'
function apply(row){
 if(row.revision>version){version=row.revision;data=row.list;render()}
 $('#sync').textContent=mentor?'Общий список · Только просмотр':'Сохранено в этом браузере'
}
async function sync(){
 if(loading||busy||$('#dialog').open||view.hidden)return
 loading=true
 try{
  const res=await demoRequest(endpoint,{cache:'no-store',signal:AbortSignal.timeout(16000)})
  if(!res.ok)throw Error()
  const row=await res.json()
  if(!busy&&!$('#dialog').open)apply(row)
 }catch{$('#sync').textContent='Не удалось обновить список. Повторите попытку.'}
 finally{loading=false}
}
async function persist(next){
 if(busy||mentor||version<0)throw Error('Дождитесь сохранения.')
 busy=true
 $('#sync').textContent='Сохраняем…'
 try{
  const response=await demoRequest(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({revision:version,list:next}),signal:AbortSignal.timeout(35000)})
  const row=await response.json()
  if(!response.ok)throw Error(row.error||'Не удалось сохранить')
  apply(row)
 }catch(e){$('#sync').textContent='Изменения не подтверждены. Обновите список.';throw e}
 finally{busy=false}
}
const esc=x=>String(x??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]))
const today=()=>new Date(Date.now()+10800000).toISOString().slice(0,10)
const date=d=>d.split('-').reverse().join('.')
const art=`<svg class="art" viewBox="0 0 310 230" aria-hidden="true" fill="none" stroke="var(--mint)" stroke-width="1.2" stroke-linejoin="round"><defs><pattern id="grid" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M0 0H18M0 0V18" opacity=".14"/></pattern></defs><rect width="310" height="230" fill="url(#grid)" stroke="none"/><g transform="translate(6 0)"><path d="M10 128L165 58 279 102 121 179Z" fill="var(--ink)"/><path d="M10 128v31l111 51 158-77v-31l-158 77z" fill="var(--mint)" fill-opacity=".08"/><path d="M121 179v31M10 138l111 51 158-77M10 150l111 51 158-77"/><path d="M30 128l135-60 92 35-136 65z" fill="var(--mint)" fill-opacity=".58"/>${[0,1,2,3,4].map(i=>`<g transform="translate(${148-i*27} ${46+i*12})" fill="var(--ink)"><path d="M0 20L19 11 99 42 79 52Z M0 20V37l79 33 20-11V42L79 52Z M79 52v18"/><path d="M42 32V-12l10-4 7 3v45l-10 5Z M42-12l7 3 10-4M49-9v46" fill="var(--ink)"/></g>`).join('')}<path d="M45 77l180-81 17 7v15L62 101 45 93z" fill="var(--ink)"/><path d="M45 77l17 8 180-82M62 85v16"/><path d="M24 113V56m242 32V32M122 219v-32" stroke-dasharray="3 4"/></g></svg>`
function flash(s){clearTimeout(timer);$('#msg').textContent=s;timer=setTimeout(()=>$('#msg').textContent='',3200)}
const count=h=>h.files.length+h.tasks.reduce((n,t)=>n+t.files.length,0)
const act=(cmd,label,cls='plain')=>`<button class="${cls}" data-cmd="${cmd}">${label}</button>`
const edit=(cmd,label,cls)=>mentor?'':act(cmd,label,cls)
const docs=x=>`<div class="links">${x.files.map((f,i)=>`<span class="doc" data-idx="${i}">${act('download',(f.link?'↗ ':'↓ ')+esc(f.name))}${mentor?'':`<button aria-label="Убрать материал" data-cmd="detach">×</button>`}</span>`).join('')}${edit('attach','＋ Материал','btn')}</div>`
function task(t,i){
 return `<div class="line" data-t="${t.id}"><input type="checkbox" class="check" aria-label="Выполнено · ${esc(t.title)}" ${t.done?'checked':''} ${mentor?'disabled':''}><details class="task" data-id="${t.id}" ${opened.has(t.id)?'open':''}><summary><span class="num">${String(i+1).padStart(2,'0')}</span><b>${esc(t.title)}${t.files.length?` <small> · ↓ ${t.files.length}</small>`:''}</b><span class="verdict">${esc(t.status||(t.done?'Выполнено':'В работе'))}</span><span class="arr">⌄</span></summary>
 <div class="panel"><div class="spread"><small>${esc(t.source||'Вывод по задаче')}</small><div class="tools">${edit('editTask','Изменить')}${edit('removeTask','Удалить','del')}</div></div><p class="note">${esc(t.note||'Вывод пока не добавлен.')}</p>${docs(t)}</div></details></div>`
}
const folded=new Set()
function sheet(h){
 const n=h.tasks.length,k=h.tasks.filter(t=>t.done).length
 return `<article data-h="${h.id}"><details class="sheet" data-id="${h.id}" ${opened.has(h.id)?'open':''}><summary class="hero">${art}<div><div class="row"><span class="label">${esc(h.source||'Гипотеза команды')}</span><small>Добавлено ${date(h.date)}</small></div><h2>${esc(h.title)}</h2><div class="row stats">${n?`<span class="meter">${h.tasks.slice(0,40).map((_,i)=>'<i class="'+(i<Math.round(k/n*Math.min(n,40))?'on':'')+'"></i>').join('')}</span>Выполнено ${k} из ${n}`:'Пока без задач'} <small>· &nbsp; Материалы ${count(h)}</small></div></div><span class="arr">⌄</span></summary>
 <div class="inner"><div class="spread"><h3>Чек-лист</h3><div class="tools">${edit('edit','Редактировать')}${edit('remove','Удалить','del')}</div></div><p class="muted hint">Галочка отмечает выполнение задачи. Результат проверки указан отдельно.</p>
 <div class="list">${h.tasks.map(task).join('')}</div>${edit('newTask','＋ Задача','btn')}
 <div class="outcomes">
 <details class="outcome conclusions" data-pane="note-${h.id}" ${folded.has('note-'+h.id)?'':'open'}>
 <summary><svg viewBox="0 0 24 24"><path d="M4 19h16M4 14V9a5 5 0 0 1 5-5v2a3 3 0 0 0-3 3h4v5zm10 0V9a5 5 0 0 1 5-5v2a3 3 0 0 0-3 3h4v5z"/></svg><strong>Выводы команды</strong><span class="arr">⌄</span><span class="excerpt">${esc(h.note||'Выводов пока нет.')}</span></summary>
 <div class="content"><p class="note">${esc(h.note||'Выводов пока нет.')}</p>${edit('note','Редактировать','btn')}</div></details>
 <details class="outcome common" data-pane="files-${h.id}" ${folded.has('files-'+h.id)?'':'open'}>
 <summary><svg viewBox="0 0 24 24"><path d="M2 19V5h7l3 3h10v11zM2 11h20"/></svg><strong>Общие материалы <span class="qty">${h.files.length}</span></strong><span class="arr">⌄</span></summary>
 <div class="content">${!h.files.length?'<p class="note">Общих файлов и ссылок пока нет.</p>':''}${docs(h)}
 ${count(h)>h.files.length?`<div class="related"><small>Вложения к задачам · ${count(h)-h.files.length}</small><div class="smallrow">${h.tasks.map((t,i)=>t.files.length?`<button class="jump" data-task="${t.id}" aria-label="Перейти к задаче ${i+1}">№ ${i+1} ↗</button>`:'').join('')}</div></div>`:''}</div></details></div></div></details></article>`
}
function render(){
 $('#create').hidden=mentor
 $('#items').innerHTML=data.map(sheet).join('')||'<p class="empty">Гипотез пока нет.</p>'
 $('#foot').textContent='Список ведут участники группы вручную.'

}
$('#items').addEventListener('toggle',e=>{const pane=e.target.dataset.pane;if(pane)e.target.open?folded.delete(pane):folded.add(pane);let id=e.target.dataset.id;if(id)e.target.open?opened.add(id):opened.delete(id)},true)
function modal(title,inputs,save,label='Сохранить',warning=''){
 $('#ttl').textContent=title;$('.error').textContent=''
 $('#submit').textContent=label;$('#submit').className=label==='Удалить'?'btn danger':'btn primary'
 $('#fields').innerHTML=(warning?'<p class="hint">'+esc(warning)+'</p>':'')+inputs.map(([name,caption,val='',type='text',required=false])=>`<label class="field">${caption}${type==='area'?`<textarea name="${name}" maxlength="5000">${esc(val)}</textarea>`:`<input type="${type}" name="${name}" ${required?'required':''} maxlength="${type==='url'?1500:190}" value="${esc(val)}">`}</label>`).join('')
 $('#form').onsubmit=async e=>{e.preventDefault();if(mentor)return;$('#submit').disabled=true
 try{const values=Object.fromEntries(new FormData(e.target));for(const k in values)if(typeof values[k]==='string')values[k]=values[k].trim()
 if('title' in values&&!values.title)throw Error('Введите название.')
 await save(values);$('#dialog').close();flash('Сохранено')}
 catch(err){$('.error').textContent=err.message}finally{$('#submit').disabled=false}}
 $('#dialog').showModal()
}
$('#cancel').onclick=()=>$('#dialog').close()
$('#create').onclick=()=>!busy&&modal('Новая гипотеза',[['title','Название','','text',true],['note','Выводы или план проверки','','area']],async v=>{const h={...v,id:uid(),date:today(),tasks:[],files:[]};opened.add(h.id);await persist([h,...data]);window.scrollTo(0,0)},'Добавить')
function find(el){
 let next=structuredClone(data),h=next.find(x=>x.id===el.closest('article').dataset.h),t=h.tasks.find(x=>x.id===el.closest('.line')?.dataset.t)
 return {next,h,t,x:t||h}
}
$('#items').onchange=async e=>{if(busy){render();return}if(mentor||!e.target.matches('.check'))return;let {next,t}=find(e.target);t.done=e.target.checked;try{await persist(next);root.querySelector('[data-t="'+t.id+'"] input').focus({preventScroll:true})}catch(err){render();flash(err.message)}}
async function download(f){
 if(f.link){if(/^https:\/\//i.test(f.link))window.open(f.link,'_blank','noopener,noreferrer');return}
 try{
  const res=await demoRequest(endpoint+'/'+(f.id||'pdf'+f.pdf),{cache:'no-store'})
  if(!res.ok)throw Error()
  const a=document.createElement('a');a.download=f.name;a.href=URL.createObjectURL(await res.blob())
  root.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 }catch{flash('Не удалось скачать материал. Обновите список и повторите попытку.')}
}
$('#items').onclick=e=>{
 const jump=e.target.closest('.jump')
 if(jump){
  const task=jump.closest('article').querySelector('[data-t="'+jump.dataset.task+'"] details')
  task.open=true;task.querySelector('summary').focus({preventScroll:true})
  task.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
  return
 }
 const b=e.target.closest('button[data-cmd]');if(!b||busy)return
 const {next,h,t,x}=find(b),i=Number(b.closest('.doc')?.dataset.idx),cmd=b.dataset.cmd
 if(cmd==='download')return download(x.files[i]);if(mentor)return
 const put=async v=>{Object.assign(x,v);await persist(next)}
 const title=['title','Название',x.title,'text',true],note=['note','Выводы',x.note,'area']
 switch(cmd){
 case 'edit':return modal('Редактировать гипотезу',[title,note],put)
 case 'note':return modal('Выводы команды',[note],put)
 case 'editTask':return modal('Редактировать задачу',[title,['status','Результат проверки',t.status],note],put)
 case 'newTask':return modal('Новая задача',[['title','Что проверить?','','text',true],['status','Результат проверки (если есть)'],['note','Выводы','','area']],async v=>{const task={...v,id:uid(),done:false,files:[]};h.tasks.push(task);opened.add(task.id);await persist(next);root.querySelector('[data-t="'+task.id+'"]').scrollIntoView({block:'nearest'})},'Добавить')
 case 'remove':case 'removeTask':case 'detach':return modal(cmd==='detach'?'Убрать материал?':t?'Удалить задачу?':'Удалить гипотезу?',[],async()=>{if(cmd==='detach')x.files.splice(i,1);else if(t)h.tasks.splice(h.tasks.indexOf(t),1);else next.splice(next.indexOf(h),1);await persist(next)},'Удалить',(cmd==='detach'?x.files[i].name:x.title)+' · Изменение увидят вся группа и наставник.')
 case 'attach':return modal('Добавить материал',[['file','Файл до 2 МБ','','file'],['url','Или ссылка HTTPS','','url'],['name','Подпись к ссылке']],async v=>{
 if(!!v.file.name===!!v.url)throw Error('Выберите файл или укажите одну ссылку.')
 if(v.url){const url=new URL(v.url);if(url.protocol!=='https:'||url.username||url.password)throw Error('Нужна ссылка HTTPS без пароля.');x.files.push({name:v.name||url.hostname,link:url.href})}
 else{if(!v.file.size||v.file.size>2097152)throw Error('Выберите непустой файл до 2 МБ.');const bytes=await new Promise((ok,no)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result.split(',')[1]);reader.onerror=()=>no(Error('Не удалось прочитать файл.'));reader.readAsDataURL(v.file)});x.files.push({name:v.file.name,bytes})}
 await persist(next)
 },'Добавить','Файл или ссылка будут доступны группе и наставнику.')
 }
}

$('#refresh').onclick=sync
$('#dialog').addEventListener('cancel',e=>{if(busy)e.preventDefault()})
$('#cancel').onclick=()=>{if(!busy)$('#dialog').close()}
$('#dialog').addEventListener('close',sync)
window.addEventListener('hashchange',()=>queueMicrotask(sync))
window.addEventListener('focus',sync)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()})
setInterval(()=>{if(!document.hidden)sync()},12000)
sync()
})()


// Separate inbox. Only snapshots explicitly submitted by members are returned here.
;(()=>{
 if(document.currentScript?.dataset.role!=='mentor')return
 const target=document.getElementById('view-hyp')
 if(!target)return
 const make=(tag,s='')=>{const e=document.createElement(tag);e.textContent=s;return e}
 const box=make('section');box.id='project-inbox';box.className='card';box.style.cssText='padding:18px;margin:12px 0 24px;overflow-wrap:anywhere'
 const label=make('h2','От команды'),info=make('p','Только выбранные фрагменты карты проекта.'),list=make('div'),refresh=make('button','Обновить')
 refresh.type='button';refresh.style.cssText='padding:8px 14px;cursor:pointer;float:right'
 box.append(refresh,label,info,list);target.prepend(box)
 const nav=document.querySelector('nav a[data-tab=hyp]')
 if(nav)nav.textContent='От команды и гипотезы'
 const endpoint='/api/project/packets',kinds=['Проблема','Гипотеза','Вопрос','Задача','Стикер']
 let busy=false,version='',saving=false
 async function sync(){
  if(document.hidden||busy||saving||location.hash!=='#hyp'||list.querySelector('details[open]'))return
  busy=true
  try{
   const r=await demoRequest(endpoint,{cache:'no-store'});if(!r.ok)throw Error()
   const {packets}=await r.json()
   info.textContent=packets.length?'Без ответа · '+packets.filter(p=>!p.answer).length:'Команда пока не прислала фрагменты карты.'
   if(JSON.stringify(packets)===version)return
   version=JSON.stringify(packets);list.replaceChildren()
   for(const p of packets){
    const row=make('details'),head=make('summary',p.why+' · '+new Date(p.created).toLocaleString('ru')+(p.answer?' · Отвечено':' · Ожидает ответа'))
    head.style.cssText='cursor:pointer;font-weight:650;padding:14px 0;border-top:1px solid #ccc';row.append(head,make('p',p.message))
    for(const [i,n] of p.items.entries()){
     const item=make('section');item.style.cssText='border-left:4px solid '+(n.priority?'#dc3546':'#8281ce')+';padding:8px 15px;margin:10px 0;white-space:pre-wrap'
     item.append(make('small',[i+1,kinds[n.k],n.status,n.priority?'Важно':''].filter(Boolean).join(' · ')),make('div',n.title));row.append(item)
    }
    for(const [a,b,c] of p.edges){let line=make('p','Связь '+a+' ━━━ '+b);line.style.color=['#bb482e','#7351bf','#2572aa','#176c50','#c43155','#626272'][c];row.append(line)}
    if(p.answer)row.append(make('b','Ваш ответ'),make('p',p.answer))
    else{
     const form=make('form'),area=make('textarea'),submit=make('button','Ответить команде'),note=make('p')
     area.required=true;area.rows=3;area.maxLength=4000;area.placeholder='Ответ по этому фрагменту';area.style.width='100%';submit.className='send';form.append(area,submit,note);row.append(form)
     form.onsubmit=async e=>{
      e.preventDefault();if(saving||!area.value.trim())return
      saving=true;submit.disabled=true
      try{
       const r=await demoRequest(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:p.id,answer:area.value})})
       if(!r.ok)throw Error()
       form.replaceChildren(make('b','Ответ сохранён'),make('p',area.value));head.textContent=p.why+' · Отвечено';version=''
      }catch{note.textContent='Не удалось сохранить ответ. Текст остался в форме.'}
      finally{saving=false;submit.disabled=false}
     }
    }
    list.append(row)
   }
  }catch{info.textContent='Не удалось обновить обращения. Повторите попытку.'}
  finally{busy=false}
 }
 refresh.onclick=sync;window.addEventListener('hashchange',sync);window.addEventListener('focus',sync);setInterval(sync,20000);sync()
})()
