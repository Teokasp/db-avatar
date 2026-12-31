// Local adapter for the member dashboard. No network or bot credentials.
const isoDay=n=>new Date(Date.now()+n*86400000).toISOString().slice(0,10);
function demoModel(){
 const stages=['Цель','Знание','Сводка','Итог','Приёмка'].map((name,i)=>({name,key:name.toLowerCase(),from:isoDay(i-1),to:isoDay(i-1),what:['Определить цель','Собрать аргументы','Сопоставить предложения','Оформить решение','Проверить эффект'][i]}));
 const team=['Анна','Марк','Елена'].map((name,i)=>({name,goal:sprintTasks()[i].title,status:'green',label:'В работе',roles:[['Модератор','Аналитик','Исследователь'][i]],steps:[]}));
 window.UNAME='demo';window.ST=dbRead('status',{});
 window.ME={name:'Анна',roles:[{role:'Модератор',now:true,what:'Согласовать критерии успеха пилота',as:'отвечает'}],stage:stages[1],goal:team[0].goal,label:'В работе',effectiveness:{messages:4,materials:1,materials_answered:1},next:[team[0].goal]};
 return {mode:'member',team,current:'знание',styles:[],archive:[],other_work:[],sprints_parallel:[],
 sprint:{title:'Пилот · страховые продукты',start:isoDay(-1),end:isoDay(3),deadline:{label:'Защита',date:isoDay(4)},stages,why:['Выбрать критерий успешного пилота'],big_task:['Обсуждение','Проверка','Решение'],events:[{date:isoDay(1),title:'Встреча проектной группы',time:'12:00',note:'Сверка критериев'}]},
 agg:{total:12,docs:3,silent:0,silent_pct:0,periods:[],daily:[[isoDay(0),12]],events:[],heat:[['Пн',1,1]]}};
}
async function demoRequest(url,opts={}){
 const post=opts.method==='POST', data=opts.body instanceof FormData?Object.fromEntries(opts.body):JSON.parse(opts.body||'{}');
 const ok=x=>Response.json(x);
 if(url==='/api/status'&&post){const status={...data,at:Date.now()};dbSave('status',{Анна:status});return ok({status})}
 if(url==='/api/project/mine')return ok({tasks:sprintTasks()});
 if(url==='/api/project/packets')return ok({packets:[]});
 if(url==='/api/cabinet'||url==='/api/prefs'){
  if(post)dbSave(url,data);
  return ok(dbRead(url,{}));
 }
 if(url==='/api/hypotheses'){
  const prev=dbRead('hyp',{revision:0,list:[{id:'g0',title:'Единый критерий поможет выбрать пилот',date:isoDay(0),note:'',files:[],tasks:[{id:'first',title:'Сравнить два предложения',done:false,files:[]}]}]});
  if(!post)return ok(prev);
  if(prev.revision!==data.revision)return Response.json({error:'Обновите вкладку'},{status:409});
  const next={revision:prev.revision+1,list:data.list};
  dbSave('hyp',next);return ok(next);
 }
 const events=dbRead('events',[]);
 if(url==='/mentor-workspace')return ok({events});
 if(url==='/mentor-workspace/event'&&post){
  if(data.files)return Response.json({error:'В демо доступны только текстовые события'},{status:400});
  const event={...data,id:data.id||crypto.randomUUID()};
  dbSave('events',[...events.filter(e=>e.id!==event.id),event]);return ok({ok:true,event});
 }
 if(url.startsWith('/mentor-workspace/event/')&&opts.method==='DELETE'){
  dbSave('events',events.filter(e=>e.id!==url.split('/').pop()));return ok({ok:true});
 }
 if(url==='/mentor/comments')return ok({comments:[]});
 return Response.json({error:'Нет подключения в демо'},{status:404});
}
function startTasks(){
 const list=document.querySelector('#taskList'),form=document.querySelector('#newTask');
 function draw(){
  const tasks=sprintTasks();
  list.replaceChildren();
  for(const t of tasks){
   const row=document.createElement('article');
   row.className='card';row.style='margin:12px 0;display:flex;flex-wrap:wrap;gap:14px;align-items:center;padding:18px';
   row.innerHTML='<b style="flex:1;min-width:145px;overflow-wrap:anywhere">'+plain(t.title)+'</b><select aria-label="Статус"><option>К выполнению</option><option>В работе</option><option>Готово</option></select><button>Открыть в Аватаре ↗</button>';
   const select=row.querySelector('select');select.selectedIndex=t.s;
   select.onchange=()=>{t.s=select.selectedIndex;dbSave('tasks',tasks)};
   row.querySelector('button').onclick=()=>{if(parent!==window)parent.openTrial(t.id);else location.href='index.html?trial='+encodeURIComponent(t.id)};
   list.append(row);
  }
 }
 form.onsubmit=e=>{e.preventDefault();const title=form.elements.title.value.trim();if(!title)return;dbSave('tasks',[...sprintTasks(),{id:crypto.randomUUID(),title,s:0}]);form.reset();draw()};
 addEventListener('storage',draw);addEventListener('hashchange',draw);draw();
}
