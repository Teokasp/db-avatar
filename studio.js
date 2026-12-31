// SRT member interface. Native team data and transport stay in the host modules.
(()=>{
'use strict';
const D=window.UNI?.D,me=window.ME;
if(D?.mode!=='member'||!window.UNAME||document.body.classList.contains('db'))return;
const $=s=>document.querySelector(s),root=document.documentElement;
const make=(tag,cls='',text='')=>{let e=document.createElement(tag);e.className=cls;e.textContent=text;return e};
const btn=(label,action,cls='db-btn')=>{let b=make('button',cls,label);b.type='button';b.onclick=action;return b};
const link=(text,href)=>{let a=make('a','db-link',text);a.href=href;return a};
const styles=make('style','',String.raw`html[data-theme] body.db{--db:#191931;--mint:#b2f3d9;--lav:#dcd6ff;--paper:#f6f5f2;--ink:#191931;--muted:#59596d;--line:#dedde6;--panel:#fff;--dbaccent:#5031c2;--dbwash:linear-gradient(125deg,#dcd6ff,#b2f3d9);--dbhero:linear-gradient(118deg,#2c2257,#724bee);background:var(--paper)!important;color:var(--ink);font:16px/1.48 -apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif;margin:0;padding:0 0 70px}
html[data-theme=dark] body.db{--ink:#f4f3ff;--paper:#121225;--muted:#c0bed2;--panel:#25243a;--line:#43425a;--dbaccent:#c6bbff;color-scheme:dark}
html[data-theme=alu] body.db{--paper:#f2f3f6}
html[data-style]:not([data-style=unicorn]) body.db{--dbhero:linear-gradient(118deg,#212240,color-mix(in srgb,var(--acc) 64%,#231d48));--dbwash:linear-gradient(115deg,color-mix(in srgb,var(--acc) 28%,white),color-mix(in srgb,var(--acc3) 38%,white))}
body.db:before,body.db:after,.db .top:before,.db .top:after,.db nav.tabs .tab-ind,.db .tabs a:before,.db .tabs a:after,.db .brand .bl h1,.db .brand .bl:after{display:none!important}
.db :focus-visible{outline:3px solid #d15c16!important;outline-offset:3px}
html body.db .wrap{max-width:1530px;width:auto;margin:0 auto;padding:0 32px 0 266px;min-width:0}
html body.db .top{display:flex;align-items:center;gap:14px;position:static;padding:16px 0 22px;flex-wrap:wrap;background:none;transform:none;filter:none;backdrop-filter:none;border:0;box-shadow:none}
.db .view{min-width:0;overflow-wrap:anywhere}
.db .db-heading,.db .todaybar,.db .brand,.db .hdr-tools{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:0!important;padding:0!important}
.db .db-heading{margin-right:auto!important;font-size:21px}
.db .brand{order:4;flex:none!important}.db .brand .bl{display:none}
.db #upd{display:none}.db .upd{max-width:165px}.db .gear{position:static!important}
html body.db #todayBar .tchip{box-shadow:none;background:var(--panel);color:var(--ink);border:0;font-size:14px;min-height:42px}
.db #stBtn{max-width:235px;overflow-wrap:anywhere}
.db .stpop{z-index:90}
html body.db nav.tabs{display:flex;flex-direction:column;align-items:stretch;position:fixed;inset:0 auto 0 0;width:234px;height:100dvh;border:0;border-radius:0;transform:none;overflow:auto;background:var(--db);box-shadow:none;padding:30px 14px;gap:6px;z-index:50;margin:0}
.db nav.tabs:before{content:'🦄  Единороги';display:block;position:static;font-weight:750;font-size:22px;color:white;padding:2px 12px 42px}
html body.db nav.tabs a{display:block;color:#eeecfa;background:none;box-shadow:none;transform:none;border:0;padding:13px 15px;border-radius:14px;font-size:16px;text-align:left;white-space:normal;flex:none;min-height:44px}
.db nav.tabs a:is([data-tab=svodka],[data-tab=rules]){margin-top:24px}
html body.db nav.tabs a[aria-current=page]{color:var(--db);background:var(--mint)}
html body.db nav.tabs a:hover:not([aria-current]){background:#ffffff18}
.db .prod span{display:none}
.db-menu{display:none}
.db .db-btn,.db .db-lite,.db .db-text,.db .db-menu,.db .db-link{cursor:pointer;border:none;box-shadow:none;border-radius:25px;padding:12px 20px;font:600 15px/1.3 inherit;font-size:15px;font-weight:600;transition:transform .2s,filter .2s;background:var(--mint);color:var(--db);text-decoration:none}
.db .db-lite,.db .db-menu{background:var(--panel);color:var(--ink);border:1px solid var(--line)}
.db .db-text,.db .db-link{background:none;color:inherit;padding:9px 0;text-align:left}
.db :is(.db-btn,.db-lite,.db-link,.db-text):hover{transform:translateY(-2px);filter:brightness(.93)}
html[data-sprint-closed] body.db #view-me>.db-home{display:block!important}
html body.db #view-me>.rest-sprint{display:none!important}
.db .db-intro,.db .db-tile,.db .db-report>div,.db .db-breakdown{padding:28px;border-radius:25px;background:var(--panel);min-width:0;overflow-wrap:anywhere}
.db .db-intro{display:flex;align-items:center;justify-content:space-between;background:var(--dbhero);color:white;min-height:240px;padding:24px 4% 0 32px}
.db .db-intro>div{padding-bottom:22px;min-width:0}
.db .db-intro small{color:var(--mint);font-weight:700;letter-spacing:.06em}
html body.db .db-intro h2{color:white;font-size:clamp(28px,3.3vw,54px);margin:14px 0;letter-spacing:-.04em;line-height:1.04}
.db .db-intro p{color:white;max-width:64ch;margin:0 0 17px}
.db .db-intro img{width:min(28%,232px);align-self:flex-end}
.db .db-board{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(255px,100%),1fr));gap:18px;margin:18px 0 25px}
.db .db-tile{display:flex;flex-direction:column;gap:13px}
html body.db .db-tile h3{margin:0;color:inherit;font-size:20px}
.db .db-tile p{margin:0}
.db .db-tile strong{font-size:25px;line-height:1.15}
.db .db-tile :is(a,button.db-text){margin-top:auto}
.db .db-module{background:var(--dbwash);color:var(--db)}
.db .db-module progress{width:100%;accent-color:#5736d1;height:14px}
.db .db-score{background:linear-gradient(135deg,#ffdfb6,#ff9e90);color:var(--db)}
.db .db-score strong{font-size:38px;letter-spacing:-.04em}
.db .db-week{display:grid;grid-template-columns:repeat(7,1fr);gap:2px}
.db .db-week button{min-width:0;background:none;color:inherit;border:0;white-space:pre-line;font-size:14px;line-height:1.95;padding:4px 0;cursor:pointer;border-radius:15px}
.db .db-week .db-today,.db .db-week button:hover{background:#302364;color:white}
.db .db-week .db-has{box-shadow:inset 0 -4px #a884ff}
.db .db-growth{grid-column:1/-1;display:grid;grid-template-columns:28% 1fr}
.db .db-growth details,.db .db-growth p{grid-column:2;padding:10px 0;border-bottom:1px solid var(--line)}
.db .db-growth summary{cursor:pointer;font-weight:600}
.db .db-dialog{position:fixed;inset:0 0 0 auto;margin:0;padding:30px;width:min(580px,100vw);height:100dvh;max-height:100dvh;max-width:100%;background:var(--panel);color:var(--ink);border:none;overflow:auto}
.db .db-dialog::backdrop{background:#19193180}
.db .db-dialog label{display:block;font-weight:600;margin:18px 0}
.db .db-dialog :is(input:not([type=checkbox]),textarea){display:block;width:100%;padding:14px;margin-top:8px;color:inherit;border-radius:12px;background:var(--paper);font:inherit;border:1px solid var(--line)}
.db .db-dialog textarea{min-height:100px}
.db .db-dialog .db-row{display:flex;align-items:center;gap:6px;border-bottom:1px solid var(--line)}
.db .db-row label{flex:1}.db .db-row input{margin-right:12px;accent-color:#633cc7}
.db .db-dialog button:disabled{opacity:.42}.db .db-dialog .db-btn{margin-right:20px}
.db .db-error{color:#bd4a46}
.db .db-period{padding:16px 22px;border-radius:16px;background:var(--dbwash);color:var(--db);font-weight:550}
html[data-sprint-closed] body.db #view-now:not([hidden]){display:grid;grid-template-columns:minmax(0,2fr) minmax(295px,1fr);gap:18px;align-items:start}
html body.db #view-now .rest-sprint{display:block;grid-column:1/-1;min-height:0;padding:22px 30px;border-radius:24px;background:var(--dbwash);border:none;color:var(--db);margin:0;box-shadow:none}
.db .rest-sprint-art,.db .rest-sprint-kicker{display:none!important}
.db .rest-sprint>div{max-width:none;display:grid;grid-template-columns:1fr auto;align-items:center;gap:10px}
html body.db .rest-sprint h2{font-size:clamp(26px,3vw,40px);margin:0;color:var(--db)}
.db .rest-sprint :is(.rest-sprint-copy,.rest-nav){grid-column:1;margin:0!important;color:var(--db)}
html body.db .rest-sprint .rest-grade{grid-column:2;grid-row:1/4;background:none;margin:0;padding:0;border:0;color:var(--db)}
html body.db .rest-grade :is(strong,span,a){color:inherit}
html body.db .rest-nav a{background:none;border:none;padding:0 14px 0 0;color:var(--db)}
.db #now-efficiency{grid-column:1;grid-row:2;margin:0;min-width:0}
html body.db .mentor-member-panel{background:var(--dbhero);border:0;border-radius:24px;margin:0;padding:22px;color:white;grid-row:2;grid-column:2;min-width:0}
.db .mentor-member-panel:not(:has(details[open])):before{content:'';height:228px;background:url('avatar.svg') center/contain no-repeat}
html body.db .mentor-member-panel>h3{font-size:25px;color:white;margin:0}
html body.db .mentor-member-panel>p,html body.db .mentor-member-panel>div>p{color:#fff}
.db .mentor-member-panel>details>summary{cursor:pointer;padding:12px;border-radius:24px;text-align:center;background:var(--mint);color:var(--db);font-weight:700}
.db .mentor-member-panel :is(form,article){background:var(--panel);color:var(--ink);padding:14px;border-radius:15px;min-width:0}
.db .mentor-member-panel fieldset{min-width:0}
.db .mentor-member-panel>details[open] summary{margin-bottom:10px}
.db .db-report{display:grid;grid-template-columns:1.8fr 1fr;gap:18px;margin-top:20px}
.db .db-report>div:first-child{background:var(--dbhero);color:white}
.db .db-report>div:nth-child(2){background:linear-gradient(125deg,#ffdfb5,#ffa295);color:var(--db)}
.db .db-report strong{display:block;font-size:42px;letter-spacing:-.035em}
.db .db-report .db-bars{display:flex;gap:9px;overflow:auto;align-items:end;margin-top:15px}
.db-bars div{flex:1;min-width:32px;text-align:center;font-size:14px}
.db-bars i{display:block;background:var(--mint);width:min(88%,47px);border-radius:9px;margin:4px auto;transform-origin:bottom}
.db .db-ring{display:grid;place-items:center;margin:20px auto;width:170px;height:170px;border-radius:50%}
.db .db-ring strong{display:grid;place-items:center;background:#ffbc9e;border-radius:50%;width:140px;height:140px}
.db .db-breakdown{grid-column:1/-1}
.db .db-changes{display:grid;gap:6px}
.db .db-delta{display:grid;grid-template-columns:42% 1fr 54px;text-align:left;align-items:center;gap:12px;background:none;border:0;color:inherit;cursor:pointer;padding:10px 8px;min-height:44px;font:inherit;font-size:15px;border-radius:10px}
.db .db-delta:is(:hover,[aria-pressed=true]){background:var(--paper)}
.db-delta i{position:relative;background:var(--line);height:3px}
.db-delta i>*{position:absolute;top:50%;transform:translate(-50%,-50%);border-radius:50%}
.db-delta em{width:17px;height:17px;background:var(--panel);border:2px solid #9391ac}
.db-delta u{width:10px;height:10px;background:var(--dbaccent)}
.db-delta b{text-align:right}
.db .db-switch{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}
.db-switch button{cursor:pointer;background:var(--paper);color:var(--ink);border:none;border-radius:14px;padding:9px 14px;font-size:14px}
.db-switch button[aria-pressed=true]{background:var(--mint);color:var(--db)}
html body.db .sprint-profile{border:none;background:var(--panel);padding:20px;border-radius:24px;margin-top:0}
.db [hidden]{display:none!important}
@media(min-width:1001px){.db .db-open{display:flex}}
@media(max-width:1000px){
html body.db .wrap{padding:0 18px}
html body.db nav.tabs:not(.db-open){display:none}
html body.db nav.tabs.db-open{inset:68px auto auto 12px;height:auto;max-height:calc(100dvh - 84px);border-radius:20px;box-shadow:0 5px 45px #19193166;padding:13px}
.db nav.tabs:before{display:none}
.db nav.tabs a:is([data-tab=svodka],[data-tab=rules]){margin:0}
.db .db-menu{display:block}
}
@media(max-width:820px){
html[data-sprint-closed] body.db #view-now:not([hidden]),.db .db-report{display:block}
.db .db-report>div,.db #now-efficiency{margin-bottom:14px}
.db .rest-sprint>div,.db .db-growth{display:block}
.db .db-intro{display:block;position:relative;padding:22px 20px}
.db .db-intro>div{padding-bottom:0}
.db .db-intro img{position:absolute;bottom:0;right:4px;width:98px}
.db .db-intro .db-btn{font-size:14px;padding:12px}
.db .db-intro p{padding-right:65px;font-size:15px}
.db .db-heading{flex-wrap:wrap}
.db .db-heading strong{font-size:17px}
html body.db .top{gap:9px;padding:10px 0 15px}
.db .todaybar{width:100%;gap:6px}
.db #todayBar .tchip{padding:8px;font-size:13px!important}
.db .stpop{position:fixed!important;top:120px;left:5vw;right:5vw;width:90vw!important}
.db .db-tile{padding:22px}
.db #now-efficiency .sprint-profile{padding:14px}
.db .db-delta{font-size:13px;gap:7px;grid-template-columns:42% 1fr 42px}
.db .db-menu,.db .db-lite{font-size:13px;padding:10px}
.db .db-dialog{padding:18px}
}
@media(prefers-reduced-motion:no-preference){
@keyframes dbIn{from{opacity:0;transform:translateY(8px)}}
@keyframes dbUp{from{transform:scaleY(0)}}
.db .db-intro,.db .db-tile,.db .db-report,.db .db-dialog,.db .db-delta,.db .mentor-member-panel form{animation:dbIn .3s ease-out}
.db-bars i{animation:dbUp .65s ease-out}
}
html body.db .brand .hdr-tools{position:static;flex-wrap:nowrap}
html body.db .brand{max-width:100%;margin-left:auto!important}
html body.db .top .upd{display:flex;align-items:center;gap:6px;max-width:none;flex-wrap:wrap}
html body.db .top #upd{display:inline}
html body.db #view-me>.db-home{order:-1;opacity:1;translate:none}
html body.db nav.tabs a[aria-current=page]{background:#b2f3d9!important;color:#191931!important}
html body.db nav.tabs a:not([aria-current=page]){color:#eeecfa!important}
html body.db nav.tabs a[hidden]{display:none!important}
html body.db .db-board{grid-template-columns:repeat(auto-fit,minmax(min(26%,300px),1fr))}
html body.db .db-tile{padding:clamp(15px,1.65vw,28px)}
.db .db-week{min-width:0}
.db .mentor-member-panel{margin-bottom:26px!important}
@media(max-width:1110px){
html body.db .db-board{grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr))}
}
@media(max-width:700px){
html body.db .top{gap:9px;padding:12px 0 15px}
html body.db .brand{flex:1 0 100%!important}
html body.db .brand .hdr-tools{width:100%;justify-content:space-between}
html body.db .top .upd{justify-content:space-between;flex:1;line-height:1.2}
html body.db .top #upd{max-width:50%}
html body.db #todayBar .tchip{padding:6px 9px;font-size:12px;min-height:34px}
html body.db .todaybar{gap:5px}
html body.db .db-heading{gap:6px}
html body.db .db-heading button,html body.db .db-menu{padding:10px;font-size:13px}
html body.db #view-now .rest-sprint{margin-bottom:14px;padding:20px}
.db .db-intro .db-btn{max-width:calc(100% - 72px)}
html body.db .db-board{grid-template-columns:1fr}
html body.db .db-tile{padding:22px}
}
@media(min-width:1111px){html body.db .db-board{grid-template-columns:repeat(var(--cols,3),minmax(0,1fr))}}
.db #view-me:has(.db-home) #meGrow,.db #view-me:has(.db-home) h2:has(+#meGrow){display:none}
.db #view-sprint-a{max-width:100%;overflow-x:auto}
.db .db-delta[aria-pressed=true]{background:color-mix(in srgb,var(--dbaccent) 8%,transparent)}
.db #view-now .st.now{background:var(--lav);color:#191931;border-color:transparent}
.db #view-now .st.now .n:after{background:#29254a;color:white}
html:not([data-sprint-closed]) body.db .mentor-member-panel{margin-top:22px;display:grid;grid-template-columns:min(25%,235px) 1fr;gap:12px}
html:not([data-sprint-closed]) body.db .mentor-member-panel:before{grid-row:1/5}
html:not([data-sprint-closed]) body.db .mentor-member-panel>:is(h3,p,details,div){grid-column:2}
html:not([data-sprint-closed]) body.db .mentor-member-panel:has(details[open]){display:flex;flex-direction:column}
@media(max-width:700px){html:not([data-sprint-closed]) body.db .mentor-member-panel{display:flex;flex-direction:column}
.db #view-sprint-a :is(.card,.scroll,table){max-width:100%}
.db .mentor-member-panel:not(:has(details[open])):before{height:150px}}
`);document.head.append(styles);
document.body.classList.add('db');
const nav=$('nav.tabs'),menu=btn('☰  Разделы',()=>{let on=nav.classList.toggle('db-open');menu.setAttribute('aria-expanded',on)},'db-menu');
menu.setAttribute('aria-expanded',false);nav.append($('.prod'));$('.top').prepend(menu);
function close(){nav.classList.remove('db-open');menu.setAttribute('aria-expanded',false)}
nav.addEventListener('click',close);document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
const heading=make('div','db-heading'),name=make('strong'),settings=btn('Настроить кабинет',()=>edit(false),'db-lite');
heading.append(name,settings);$('.top').prepend(heading);
const day=()=>new Date(Date.now()+10800000).toISOString().slice(0,10);
function page(){
 close();let key=$('.view:not([hidden])')?.id.slice(5);
 name.textContent=nav.querySelector('[aria-current=page]')?.textContent.trim()||'Единороги';
 settings.hidden=key!=='me';if(key==='now')window.scrollTo(0,0);
 if(key==='me')warm();
}
window.addEventListener('hashchange',page);
const role=(me?.roles||[]).find(x=>x.now)||me?.roles?.find(x=>x.as==='отвечает')||me?.roles?.[0];
const names={calendar:'Мой календарь',module:'Активность · задачи проекта',score:'Результат команды',growth:'Мои точки роста'};
let prefs={},loaded=false,loading,calendar,history=[],last;
const defaults={order:Object.keys(names),hide:[],role:'',notes:'',focus:''};
const home=make('div','db-home'),board=make('div','db-board');
if(me)$('#view-me').prepend(home);
let assigned=null,taskBusy=false
async function syncTasks(){
 if(!me||taskBusy||document.hidden||$('#view-me')?.hidden)return
 taskBusy=true
 try{
  const r=await demoRequest('/api/project/mine',{cache:'no-store'});if(!r.ok)throw Error()
  const {tasks}=await r.json()
  assigned=tasks.sort((a,b)=>Number(a.s===2)-Number(b.s===2)||Number(!!b.priority)-Number(!!a.priority)||(a.date||'9999').localeCompare(b.date||'9999'))
 }catch{assigned=false}
 finally{taskBusy=false;const tile=home.querySelector('.db-module');if(tile)fillActivity(tile)}
}
function fillActivity(tile){
 tile.replaceChildren(make('h3','','Активность · задачи проекта'))
 if(!assigned)tile.append(make('p','',assigned===null?'Загрузка…':'Не удалось обновить задачи'))
 else{
  const open=assigned.filter(n=>n.s!==2)
  tile.append(make('p','',assigned.length?'Открыто '+open.length+' · Выполнено '+(assigned.length-open.length):'Назначенных задач пока нет.'))
  for(const n of assigned.slice(0,4)){
   const a=link((n.s===2?'✓ ':n.priority?'❗ ':'')+n.title,'#tasks')
   a.style.cssText='display:block;font-size:15px;line-height:1.28;padding:4px 0;overflow-wrap:anywhere'
   a.append(make('div','',(['К выполнению','В работе','Готово'][n.s])+(n.date?' · '+n.date:'')))
   a.lastChild.style.cssText='font-size:12px;opacity:.76;margin-top:3px'
   tile.append(a)
  }
 }
 tile.append(link('Все мои задачи →','#tasks'))
}
window.addEventListener('hashchange',syncTasks);window.addEventListener('pageshow',syncTasks)
document.addEventListener('visibilitychange',syncTasks);setInterval(syncTasks,20000)
void syncTasks()

function warm(){
 const host=$('#srt-calendar-panel');
 if(host?.shadowRoot)document.dispatchEvent(new Event("srt:overview-request"));
 if(!host||host.shadowRoot||host.dataset.warming)return;
 host.dataset.warming='1';const script=make('script');script.src='calendar-panel.js';
 script.onerror=()=>{delete host.dataset.warming};document.head.append(script);
}
function getPrefs(){
 if(loading)return loading;
 loading=demoRequest('/api/cabinet',{cache:'no-store'}).then(async r=>{if(!r.ok)throw Error();prefs=await r.json();loaded=true;render()}).catch(()=>{}).finally(()=>{loading=null});
 return loading;
}
function render(){
 if(!me)return;
 const cfg={...defaults,...prefs};
 let intro=make('section','db-intro'),copy=make('div');
 copy.append(make('small','','МОЯ РОЛЬ   /   '+me.name),make('h2','',cfg.role||role?.role||'Участник команды'),make('p','',cfg.notes||role?.what||'Укажите свою зону ответственности.'),btn('Редактировать роль',()=>edit(true)));
 intro.append(copy);if(!cfg.hide.includes('mascot')){let pic=make('img');pic.alt='Единорог DB';pic.src='avatar.svg';intro.append(pic)}
 const tiles={};
 for(let k of Object.keys(names)){
  let tile=make('section','db-tile db-'+k);tile.append(make('h3','',names[k]));tiles[k]=tile;
 }
 const today=day(),d=new Date(today+'T12:00Z'),dates=make('div','db-week');
 d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);
 for(let j=0;j<7;j++){
  const key=d.toISOString().slice(0,10),b=btn(['Пн','Вт','Ср','Чт','Пт','Сб','Вс'][j]+'\n'+d.getUTCDate(),()=>{location.hash='calendar';calendar?.choose(key)},key===today?'db-today':'');
  if(calendar?.days?.includes(key))b.classList.add('db-has');
  dates.append(b);d.setUTCDate(d.getUTCDate()+1);
 }
 tiles.calendar.append(dates,make('p','',calendar?.today?.join(' · ')|| (calendar?'Сегодня нет событий':'Расписание на день')),link('Открыть календарь  →','#calendar'));
 fillActivity(tiles.module);
 const score=$('.rest-grade-line');
 tiles.score.append(make('strong','',score?.querySelector('strong')?.textContent||last?.label||'Итоги'),make('p','',score?.querySelector('.rest-grade-delta')?.textContent||last?.period||''),link('Сравнить спринты  →','#now'));
 const tips=[...(me.role_points||[]),...(me.growth||[])];
 if(cfg.focus)tips.unshift({what:'Мой фокус',tip:cfg.focus});
 for(const tip of tips){const x=make('details');x.append(make('summary','',tip.what||'Рекомендация'),make('p','',[tip.tip,tip.target].filter(Boolean).join(' · ')));tiles.growth.append(x)}
 if(!tips.length)tiles.growth.append(make('p','','Укажите свой фокус в настройках роли.'));
 board.style.setProperty('--cols',Math.max(1,cfg.order.filter(k=>k!=='growth'&&!cfg.hide.includes(k)).length));
 board.replaceChildren(...cfg.order.filter(k=>!cfg.hide.includes(k)).map(k=>tiles[k]));
 home.replaceChildren(intro,board);
}
async function edit(profile){
 if(!loaded)await getPrefs();
 const dialog=make('dialog','db-dialog'),form=make('form'),cfg=structuredClone({...defaults,...prefs});
 document.body.append(dialog);dialog.onclose=()=>dialog.remove();
 let resetLayout;const err=make('p','db-error');err.role='alert';
 form.append(btn('Закрыть ×',()=>dialog.close(),'db-text'),make('h2','',profile?'Моя роль':'Мой кабинет'));dialog.append(form);
 if(!loaded){form.append(make('p','','Не удалось загрузить настройки. Повторите позже.'));dialog.showModal();return}
 if(profile){
  form.append(make('p','','По плану команды — '+(role?.role||'роль не указана')+'. Личные изменения видны только вам. Они не меняют командный план и ответы бота.'));
  for(const [k,text,max] of [['role','Название роли',70],['notes','За что я отвечаю',240],['focus','Мой фокус на следующий цикл',220]]){
   const label=make('label','',text),field=make(k==='role'?'input':'textarea');
   field.maxLength=max;field.name=k;field.value=cfg[k];field.placeholder=k==='role'?role?.role||'Участник команды':'Необязательно';field.oninput=()=>cfg[k]=field.value;label.append(field);form.append(label)
  }
 }else{
  form.append(btn('Выбрать тему и личный стиль  ↗',()=>{dialog.close();$('#gearBtn').click()},'db-lite'),make('p','','Порядок и видимость блоков'));
  const list=make('div');
  function paint(){
   list.replaceChildren();
   [...cfg.order,'mascot'].forEach((k,i)=>{
    const row=make('div','db-row'),box=make('input'),label=make('label','',names[k]||'Талисман DB');box.type='checkbox';box.checked=!cfg.hide.includes(k);
    box.onchange=()=>cfg.hide=box.checked?cfg.hide.filter(x=>x!==k):[...cfg.hide,k];
    label.prepend(box);row.append(label);
    if(k!=='mascot')for(let n of [-1,1]){
     const move=btn(n<0?'↑':'↓',()=>{cfg.order.splice(i,1);cfg.order.splice(i+n,0,k);paint();list.children[i+n].querySelector('input').focus()},'db-lite');
     move.disabled=!cfg.order[i+n];move.setAttribute('aria-label',names[k]+(n<0?' выше':' ниже'));row.append(move)
    }
    list.append(row)
   })
  }
  resetLayout=()=>{cfg.order=[...defaults.order];cfg.hide=[];paint()};paint();form.append(list);
 }
 const save=make('button','db-btn','Сохранить');save.type='submit';
 form.append(err,save,btn('Сбросить',()=>{if(profile){form.querySelectorAll('input,textarea').forEach(x=>{x.value='';cfg[x.name]=''})}else resetLayout()},'db-text'));
 form.onsubmit=async ev=>{ev.preventDefault();save.disabled=true;
 try{const r=await demoRequest('/api/cabinet',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(cfg)});if(!r.ok)throw Error();prefs=await r.json();render();dialog.close()}
 catch{err.textContent='Не удалось сохранить. Повторите попытку.'}finally{save.disabled=false}};
 dialog.showModal();
}
document.addEventListener('srt:calendar-overview',ev=>{calendar=ev.detail;render()});
function historyReady(){
 const h=window.srtHistory;if(!h)return;
 history=h.history;
 const entry=h.latest;if(entry){let score=h.score(entry);last={period:h.dd(entry.start)+'–'+h.dd(entry.end),label:score.points.toLocaleString('ru')+' из '+score.rated}}
 render();
}
document.addEventListener('srt:history',historyReady);historyReady();
function period(){
 const end=D.sprint?.end;if(!end)return;
 const past=end<day()||!!root.dataset.sprintClosed, future=D.sprint.start>day();
 for(const k of ['sprint-a','rules']){
  const view=$('#view-'+k);if(!view||view.querySelector('.db-period'))continue;
  if(past||future)view.prepend(make('p','db-period',(future?'План на будущий период':'Завершённый период')+' · '+D.sprint.start+' — '+end+(k==='sprint-a'?' · Актуальность окон уточните у участников.':' · Даты относятся к этому примеру недели.')))
 }
}
// The static page can outlive a stage boundary.
function stage(){
 const s=D.sprint,t=day();
 if(!s||t>s.end||root.dataset.sprintClosed)return;
 const list=s.stages||[],i=list.findIndex(x=>x.from<=t&&t<=x.to),active=list[i];
 const label=t<s.start?'Начало спринта '+s.start:active?'Сейчас этап «'+active.name+'»':'Сегодня этап не назначен';
 const lead=$('#nowLead');
 if(lead)lead.textContent='Спринт «'+s.title+'». '+label+'. Цели выложили '+D.team.filter(x=>x.goal).length+' из '+D.team.length+'.';
 document.querySelectorAll('#stages .st').forEach((el,j)=>{
   el.classList.toggle('now',j===i);el.classList.toggle('done',list[j]?.to<t)
 });
 if(me&&$('#meStage'))$('#meStage').textContent=label+'. Твоя лампа: '+me.label+'.';
}
stage();setInterval(stage,60000);
document.addEventListener('visibilitychange',stage);
const status=state=>{
 if(!state?.start||!state.end||!D.sprint||$('.db-update'))return;
 if(state.start===D.sprint.start&&state.end===D.sprint.end)return;
 // Leave open editors and calendar drafts intact.
 const note=btn('Доступен новый план спринта · Обновить',()=>location.reload(),'db-btn db-update');
 $('.top').append(note);
};
document.addEventListener('srt:plan',e=>status(e.detail));
status(window.SRT_SPRINT_STATUS);
period();document.addEventListener('srt:closed',period);
getPrefs();page();render();
})();
(()=>{
if(window.UNI?.D?.mode!=='member')return;
const el=(tag,text='',cls='')=>{let b=document.createElement(tag);b.textContent=text;b.className=cls;return b};
const fmt=x=>x==null?'—':x.toLocaleString('ru');
window.dbComparison=({extra,legend,scroll,mobile,rows,short,current,previous,showPoint,active})=>{
 const modes=el('div','','db-switch'),list=el('div','','db-changes');
 extra.replaceChildren(modes,list);
 function paint(mode){
  extra.dataset.mode=mode;scroll.hidden=mobile.hidden=legend.hidden=mode!=='Кривая';
  list.replaceChildren();
  for(const b of modes.children)b.setAttribute('aria-pressed',String(b.textContent===mode));
  if(mode==='Кривая')return;
  const hint=el('small',mode==='Динамика'?'○ Прошлый   ● Последний   ·   Шкала 0–1   ·   Изменение':mode==='Профиль'?'Пунктир — прошлый, сплошная — последний. Шкала 0–1.':'Критерий    /    Прошлый    /    Последний    /    Разница');
  list.append(hint);
  if(mode==='Профиль'){
    const svg=(tag,attrs)=>{let item=document.createElementNS('http://www.w3.org/2000/svg',tag);for(let k in attrs)item.setAttribute(k,attrs[k]);return item};
    const plot=svg('svg',{viewBox:'0 0 360 245',role:'img','aria-label':'Сравнение профилей по номерам критериев'});
    plot.style.cssText='max-width:480px;width:100%;margin:auto;background:#21203d;border-radius:20px';
    const pt=(i,k)=>[180+90*k*Math.sin(i*2*Math.PI/rows.length),122-90*k*Math.cos(i*2*Math.PI/rows.length)];
    for(const [vals,color,dash] of [[rows.map(()=>1),'#817d97',0],[rows.map(()=>.5),'#605c7f',0],[previous,'#ffb893',5],[current,'#b2f3d9',0]]){
      if(!vals.length||vals.some(v=>v==null))continue;
      plot.append(svg('polygon',{points:vals.map((n,j)=>pt(j,n).join(',')).join(' '),fill:color+'24',stroke:color,'stroke-width':2,'stroke-dasharray':dash||'none'}));
    }
    rows.forEach((r,j)=>{let [x,y]=pt(j,1.2),n=svg('text',{x,y:y+5,fill:'white','text-anchor':'middle'});n.textContent=j+1;plot.append(n)});
    list.append(plot);
    if(current.includes(null)||previous.includes(null))hint.textContent+=' Неполные профили показаны только в таблице.';
  }
  rows.forEach((r,j)=>{
    const b=el('button','','db-delta'),a=current[j],z=previous[j];
    b.type='button';b.dataset.point=j;b.onclick=()=>{active=j;showPoint(j);for(let x of list.querySelectorAll('button'))x.setAttribute('aria-pressed',String(x===b))};b.setAttribute('aria-pressed',String(j===active));
    b.setAttribute('aria-label',r.name+' · '+fmt(z)+' → '+fmt(a));
    b.append(el('span',(mode==='Профиль'?(j+1)+'. ':'')+(short[j]?.join(' ')||r.name)));
    if(mode==='Динамика'){
      const lane=el('i');b.append(lane);
      if(z!=null&&a!=null)lane.style.background='linear-gradient(to right,var(--line) '+Math.min(z,a)*100+'%, '+(a<z?'#ed7055':'#299e84')+' 0 '+Math.max(z,a)*100+'%,var(--line) 0)';
      for(const [n,k] of [[z,'em'],[a,'u']])if(n!=null){const mark=el(k);mark.style.left=n*100+'%';lane.append(mark);
       if(k==='u'&&z!=null&&!matchMedia('(prefers-reduced-motion: reduce)').matches)mark.animate([{left:z*100+'%'},{left:n*100+'%'}],{duration:540,easing:'ease-out'});}
    }else{
      b.style.gridTemplateColumns='1fr 14% 14% 14%';
      for(const n of [z,a]){let cell=el('span',fmt(n));cell.style.cssText='text-align:center;border-radius:7px;padding:5px 0;color:#171830;background:'+(n==null?'#ededed':n===0?'#ffe5cf':n===1?'#aff2d5':'#ded6ff');b.append(cell)}
    }
    b.append(el('b',a==null||z==null?'—':(a>z?'+':'')+fmt(a-z)));list.append(b);
  });
 }
 for(let mode of ['Динамика','Профиль','Карта','Кривая']){const b=el('button',mode);b.type='button';b.onclick=()=>paint(mode);modes.append(b)}
 paint(extra.dataset.mode||'Динамика');
};
window.dbRedraw?.();
function report(){
 if(!window.dbReportData||!window.srtHistory)return;
 const {S,card,current,sprintPoints}=window.dbReportData,{dd,history,score}=window.srtHistory;
 const report=el('div','','db-report'),activity=el('div'),reply=el('div'),bars=el('div','','db-bars');
 activity.append(el('span','АКТИВНОСТЬ ПО ДНЯМ'),el('strong',String(S.messages??'—')),el('span','Сообщений · Материалов '+(S.materials??'—')),bars);
 const days=Object.entries(S.by_day||{}).sort(),max=Math.max(1,...days.map(x=>+x[1]));
 for(const [date,value] of days){const b=el('div',String(value)),bar=el('i');bar.style.height=+value/max*110+'px';if(+value===max)bar.style.background='#ffb893';b.append(bar,el('span',dd(date)||date));bars.append(b)}
 const rate=S.materials?Math.round(100*(S.materials_answered_24h||0)/S.materials):null,ring=el('div','','db-ring');ring.style.background='conic-gradient(#191931 '+(rate||0)+'%,#fff7 0)';ring.append(el('strong',rate==null?'—':rate+'%'));reply.append(el('span','ОТКЛИК ЗА 24 ЧАСА'),ring);report.append(activity,reply);
 const prev=history.filter(x=>current&&x.id!==current.id&&x.end<=current.start&&x.criteria?.length===current.criteria?.length).sort((a,b)=>b.end.localeCompare(a.end))[0],rating=score(current);
 if(rating.rated){
 const change=el('section','','db-breakdown');change.append(el('h3','Оценка за '+dd(current.start)+'–'+dd(current.end)),el('strong',fmt(rating.points)+' из '+rating.rated));
 if(prev){const diffs=[];current.criteria.forEach((r,i)=>{let delta=sprintPoints[r.level]-sprintPoints[prev.criteria[i]?.level];if(delta)diffs.push([r.name,delta])});
 change.append(el('p','Изменения к '+dd(prev.start)+'–'+dd(prev.end)));
 for(const [name,n] of diffs.sort((a,b)=>a[1]-b[1])){let item=el('div',name+'   '+(n>0?'+':'')+fmt(n)),bar=el('i');bar.style.cssText='display:block;height:8px;margin:6px 0 16px;border-radius:4px;width:'+Math.abs(n)*100+'%;background:'+(n<0?'#ed7055':'#29a286');item.append(bar);change.append(item)}}
 report.append(change);
 }
 card.before(report);
}
document.addEventListener('srt:report',report);report();
})();
