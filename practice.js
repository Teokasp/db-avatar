const dbRead=(key,initial)=>JSON.parse(localStorage.getItem('db-demo:'+key)??'null')??initial;
const dbSave=(key,value)=>localStorage.setItem('db-demo:'+key,JSON.stringify(value));
const plain=value=>String(value??'').replace(/[<>"'&]/g,c=>'&#'+c.charCodeAt(0)+';');
function sprintTasks(){
 return dbRead('tasks',['Согласовать критерии пилота с командой','Проверить расчёт маржи','Собрать обратную связь наставника'].map((title,i)=>({id:String(i),title,s:0})));
}
function vManager(){
 return `<div class="view" id="v-manager"><div class="trialbar"><b>СРТ-менеджер</b><button onclick="openTrial()">Мои пробы ↗</button></div><iframe title="СРТ-менеджер" src="srt.html#me"></iframe></div>`;
}
let selectedTask='';
function openTrial(id=''){
 selectedTask=id;
 go('avatar');
 avTab('practice');
}
function practicePanel(){
 const tasks=sprintTasks(), records=dbRead('trials',[]);
 return `<div class="trial">
 <section class="card pad"><div class="trialbar"><b>Новая проба</b><button onclick="go('manager')">Задачи СРТ ↗</button></div>
 <p>Выбери один способ действия и попробуй его на встрече группы. Заметки хранятся только в этом браузере.</p>
 <form onsubmit="beginTrial(event)">
 <label>Задача спринта<select name="task">${tasks.map(t=>`<option value="${plain(t.id)}" ${selectedTask===t.id?'selected':''}>${plain(t.title)}${t.s===2?' ✓':''}</option>`).join('')}</select></label>
 <label>Аватар · кем я попробую быть<input name="avatar" required maxlength="90" value="Модератор встречи"></label>
 <label>Ситуация<textarea name="context" required>Команда спорит о том, как оценить успех пилота.</textarea></label>
 <label>Как я поступлю<textarea name="action" required>Попрошу каждого назвать один критерий и объяснить свой выбор.</textarea></label>
 <label>Как пойму, что получилось<input name="measure" required value="В протоколе есть общий критерий и ответственный"></label>
 <button>Начать пробу</button></form></section>
 <section><h2>Цифровой двойник · ${records.length}</h2><p>История действий и наблюдений</p>
 ${records.map(r=>`<article class="card pad"><small>${plain(r.date)} · ${r.result?'Разобрано':'В работе'}</small><h3>${plain(r.avatar)}</h3><b>${plain(r.title)}</b>
 <p>${plain(r.context)}</p><p>${plain(r.action)}</p><p>Критерий — ${plain(r.measure)}</p>
 ${r.result?`<strong>Результат</strong><p>${plain(r.result)}</p><strong>Следующий ход</strong><p>${plain(r.next)}</p><button onclick="retryTrial('${r.id}')">Повторить с изменениями</button>`:`<form onsubmit="finishTrial(event,'${r.id}')"><label>Что произошло<textarea name="result" required></textarea></label><label>Что попробую дальше<input name="next" required></label><button>Сохранить разбор</button></form>`}</article>`).join('')||'<article class="card pad">Здесь появится первая проба. После встречи сравни результат с критерием и запиши следующий ход.</article>'}</section></div>`;
}
function beginTrial(e){
 e.preventDefault();
 const record=Object.fromEntries(new FormData(e.target)), tasks=sprintTasks(), t=tasks.find(x=>x.id===record.task);
 if(!t||Object.values(record).some(v=>!v.trim()))return alert('Заполни все поля');
 dbSave('trials',[{...record,title:t.title,id:crypto.randomUUID(),date:new Date().toLocaleDateString('ru')},...dbRead('trials',[])]);
 if(!t.s)t.s=1;
 dbSave('tasks',tasks);
 avTab('practice');
 document.querySelector('.trial article').scrollIntoView({block:'nearest'});
}
function finishTrial(e,id){
 e.preventDefault();
 const records=dbRead('trials',[]), entry=records.find(r=>r.id===id);
 const fields=Object.fromEntries(new FormData(e.target));
 if(!fields.result.trim()||!fields.next.trim())return alert('Запиши результат и следующий шаг');
 Object.assign(entry,fields);
 dbSave('trials',records);
 avTab('practice');
}
function retryTrial(id){
 const r=dbRead('trials',[]).find(x=>x.id===id);
 const fields=document.querySelector('.trial form').elements;
 for(const k of ['task','avatar','context','measure'])fields[k].value=r[k];
 fields.action.value=r.next;
 fields.action.focus();
}
addEventListener('load',()=>{
 const task=new URLSearchParams(location.search).get('trial');
 if(task&&sprintTasks().some(t=>t.id===task))openTrial(task);
});
