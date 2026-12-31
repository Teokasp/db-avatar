// Embedded calendar for the SRT member dashboard.
(()=>{
const host=document.getElementById('srt-calendar-panel');
if(!host||host.shadowRoot||!host.dataset.storage)return;
const root=host.attachShadow({mode:'open'}), mentor=host.dataset.role==='mentor';
const style=document.createElement('style'); style.textContent="\n:host{--c-old-ink:#221735;--muted:#665d72;--paper:#f7f5fa;--white:#fff;--c-old-line:#e6dfed;--violet:#6436c5;--deep:#211239;--soft:#efe7ff;--amber:#f8e6ab;--brown:#64420b}\n*{box-sizing:border-box}:host{margin:0;background:var(--paper);color:var(--c-old-ink);font:15px/1.5 system-ui,-apple-system,sans-serif}button,input,textarea,select{font:inherit}button{cursor:pointer;color:inherit}button:focus-visible,input:focus-visible,textarea:focus-visible,select:focus-visible{outline:3px solid #8657e6;outline-offset:3px}button:disabled{opacity:.42;cursor:default}\n.shell{max-width:1450px;margin:auto;padding:0 36px}.mast{background:var(--deep);color:#fff}.mast .shell{height:65px;display:flex;align-items:center;justify-content:space-between;gap:12px}.brand{display:flex;align-items:center;gap:11px;font-weight:760}.mark{width:30px;height:30px;display:grid;place-items:center;line-height:1;background:#ba9af9;color:#24163a;border-radius:8px;font-size:19px}.sep{color:#bdacd4;font-weight:400}.prototype{font-size:11px;font-weight:690;letter-spacing:.08em;text-transform:uppercase;color:#ecdefa;border:1px solid #6d578a;border-radius:40px;padding:5px 10px;white-space:nowrap}.calendar-shell{padding-top:36px;padding-bottom:34px}\n.eyebrow{font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-weight:780;color:var(--violet)}.hero{display:flex;align-items:end;justify-content:space-between;gap:20px;margin-bottom:26px}.hero h1{font-size:clamp(34px,5vw,58px);letter-spacing:-.065em;line-height:1;margin:7px 0 11px}.hero p,.module p,.aside p{margin:0;color:var(--muted)}.btn{min-height:42px;padding:9px 14px;border:1px solid var(--c-old-line);border-radius:9px;background:var(--white);font-weight:690;white-space:nowrap}.btn:hover:not(:disabled){background:var(--soft)}.primary{background:var(--violet);color:white;border-color:var(--violet)}.primary:hover:not(:disabled){background:#5126a9}.subtle{background:transparent}\n.months{display:flex;gap:5px;overflow-x:auto;padding:3px 4px 9px;margin:0 -4px 13px}.month-tab{flex:1 0 57px;text-align:center;border:1px solid transparent;background:transparent;border-radius:8px;padding:8px 3px;color:var(--muted);font-size:13px;font-weight:670;white-space:nowrap}.month-tab:hover{background:#ece6f6}.month-tab[aria-pressed=true]{color:white;background:var(--deep)}.month-tab small{display:block;color:inherit;opacity:.82}\n.module{border:1px solid #e4d7f9;border-radius:13px;background:#f0e9fb;padding:16px 18px;margin-bottom:18px;display:flex;gap:12px;align-items:start;justify-content:space-between}.module h2{margin:4px 0 3px;font-size:18px}.module p{white-space:pre-line}.module .btn{min-height:36px;font-size:13px}.module-record{padding:4px 0}.module-record+.module-record{border-top:1px solid #deceef;margin-top:8px;padding-top:10px}.module-record button{font-size:13px;margin-top:7px}\n.layout{display:grid;grid-template-columns:minmax(0,1fr) 294px;gap:18px;align-items:start}.calendar,.aside{border:1px solid var(--c-old-line);background:var(--white);border-radius:14px;min-width:0}.cal-head{display:flex;justify-content:space-between;gap:8px;align-items:center;padding:15px 17px}.cal-head h2{margin:0;font-size:25px;letter-spacing:-.044em}.nav{display:flex;gap:5px}.nav .btn{min-height:38px;min-width:36px;padding:6px 9px}.weekdays,.grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr))}.weekdays{background:#faf8fc;color:var(--muted);text-align:left;border-block:1px solid var(--c-old-line)}.weekdays span{padding:8px 10px;text-transform:uppercase;font-size:11px;font-weight:750;letter-spacing:.06em}.cell{position:relative;min-width:0;min-height:86px;padding:7px 6px;border-right:1px solid var(--c-old-line);border-bottom:1px solid var(--c-old-line);background:var(--white);display:flex;flex-direction:column;align-items:stretch;gap:4px}.cell:nth-child(7n){border-right:0}.cell:nth-last-child(-n+7){border-bottom:0}.cell.outside{background:#faf9fc}.cell.is-selected{box-shadow:inset 0 0 0 2px var(--violet);z-index:1}.grid{overflow:hidden;border-radius:0 0 14px 14px}.day{display:flex;align-items:center;justify-content:space-between;text-align:left;background:none;border:0;padding:4px 5px;min-height:32px;font-size:13px;font-weight:700;border-radius:5px}.day:hover{background:var(--soft)}.outside .day{color:#70667c}.day b{color:var(--violet);opacity:0}.cell:hover .day b,.day:focus-visible b{opacity:1}.is-today .day span{color:var(--violet);text-decoration:underline;text-underline-offset:3px}\n.event{display:block;text-align:left;width:100%;border:0;border-left:3px solid currentColor;border-radius:5px;background:var(--soft);color:#50258c;font-weight:680;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11px;padding:5px 5px}.deadline{background:#fbefd0;color:#6b4609}.meeting{background:#e5f2eb;color:#20583b}.material{background:#e9eaff;color:#343878}.event:hover{filter:brightness(.93)}.more{font-size:11px;color:var(--muted);padding:0 4px}\n.aside{padding:17px}.aside h2{margin:0 0 4px;font-size:19px;letter-spacing:-.025em}.aside hr{border:0;border-top:1px solid var(--c-old-line);margin:18px 0}.aside .btn{margin-top:11px;width:100%}.event-card{padding:10px 0;border-bottom:1px solid var(--c-old-line)}.event-card:last-child{border:0}.event-card button{display:block;padding:0;border:0;background:none;text-align:left;font-weight:740;line-height:1.35}.event-card button:hover{text-decoration:underline}.event-card p{font-size:13px;margin:4px 0;white-space:pre-line;overflow-wrap:anywhere}.label{display:inline-block;border-radius:5px;padding:2px 6px;font-size:11px;font-weight:740;margin-bottom:6px}.agenda-btn{display:block;border:0;border-bottom:1px solid var(--c-old-line);width:100%;background:white;text-align:left;padding:9px 0;font-weight:680}.agenda-btn small{display:block;color:var(--muted);font-weight:500}.agenda-btn:hover{color:var(--violet)}footer{margin-top:17px;color:var(--muted);font-size:12px}.notice{margin:0 0 12px;color:#7a2c2c}\ndialog{border:1px solid var(--c-old-line);border-radius:17px;padding:0;width:min(510px,calc(100% - 24px));color:var(--c-old-ink);box-shadow:0 20px 70px #24163a40}dialog::backdrop{background:#24163a85}.editor{padding:22px}.editor h2{margin:3px 0 13px}.editor label{display:block;font-size:13px;font-weight:700;margin-bottom:9px}.editor input,.editor select,.editor textarea{display:block;width:100%;margin-top:4px;padding:8px 9px;border:1px solid #cfc4db;border-radius:7px;background:white;color:var(--c-old-ink);min-height:39px}.editor textarea{resize:vertical;min-height:73px}.editor .pair{display:grid;grid-template-columns:1fr 1fr;gap:9px}.editor .actions{display:flex;justify-content:flex-end;gap:7px;flex-wrap:wrap;margin-top:12px}.editor .danger{color:#a12743;margin-right:auto}.editor .error{margin:5px 0;color:#a12743;font-size:13px}\n@media(max-width:950px){.shell{padding-inline:19px}.layout{grid-template-columns:minmax(0,1fr) 238px}.cal-head h2{font-size:22px}}@media(max-width:740px){.layout{grid-template-columns:minmax(0,1fr)}.aside{display:grid;grid-template-columns:1fr 1fr;gap:14px}.aside hr{display:none}}@media(max-width:460px){.shell{padding-inline:12px}.mast .shell{height:54px}.sep{display:none}.calendar-shell{padding-top:21px}.hero{align-items:start;flex-wrap:wrap;margin-bottom:16px;gap:10px}.hero h1{margin-bottom:6px}.hero p{font-size:13px}.hero .btn{min-height:36px;font-size:13px}.module{padding:12px}.module h2{font-size:16px}.module p{font-size:13px}.cal-head{padding:10px}.weekdays span{text-align:center;padding:6px 2px}.cell{padding:3px;min-height:53px;gap:2px}.day{padding:2px;justify-content:center;min-height:24px}.day b{display:none}.event{min-height:15px;padding:1px 3px;font-size:9px}.aside{display:block}.aside hr{display:block}.prototype{font-size:9px}.months{margin-bottom:8px}}\n\n/* Лента программы и акценты календаря */\n:host{--c-old-ink:#221a32;--muted:#625873;--paper:#f5f2fa;--violet:#5b31ad;--deep:#24123c;--soft:#efe6ff}\n:host{background:radial-gradient(ellipse at 82% 0%,#eae0ff 0%,transparent 34%),var(--paper)}.mast{background:linear-gradient(100deg,#221235,#331a52)}.hero{margin-bottom:20px}.hero h1{letter-spacing:-.061em}.cal-head,.aside{padding:18px}.calendar,.aside{box-shadow:0 10px 24px #24123c08;border-color:#e4daef}\n.roadmap{border:1px solid #e3d8f1;background:#fff;border-radius:16px;padding:15px 16px 9px;margin-bottom:12px;box-shadow:0 7px 22px #24123c07}.road-head{display:flex;justify-content:space-between;align-items:end;gap:12px;margin-bottom:10px}.road-head h2{margin:2px 0 0;font-size:23px;letter-spacing:-.038em}.road-help{font-size:12px;color:var(--muted)}\n.tracks{display:grid;grid-template-columns:repeat(7,minmax(116px,1fr));gap:7px;overflow-x:auto;padding:3px 4px 8px;margin:0 -4px}.track{text-align:left;display:flex;flex-direction:column;align-items:flex-start;gap:5px;border:1px solid #e5dcf2;border-top:3px solid #c0a3ef;border-radius:9px;padding:8px 8px 9px;background:#fbf8ff;min-height:110px}.track:hover{background:#f0e2ff}.track[aria-pressed=true]{background:#372053;color:#fff;border-color:#5b31ad;border-top-color:#bd98fb;box-shadow:0 3px 12px #6436c536}.track-number{font-size:11px;font-weight:840;letter-spacing:.1em;color:var(--violet)}.track[aria-pressed=true] .track-number{color:#e2c7ff}.track-name{font-size:12px;line-height:1.26;overflow-wrap:anywhere}.track-kicker{font-size:10px;line-height:1.26;margin-top:auto;color:var(--muted);overflow-wrap:anywhere}.track[aria-pressed=true] .track-kicker{color:#f3e8ff}.source{font-size:12px;color:var(--muted);margin:2px 2px 3px}.source summary{width:fit-content;cursor:pointer;color:var(--violet);font-weight:690}.source img{display:block;width:min(100%,1000px);height:auto;margin:8px 0;border-radius:9px}\n.module{border-left:4px solid #b894ed}.module h2{letter-spacing:-.022em}.jump{max-width:145px;font-size:12px}.cal-key{display:flex;gap:10px;flex-wrap:wrap;padding:0 17px 11px;color:var(--muted);font-size:11px}.cal-key span{display:inline-flex;align-items:center;gap:5px}.cal-key .hover-hint{margin-left:auto}.sw{width:8px;height:8px;display:inline-block;border-radius:12px}.sw.task{background:#875ce5}.sw.point{background:#558b9e}\n.cell.has-task{background:linear-gradient(145deg,#ede3ff,#faf5ff 75%)}.cell.has-checkpoint{background:linear-gradient(145deg,#dff3fa,#f2fbfc 75%)}.has-task .day span,.has-checkpoint .day span{display:grid;place-items:center;min-width:24px;height:24px;padding:0 3px;border-radius:50%;background:#6133b8;color:#fff;box-shadow:0 0 0 3px #d9c4ff}.has-checkpoint .day span{background:#21627a;box-shadow:0 0 0 3px #c5e8f4}.checkpoint{background:#dceef4;color:#154759}.cell.is-selected{box-shadow:inset 0 0 0 2px #7944dc}.event{font-size:11px}.hovercard{z-index:20;position:fixed;max-height:55vh;overflow-y:auto;border:1px solid #d5c1f3;border-radius:13px;background:#fff;padding:12px 14px;box-shadow:0 14px 36px #30204c34;overscroll-behavior:contain}.hovercard h3{margin:0;color:var(--violet);font-size:13px}.full-title{display:block;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.4}.hovercard .event-card p{color:var(--muted);white-space:pre-wrap;overflow-wrap:anywhere}.event-card button{overflow-wrap:anywhere}\n.notice{position:fixed;z-index:21;right:16px;bottom:15px;margin:0;max-width:min(410px,calc(100% - 32px));background:var(--deep);color:#fff;padding:11px 15px;border-radius:10px;box-shadow:0 8px 25px #21123935}\n@media (hover:none){.cal-key .hover-hint{display:none}}@media(max-width:600px){.roadmap{padding:11px 10px 7px}.road-head{align-items:flex-start}.road-head h2{font-size:19px}.road-help{font-size:10px;max-width:118px}.tracks{grid-template-columns:repeat(7,128px)}.track{min-height:93px}.cal-head h2{font-size:19px}.jump{max-width:105px;font-size:10px}.nav .btn{min-width:27px;padding:5px 4px}.cal-key{padding-inline:9px}.has-task .day span,.has-checkpoint .day span{min-width:19px;height:19px;box-shadow:none}.cell .event{font-size:9px}.cal-head{padding:9px}.hero{margin-bottom:12px}}\n.date-module{margin-top:9px;padding:13px;border:1px solid #e4d7f9;border-radius:10px;background:#f7f1ff;overflow-wrap:anywhere}.date-module h3{margin:4px 0 7px;font-size:16px;line-height:1.3}.date-module p{font-size:12px;white-space:pre-line}.date-module .date-checkpoint{margin-top:9px;color:#4e2b81;font-weight:650}.date-module .date-source{margin-top:4px;font-size:11px}.date-module .btn{width:auto;font-size:12px;min-height:33px;padding:4px 9px}\n/* Каждый модуль — отдельная лента. Длина лент не означает длительность. */\n.ribbons{display:grid;grid-template-columns:1fr;gap:6px;overflow:visible;padding:3px 4px 8px}\n.ribbons .track{--ribbon:#ece3fb;--tag:#744bb1;min-width:0;min-height:38px;display:grid;grid-template-columns:48px minmax(0,1.08fr) minmax(0,.92fr);align-items:stretch;gap:0;isolation:isolate;text-align:left;width:100%;padding:0;border:1px solid #e6daf3;border-radius:7px;background:linear-gradient(90deg,var(--ribbon),#fcfaff 79%);position:relative}\n.ribbons .track:nth-child(2n){--ribbon:#e9eaff;--tag:#565fae}\n.ribbons .track:nth-child(3n){--ribbon:#e8e1fe;--tag:#6543b4}\n.ribbons .track:hover{border-color:#9f80d2;background:linear-gradient(90deg,#e7d6fd,#f8f2ff)}\n.ribbons .track[aria-pressed=true]{border:1px solid #512b87;background:linear-gradient(93deg,#4c287a,#311b57);color:#fff;box-shadow:0 3px 12px #6436c528}\n.ribbons .track-number{width:48px;display:grid;place-items:center;align-self:stretch;background:var(--tag);color:#fff;font-size:12px;letter-spacing:.07em;padding-right:6px;clip-path:polygon(0 0,85% 0,100% 50%,85% 100%,0 100%);border-radius:6px 0 0 6px}\n.ribbons .track[aria-pressed=true] .track-number{background:#e5ccff;color:#402264}\n.ribbons .track-name{font-size:13px;font-weight:760;line-height:1.28;padding:8px 10px 8px 12px;align-self:center}\n.milestone{display:grid;grid-template-columns:7px max-content minmax(0,1fr);align-items:center;gap:8px;padding:6px 10px 6px 8px;line-height:1.25;color:#514562;font-size:11px}\n.milestone-mark{width:6px;height:6px;transform:rotate(45deg);border-radius:1px;background:#8257c7}\n.milestone-date{font-variant-numeric:tabular-nums;background:#fff9;padding:2px 6px;border-radius:4px;color:#51368a;white-space:nowrap;font-weight:760}\n.milestone-title{overflow-wrap:anywhere}\n.track[aria-pressed=true] .milestone{color:#f5ecff}.track[aria-pressed=true] .milestone-date{background:#fff2;color:#fff}.track[aria-pressed=true] .milestone-mark{background:#e0c3ff}\n@media(max-width:600px){.ribbons .track{grid-template-columns:35px minmax(0,1fr);min-height:48px}.ribbons .track-number{width:35px;grid-row:1/3;font-size:10px}.ribbons .track-name{grid-column:2;padding:6px 7px 0 8px;font-size:12px}.milestone{grid-column:2;padding:2px 7px 6px 8px;gap:5px;font-size:10px}.milestone-date{padding:1px 5px}}\n\n.ribbons .track{grid-template-columns:48px minmax(0,1fr) max-content;min-height:45px}\n.ribbons .track-number{grid-row:auto}\n.ribbons .track[data-active=true]{border:1px solid #512b87;background:linear-gradient(93deg,#4c287a,#311b57);color:#fff;box-shadow:0 3px 12px #6436c528}\n.ribbons .track[data-active=true] .track-number{background:#e5ccff;color:#402264}.ribbons .track[data-active=true] .track-dates{color:#f3e7ff}.ribbons .track[data-active=true] .track-progress{color:#fff;background:#fff2}\n.track-heading{display:flex;flex-direction:column;justify-content:center;min-width:0;padding:5px 8px 5px 12px}\n.ribbons .track-name{padding:0;align-self:start}.track-dates{font-size:11px;color:#625873;overflow-wrap:anywhere}\n.track-side{display:flex;align-items:center;gap:7px;padding:4px 10px 4px 4px}.track-progress{white-space:nowrap;font-size:11px;font-weight:720;color:#4f2986;background:#eee3fc;border-radius:20px;padding:3px 7px}.track-arrow{font-size:14px}\n.ribbon-:host{border:1px solid #e6daf3;border-top:0;border-radius:0 0 9px 9px;margin:-1px 5px 3px;background:#fcfaff;padding:12px 13px}.ribbon-body[hidden],.task-entry[hidden],.small-add[hidden]{display:none}\n.module-tools{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}.module-point{font-size:12px;color:#625873;margin:0}.module-action{display:flex;gap:6px;flex-wrap:wrap}\n.module-action .btn,.ribbon-body .btn{min-height:32px;font-size:12px;padding:4px 8px}.module-list-title{font-size:14px;margin:9px 0 5px}\n.task-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px 9px;margin-bottom:8px}.task-line{display:flex;align-items:flex-start;gap:8px;cursor:pointer;background:#fff;border:1px solid #eae1f1;border-radius:7px;padding:5px 8px;font-size:13px}.task-line input{flex:none;margin:3px 0 0;accent-color:#6436c5;width:15px;height:15px}.task-text{overflow-wrap:anywhere}.task-line.is-done .task-text{text-decoration:line-through;color:#665d72}.photo-note{margin:8px 0}\n.task-entry{display:flex;gap:6px;flex-wrap:wrap}.task-entry input{min-width:120px;flex:1;background:#fff;border:1px solid #d5c7e6;border-radius:7px;padding:4px 7px}\n@media(max-width:600px){.ribbons .track{grid-template-columns:35px minmax(0,1fr) max-content;min-height:45px}.track-heading{padding:4px 4px 4px 7px}.ribbons .track-name{padding:0}.track-dates{font-size:10px}.track-side{gap:4px;padding-right:5px}.track-progress{font-size:9px;padding:2px 3px}.track-arrow{font-size:11px}.task-list{grid-template-columns:1fr}}\n\n/* Состояние определяется итогами, а не только типом события. */\n:host{--done-bg:#eeebf1;--done-dot:#777280;--planned-bg:#f0e5fd;--planned-dot:#753cbc;--file-bg:#e1f3eb;--file-dot:#247753;--next-bg:#fff0d6;--next-dot:#95600e;--both-bg:#e4e6ff;--both-dot:#4b4fc0}\n.st-planned{--state-bg:var(--planned-bg);--state-dot:var(--planned-dot)}\n.st-past{--state-bg:var(--done-bg);--state-dot:var(--done-dot)}\n.st-files{--state-bg:var(--file-bg);--state-dot:var(--file-dot)}\n.st-actions{--state-bg:var(--next-bg);--state-dot:var(--next-dot)}\n.st-both{--state-bg:var(--both-bg);--state-dot:var(--both-dot)}\n.cell[class*=\"st-\"]{background:var(--state-bg)}\n.cell[class*=\"st-\"] .day span{display:grid;place-items:center;min-width:24px;height:24px;padding:0 3px;border-radius:20px;color:#fff;background:var(--state-dot)}\n.cell[class*=\"st-\"]>.event{background:#ffffffb8;color:#2f2640;border-color:var(--state-dot)}\n.cell.st-past>.event{color:#5d5865}.calendar>.grid{border-radius:0}.cal-legend{display:flex;flex-wrap:wrap;gap:7px 14px;padding:10px 13px 12px;border-top:1px solid var(--c-old-line);font-size:11px;color:var(--muted)}\n.cal-legend span{display:inline-flex;align-items:center;gap:5px}.cal-legend .sw{background:var(--state-dot)}\n.ribbons .track[data-past=true]:not([data-active=true]){background:#f2eff5;border-color:#e5dfeb;color:#645a70}\n.ribbons .track[data-past=true]:not([data-active=true]) .track-number{background:#7f768c}.ribbons .track[data-past=true]:not([data-active=true]) .track-progress{background:#e8e3ee;color:#5e526d}\n.track-past-label{font-size:10px;opacity:.82;white-space:nowrap}\n.quick-follow{position:absolute;z-index:2;right:4px;top:7px;border:1px solid #fff;background:#ffffffa8;color:var(--state-dot);font-size:14px;line-height:1;border-radius:5px;width:23px;height:23px;padding:0;font-weight:800}.quick-follow:hover{background:#fff;outline:1px solid var(--state-dot)}.cell[class*=\"st-\"] .day b{display:none}\n.follow-pop{position:fixed;max-height:70vh;z-index:24;overflow:auto;background:white;border:1px solid #d5c1f3;border-radius:12px;padding:12px;box-shadow:0 15px 32px #21123928}.follow-pop[hidden]{display:none}.follow-head{display:flex;justify-content:space-between;align-items:center;gap:8px}.follow-head h3{margin:0;font-size:15px;line-height:1.28}.follow-head .btn,.mini-danger{min-height:24px;padding:0 6px;font-size:14px}.follow-caption{margin:4px 0 7px;font-size:12px;color:var(--muted)}.follow-select{width:100%;margin:7px 0;padding:5px;border:1px solid var(--c-old-line);border-radius:6px;background:#fff}.follow-list{display:grid;gap:4px;margin-bottom:8px}.follow-task{display:grid;grid-template-columns:1fr 27px;gap:4px}.follow-pop .task-entry .btn{min-height:32px;font-size:12px;padding:5px 7px}\n.aside .detailed-event .material-panel{margin-top:7px;background:#f8f5fb;border-radius:7px;padding:7px}.material-panel h4{margin:0 0 3px;font-size:12px}.material-panel .btn{width:auto;margin:4px 4px 1px 0;font-size:11px;padding:4px 6px;min-height:26px;border:1px solid var(--c-old-line);background:#fff;display:inline-flex;align-items:center;justify-content:center}.material-row{display:flex;align-items:center;justify-content:space-between;gap:4px;min-width:0}.material-panel .file-download{overflow-wrap:anywhere;color:var(--violet);font-size:12px;text-align:left}.material-panel .mini-danger{font-size:14px}\n.file-label{position:relative;cursor:pointer}.file-label:focus-within{outline:2px solid #8657e6}.file-input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer}\n.guest-sample{color:var(--muted)}\n@media(max-width:460px){.cell[class*=\"st-\"] .day span{min-width:17px;height:17px;padding:0 2px}.cell[class*=\"st-\"] .day{justify-content:flex-start}.quick-follow{width:16px;height:16px;right:2px;top:5px;font-size:11px}.track-past-label{display:none}.cal-legend{gap:4px 10px;font-size:10px}.aside .detailed-event .material-panel{padding:6px}}\n/* СРТ · программа как шкала, календарь как основной рабочий экран */\n:host{--c-old-ink:#281a36;--muted:#665971;--paper:#f8f6fb;--c-old-line:#e7e1eb;--violet:#6939ae;--deep:#292039;--white:#fff;--soft:#efe7f8;--gradient:linear-gradient(100deg,#e36cbe,#916af2 52%,#51b7aa)}\n:host{background:var(--paper);font:14px/1.49 system-ui,-apple-system,\"Segoe UI\",sans-serif}.calendar-shell{padding-top:17px}.shell{max-width:1228px;padding-inline:clamp(16px,4vw,47px)}\n.mast{position:relative;background:linear-gradient(95deg,#fbecf7 0%,#f6effe 54%,#eff6fa 100%);color:var(--c-old-ink);border-bottom:1px solid #eae2ee}.mast .shell{height:60px;position:relative}.mast .shell:before{content:\"\";position:absolute;inset:0 clamp(16px,4vw,47px) auto;height:3px;background:var(--gradient);border-radius:0 0 4px 4px}\n.brand{font-weight:840;font-size:23px;letter-spacing:-.06em;color:#6b37ad;gap:7px}.brand .sep{font-size:11px;font-weight:620;letter-spacing:0;color:#685875;margin-left:4px}.mark{background:#eee3f9;color:#7555a8;width:24px;height:24px;font-size:14px;border-radius:6px}.prototype{font-size:10px;color:#62546e;background:#ffffffa8;border-color:#e4d7ed;padding:3px 8px}\n.hero{margin-bottom:13px;gap:10px}.hero h1{font-size:clamp(28px,4vw,43px);margin:2px 0 3px;letter-spacing:-.064em}.hero p{font-size:13px}.eyebrow{font-size:10px;letter-spacing:.13em;color:#6e4aa0}\n.btn{border-color:#e5dce9;border-radius:7px;min-height:34px;font-size:12px;padding:5px 9px}.btn:hover:not(:disabled){background:#f3ecfa}.primary{background:#733bc1;color:white;border-color:#733bc1}.primary:hover:not(:disabled){background:#5e2eac;border-color:#5e2eac}.hero .primary{padding:7px 13px;font-weight:750}\n.roadmap{padding:11px 13px 6px;margin-bottom:12px;border:1px solid var(--c-old-line);border-radius:12px;background:white;box-shadow:none}.road-head{align-items:center;margin-bottom:7px}.road-head h2{font-size:19px;margin-top:1px}.road-actions{display:flex;align-items:center;gap:9px}.road-actions .btn{min-height:28px;padding:3px 7px}.road-help{font-size:11px;color:var(--muted)}\n.track-axis{display:grid;grid-template-columns: minmax(0,1.08fr) minmax(0,1.18fr) 146px 91px;gap:8px;align-items:center;color:#5e526b;font-size:10px;font-weight:760;letter-spacing:.03em;padding:3px 6px 5px 10px}\n.track-months{position:relative;height:14px;text-transform:capitalize}.scale-label{position:absolute;white-space:nowrap;top:0;padding-left:4px}\n.ribbons{display:grid;grid-template-columns:1fr;gap:0;overflow:visible;padding:0;margin:0}\n.ribbon-row{border-top:1px solid #eee8f0}.ribbon-row:last-child{border-bottom:1px solid #eee8f0}\n.ribbons .track{border:0;border-radius:0;min-height:29px;display:grid;grid-template-columns:30px minmax(0,1fr) minmax(0,1.18fr) 146px 91px;align-items:center;gap:8px;box-shadow:none;padding:0 6px 0 2px;background:#fff;color:var(--c-old-ink)}\n.ribbons .track:hover{background:#faf7fd}.ribbons .track[data-past=true]:not([data-active=true]){background:#faf9fb;border:0;color:#665d6f}.ribbons .track[data-active=true]{background:#f7effc;border:0;color:#352445;box-shadow:inset 3px 0 0 #9565d5}\n.ribbons .track-number{clip-path:none;display:grid;place-items:center;justify-self:center;align-self:center;grid-row:auto;width:23px;height:19px;background:#f0eaf5;color:#664b79;padding:0;border-radius:4px;font-size:10px;letter-spacing:.03em}.ribbons .track[data-past=true]:not([data-active=true]) .track-number{background:#efebf1;color:#6c5e74}.ribbons .track[data-active=true] .track-number{background:#eee0fa;color:#6734a8}\n.track-heading{display:block;min-width:0;padding:0}.ribbons .track-name{font-size:12px;line-height:1.21;display:block;padding:0;letter-spacing:-.01em;font-weight:730}\n.track-lane{height:100%;min-height:26px;position:relative;display:block;background:linear-gradient(#e9e1ef,#e9e1ef) left center/100% 1px no-repeat}.scale-mark{position:absolute;inset-block:0;width:1px;background:#f0ebf3}.lane-fill{position:absolute;top:50%;transform:translateY(-50%);height:6px;border-radius:14px;background:#bc9de9;max-width:100%}.ribbons .track[data-active=true] .lane-fill{height:9px;background:linear-gradient(90deg,#b383ef,#9865df)}.ribbons .track[data-past=true] .lane-fill{background:#c9bdcf}\n.track-dates,.ribbons .track[data-active=true] .track-dates{font-weight:650;font-size:11px;font-variant-numeric:tabular-nums;color:#5d5069;white-space:nowrap}.track-side{justify-content:flex-end;gap:5px;padding:2px 0}.track-progress,.ribbons .track[data-active=true] .track-progress,.ribbons .track[data-past=true]:not([data-active=true]) .track-progress{font-size:9px;background:transparent;color:#62546e;padding:1px 3px}.track-arrow{color:#675677;font-size:13px}.track-past-label{font-size:9px;color:#6d6277;opacity:1}.ribbons .track[data-active=true] .track-past-label{color:inherit}\n.ribbon-:host{margin:0;border:0;border-top:1px solid #ede6f3;border-radius:0;padding:8px 11px 9px 36px;background:#fcf9fe}.module-list-title{margin:7px 0 4px}.source{font-size:11px;margin:5px 0 1px}.source summary{font-weight:620}\n.layout{grid-template-columns:minmax(0,1fr) 304px;gap:13px}.calendar,.aside{border-color:var(--c-old-line);border-radius:12px;box-shadow:none}.cal-head,.aside{padding:12px 13px}.cal-head h2{font-size:22px;font-weight:790}.nav .btn{min-height:31px;padding:4px 6px}.weekdays{background:#faf8fc;border-color:#eee9f0}.weekdays span{padding:6px 8px;font-size:10px;color:#665d6f}\n.cell{min-height:68px;border-color:#eeeaf0;padding:6px 5px;gap:4px}.cell.outside{background:#faf9fb}.cell.is-selected{box-shadow:inset 0 0 0 2px #9460dc}.day{padding:2px 4px;min-height:24px;font-size:12px}.day:hover{background:#efe7f8}\n:host{--done-bg:#f0eef2;--done-dot:#6d6674;--planned-bg:#f2eafb;--planned-dot:#753cb4;--file-bg:#e9f5ee;--file-dot:#246749;--next-bg:#fff3dc;--next-dot:#86550b;--both-bg:#eaeafa;--both-dot:#4d4a9e}\n.cell[class*=\"st-\"]{background:var(--state-bg)}.cell[class*=\"st-\"] .day span{min-width:19px;height:19px;font-size:11px}.cell[class*=\"st-\"]>.event{border:none;border-left:2px solid var(--state-dot);background:#ffffffb8;border-radius:4px;color:#342943;min-height:20px;line-height:1.2;padding:4px 4px}.cell.st-past>.event{color:#5d5564}\n.quick-follow{top:6px;right:5px;border:0;background:white;box-shadow:0 0 0 1px #e6deea;font-weight:650;width:20px;height:20px}.cal-legend{border-color:#eeeaf0;padding:8px 9px;font-size:10px;gap:5px 10px}\n.aside-kicker{font-size:9px}.aside h2{font-size:17px;font-weight:780}.aside #day-title{font-size:22px}.aside hr{margin:12px 0;border-color:#ece6ef}.aside .btn{min-height:30px;font-size:12px;margin-top:7px}\n.date-module{border:0;border-left:2px solid #d5bee9;background:#f8f4fc;padding:8px 10px;border-radius:6px}.date-module h3{font-size:14px;margin:3px 0}.date-module .date-checkpoint{margin-top:5px;font-size:11px}.date-module .module-range{font-variant-numeric:tabular-nums}.date-module .module-progress{color:#665673}.aside .detailed-event .material-panel{background:#faf7fd;border:1px solid #eee8f2}.hovercard,.follow-pop,dialog{border-color:#e0d6ed;box-shadow:0 14px 34px #30204c20}\n@media(max-width:980px){.shell{padding-inline:19px}.mast .shell:before{inset-inline:19px}.layout{grid-template-columns:minmax(0,1fr) 245px}.track-axis{grid-template-columns:minmax(0,1.08fr) minmax(0,1fr) 133px 76px}.ribbons .track{grid-template-columns:25px minmax(0,1fr) minmax(0,1fr) 133px 76px}.track-dates,.ribbons .track[data-active=true] .track-dates{font-size:10px}.track-side{gap:3px}}\n@media(max-width:730px){.layout{grid-template-columns:1fr}.track-axis{display:none}.ribbons .track{grid-template-columns:25px minmax(0,1fr) 133px 65px;min-height:33px}.track-lane{display:none}.road-help{display:none}.track-past-label{display:none}}\n@media(max-width:450px){.shell{padding-inline:12px}.mast .shell:before{inset-inline:12px}.mast .shell{height:51px}.brand .sep{display:none}.hero{gap:6px}.hero h1{font-size:30px}.hero p{font-size:12px}.roadmap{padding:8px 8px 4px}.road-head h2{font-size:17px}.ribbons .track{grid-template-columns:19px minmax(0,1fr) 50px;gap:1px 5px;min-height:38px;padding:3px 3px}.ribbons .track-number{grid-row:1/3;width:19px;height:17px;font-size:9px}.track-heading{grid-column:2;padding:0}.ribbons .track-name{font-size:11px}.track-dates{grid-column:2;grid-row:2}.track-side{grid-column:3;grid-row:1/3}.track-progress{font-size:9px}.ribbon-:host{padding-left:9px}.cal-head,.aside{padding:8px}.cal-head h2{font-size:18px}.nav .btn{padding:3px 4px}.weekdays span{text-align:center;padding:5px 2px}.cell{padding:3px 2px;min-height:48px;gap:2px}.day{padding:1px;min-height:23px}.cell[class*=\"st-\"] .day span{min-width:16px;height:16px;padding:0 1px}.quick-follow{width:15px;height:15px;top:5px;right:2px;font-size:11px}.cell[class*=\"st-\"]>.event{min-height:16px;padding:2px;font-size:9px}.cal-legend{padding-inline:6px;font-size:9px}}\n.brand-name{background:var(--gradient);background-clip:text;-webkit-background-clip:text;-webkit-text-fill-color:transparent}.track-axis{grid-template-columns:30px minmax(0,1fr) minmax(0,1.18fr) 146px 91px;padding-left:2px}.track-axis>span:first-child{grid-column:span 2;padding-left:8px}@media(max-width:980px){.track-axis{grid-template-columns:25px minmax(0,1fr) minmax(0,1fr) 133px 76px}}\n/* Непрерывная шкала для полноэкранного вида и узкой панели ChatGPT. */\n.track-progress{display:inline-grid;place-items:center;min-width:28px;max-width:42px;font-variant-numeric:tabular-nums}\n.ribbons .track .track-dates{padding-right:3px;letter-spacing:0;font-variant-numeric:tabular-nums}\n@media(min-width:981px){\n .track-axis,.ribbons .track{grid-template-columns:30px minmax(0,1.05fr) minmax(0,1.12fr) 156px 80px}\n}\n@media(max-width:980px){\n .track-axis{display:grid;grid-template-columns:24px minmax(0,1fr);gap:7px;align-items:end;padding:1px 5px 4px 2px}\n .track-axis>span{display:none}.track-months{grid-column:2;height:13px;font-size:9px}\n .ribbons .track{display:grid;grid-template-columns:24px minmax(0,1fr) max-content max-content;grid-template-rows:auto 8px;align-items:center;min-height:33px;padding:3px 5px 3px 2px;gap:1px 7px}\n .ribbons .track-number{grid-column:1;grid-row:1/3;width:20px;height:18px}\n .track-heading{grid-column:2;grid-row:1;min-width:0;padding:0}\n .ribbons .track-name{font-size:11.5px;line-height:1.2;padding:0;overflow-wrap:anywhere}\n .ribbons .track .track-dates{grid-column:3;grid-row:1;justify-self:end;padding-right:2px;font-size:10px;line-height:1.3}\n .track-side{grid-column:4;grid-row:1;justify-self:end;min-width:39px;padding:0;gap:3px}\n .track-past-label{display:none}\n .track-lane{display:block;grid-column:2/-1;grid-row:2;height:8px;min-height:0}\n .lane-fill{height:4px}.ribbons .track[data-active=true] .lane-fill{height:6px}\n}\n@media(min-width:610px) and (max-width:980px){\n .layout{grid-template-columns:minmax(0,1fr) clamp(172px,28vw,250px);gap:10px}\n .calendar .cal-head,.aside{padding:9px 10px}.cal-head h2{font-size:18px}.nav .btn{min-width:23px;padding:3px 5px;font-size:10px}.jump{max-width:104px}\n .cell{min-height:59px;padding:4px 3px}.quick-follow{width:17px;height:17px;top:5px;right:3px}.cell[class*=\"st-\"]>.event{font-size:9px;padding:3px 2px}\n .aside #day-title{font-size:19px}.aside h2{font-size:14px}.date-module h3{font-size:13px}\n}\n@media(max-width:490px){\n .ribbons .track{grid-template-columns:22px minmax(0,1fr) max-content;grid-template-rows:auto auto 7px;min-height:43px;gap:0 6px}\n .ribbons .track-number{grid-row:1/3}\n .track-heading{grid-column:2;grid-row:1}.ribbons .track .track-dates{grid-column:2;grid-row:2;justify-self:start;padding:0}\n .track-side{grid-column:3;grid-row:1/3;min-width:auto}.track-lane{grid-column:2/-1;grid-row:3;height:7px}\n .track-axis{grid-template-columns:22px minmax(0,1fr);gap:6px}\n}\n@media(max-width:360px){.scale-label:nth-child(even){visibility:hidden}}\n\n@media(max-width:980px){.aside{display:block;min-width:0}.aside>div{min-width:0}.aside hr{display:block}}\n\n/* Лента СРТ: цвет и глубина у шкалы, не у каждой части экрана. */\n.roadmap{position:relative;overflow:clip;isolation:isolate;border-color:#e4daee;background:radial-gradient(ellipse at 99% 0%,#e9f4f14d 0%,transparent 34%),radial-gradient(ellipse at 0% 0%,#f2e5fc8a 0%,transparent 57%),#fff}\n.roadmap:before{content:\"\";position:absolute;inset:0 auto auto 0;width:100%;height:3px;background:linear-gradient(100deg,#eaa8d8 0%,#a584ec 45%,#8bcfbe 100%);pointer-events:none}\n.road-head{padding-top:2px}.road-head h2{color:#2e2043}\n.track-axis{padding-bottom:5px}.track-months{height:25px}.scale-label{top:auto;bottom:0;color:#68597e}\n.scale-today-label{position:absolute;top:-3px;transform:translateX(-50%);white-space:nowrap;line-height:1.15;border-radius:20px;padding:1px 5px;background:#efe2fb;color:#5d328c;font-size:8px;font-weight:780;letter-spacing:0;text-transform:none;z-index:2}\n.scale-today-mark{position:absolute;top:0;bottom:0;width:1px;background:#a77ac8;opacity:.7;z-index:2;pointer-events:none}\n.ribbon-row{border-color:#eae0ef}.ribbons .track{--ribbon-tint:#b491e5;background:#ffffffa8}\n.ribbon-row:nth-child(4n+2) .track{--ribbon-tint:#8c9ddb}.ribbon-row:nth-child(4n+3) .track{--ribbon-tint:#a68be7}.ribbon-row:nth-child(4n) .track{--ribbon-tint:#70b7ab}.ribbon-row:nth-child(4n+1) .track{--ribbon-tint:#bd8dba}\n.ribbons .track[data-past=true]:not([data-active=true]){background:#f7f4f8;color:#64596d}\n.ribbons .track[data-active=true]{background:linear-gradient(92deg,#f7e8fc,#f1e8fa 62%,#eff8f5);box-shadow:inset 3px 0 0 #9c62d5;color:#2c1e3a}\n.ribbons .track[data-active=true] .track-number{background:#6e3caf;color:white}\n.track-lane{isolation:isolate;background:linear-gradient(#e9dfed,#e9dfed) center/100% 1px no-repeat}\n.scale-mark{background:#ede5f1}.scale-mark:nth-child(odd){background:#e8dfed}\n.lane-fill{z-index:3;height:9px;border-radius:4px;background:linear-gradient(100deg,color-mix(in srgb,var(--ribbon-tint),white 33%),var(--ribbon-tint));box-shadow:inset 0 1px 0 #ffffff60}\n.ribbons .track[data-past=true]:not([data-active=true]) .lane-fill{background:linear-gradient(90deg,#d9cfdf,#bca9c8);box-shadow:none}\n.ribbons .track[data-active=true] .lane-fill{height:12px;background:linear-gradient(90deg,#d57aca,#9461de 50%,#69b5a8);box-shadow:0 2px 6px #9d68ca3b}\n.lane-fill:after{content:\"\";position:absolute;right:3px;top:50%;width:4px;height:4px;background:#fffc;border-radius:50%;transform:translateY(-50%)}\n.ribbons .track[data-past=true]:not([data-active=true]) .lane-fill:after{display:none}\n.track-progress{background:#f3eef8!important;color:#684d81!important;border-radius:10px;padding:1px 4px!important}\n.ribbons .track[data-active=true] .track-progress{background:#e7d8f8!important;color:#60319a!important}\n.ribbons .track[data-past=true]:not([data-active=true]) .track-progress{background:#ede7f0!important;color:#62566d!important}\n@media(max-width:980px){\n .track-months{height:22px}.scale-today-label{top:-1px;font-size:8px}\n .ribbons .track{grid-template-rows:auto 11px;min-height:36px}\n .track-lane{height:11px}.lane-fill{height:7px}.ribbons .track[data-active=true] .lane-fill{height:9px}\n}\n@media(max-width:490px){.ribbons .track{grid-template-rows:auto auto 10px}.track-lane{height:10px}.scale-today-label{font-size:7px}}\n\n.aside .btn{max-width:100%;white-space:normal;overflow-wrap:anywhere;line-height:1.28}\n\n.calendar-back{text-decoration:none;flex:none;margin-left:10px}\n.storage-info{font-size:.875rem;color:var(--muted);max-width:48ch}\n@media(max-width:500px){.mast .sep{display:none}.calendar-back{font-size:12px;padding:6px 8px;white-space:nowrap}}\n\n:host{display:block;min-width:0;background:transparent;color:var(--c-old-ink);font:inherit;color-scheme:light}\n[hidden]{display:none!important}\n.calendar-shell{max-width:none;padding:0;margin:0}\n.hero{margin:0 0 16px}\n.hero h2{color:inherit;margin:4px 0 8px;line-height:1.04;letter-spacing:-.043em;font-size:clamp(28px,4.2vw,43px)}\n.hero .storage-info{margin-top:5px;font-size:.81rem}\nfooter{padding-inline:0;text-align:left;background:transparent}\n@media(max-width:460px){.hero .storage-info{font-size:.77rem}}\n\n/* Calendar surfaces and type follow the active SRT theme and style. */\n:host{\n  color-scheme:inherit;\n  --c-bg:var(--bg,#fbf7ff);\n  --c-ink:var(--ink,#2a1f3d);\n  --c-muted:color-mix(in srgb,var(--mute,#6b5a86) 78%,var(--c-ink));\n  --c-line:var(--line,#eadcff);\n  --c-accent:var(--acc,#916af2);\n  --c-aux:var(--acc2,#e36cbe);\n  --c-end:var(--acc3,#51b7aa);\n  --c-grad:var(--grad,linear-gradient(100deg,var(--c-aux),var(--c-accent),var(--c-end)));\n  --c-surface:color-mix(in srgb,var(--panel,#fff) 88%,var(--c-bg));\n  --c-solid:light-dark(#fff,#20202b);\n  --c-field:color-mix(in srgb,var(--c-bg) 76%,var(--c-solid));\n  --c-subtle:color-mix(in srgb,var(--c-ink) 4%,var(--c-field));\n  --c-soft:color-mix(in srgb,var(--c-accent) 11%,var(--c-field));\n  --c-accent-text:color-mix(in srgb,var(--c-accent) 35%,var(--c-ink));\n  --c-radius:var(--radius,14px);\n  --c-number:var(--num,inherit);\n  --c-title:var(--head,inherit);\n  --c-button:color-mix(in srgb,var(--c-accent) 27%,var(--c-ink));\n  --c-button-ink:var(--c-bg);\n  --c-past:color-mix(in srgb,var(--c-muted) 6%,var(--c-bg));\n  --c-future:color-mix(in srgb,var(--c-accent) 7%,var(--c-field));\n  --c-now:color-mix(in srgb,var(--c-accent) 17%,var(--c-field));\n  --c-dot-done:light-dark(#716981,#ab9bb8);\n  --c-dot-file:light-dark(#1d7958,#78c9a1);\n  --c-dot-task:light-dark(#955d13,#e2ad62);\n  --c-dot-both:light-dark(#4e59b3,#9aa6ff);\n  --done-dot:var(--c-dot-done);--planned-dot:var(--c-accent-text);--file-dot:var(--c-dot-file);--next-dot:var(--c-dot-task);--both-dot:var(--c-dot-both);\n  --done-bg:color-mix(in srgb,var(--done-dot) 10%,var(--c-field));\n  --planned-bg:color-mix(in srgb,var(--c-accent) 15%,var(--c-field));\n  --file-bg:color-mix(in srgb,var(--file-dot) 16%,var(--c-field));\n  --next-bg:color-mix(in srgb,var(--next-dot) 17%,var(--c-field));\n  --both-bg:color-mix(in srgb,var(--both-dot) 19%,var(--c-field));\n  --c-old-ink:var(--c-ink);--c-old-line:var(--c-line);\n  --muted:var(--c-muted);--white:var(--c-field);--paper:var(--c-bg);--violet:var(--c-accent-text);--deep:var(--c-ink);--soft:var(--c-soft);\n  --gradient:var(--c-grad);\n  color:var(--c-ink);\n}\n:is(.hero,.road-head,.cal-head,.aside,.editor) h2{color:var(--c-ink);font-family:var(--c-title);text-transform:var(--htt,none)}\n:host([data-skin=spark]) :is(.hero,.road-head,.cal-head,.aside,.editor) h2{font-style:italic}\n.eyebrow,.source summary,.aside .material-panel .file-download,.date-module .date-checkpoint{color:var(--c-accent-text)}\n.track-axis,.scale-label,.road-help,.weekdays span,.module-point,.date-module .module-progress,.task-line.is-done .task-text{color:var(--c-muted)}\n.roadmap,.calendar,.aside{border:1px solid var(--c-line);border-radius:var(--c-radius);background:var(--c-surface);box-shadow:var(--cardsh,none)}\n.roadmap:before{background:var(--c-grad)}\n.btn,.aside .detailed-event .material-panel .btn{color:var(--c-ink);background:var(--c-field);border-color:var(--c-line);border-radius:clamp(3px,var(--c-radius),11px)}\n.btn:hover:not(:disabled),.aside .detailed-event .material-panel .btn:hover,.day:hover{background:var(--c-soft)}\n.btn.primary{background:var(--c-button);color:var(--c-button-ink);border-color:var(--c-button)}\n.btn.primary:hover:not(:disabled){background:var(--c-ink);border-color:var(--c-ink)}\nbutton:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,.file-label:focus-within{outline-color:var(--c-accent-text)}\n.scale-today-label{background:var(--c-soft);color:var(--c-accent-text);box-shadow:0 0 0 1px var(--c-line)}\n.scale-today-mark{background:var(--c-accent-text);opacity:.62}\n.ribbon-row,.ribbon-row:last-child,.ribbon-body{border-color:var(--c-line)}\n.ribbons .ribbon-row .track{border:0;box-shadow:none;background:var(--c-future);color:var(--c-ink)}\n.ribbons .ribbon-row .track:hover{background:var(--c-soft)}\n.ribbons .ribbon-row .track[data-active=true]{box-shadow:inset 2px 0 0 var(--c-accent-text)}\n.ribbons .ribbon-row .track[data-phase=past]{background:var(--c-past);color:var(--c-muted)}\n.ribbons .ribbon-row .track[data-phase=current]{background:linear-gradient(95deg,var(--c-now),color-mix(in srgb,var(--c-end) 12%,var(--c-field)));color:var(--c-ink);box-shadow:inset 3px 0 0 var(--c-accent-text)}\n.ribbons .track .track-name{color:inherit}\n.ribbons .ribbon-row .track .track-dates,.track-arrow,.track-past-label{color:var(--c-muted)}\n.track-past-label{opacity:1}.ribbons .track[data-phase=current] .track-past-label{color:var(--c-accent-text);font-weight:780}\n.ribbons .ribbon-row .track .track-number{background:var(--c-soft);color:var(--c-accent-text)}\n.ribbons .ribbon-row .track[data-phase=past] .track-number{background:var(--c-subtle);color:var(--c-muted)}\n.ribbons .ribbon-row .track[data-phase=current] .track-number{background:var(--c-button);color:var(--c-button-ink)}\n.ribbons .ribbon-row .track .track-progress{background:var(--c-soft)!important;color:var(--c-accent-text)!important}\n.ribbons .ribbon-row .track[data-phase=past] .track-progress{background:var(--c-subtle)!important;color:var(--c-muted)!important}\n.track-lane{background:linear-gradient(var(--c-line),var(--c-line)) center/100% 1px no-repeat}\n.track-lane .scale-mark{background:var(--c-line)}\n.ribbons .ribbon-row .track .lane-fill{height:8px;background:linear-gradient(95deg,color-mix(in srgb,var(--c-accent) 60%,var(--c-ink)),color-mix(in srgb,var(--c-end) 70%,var(--c-ink)));box-shadow:none}\n.ribbons .ribbon-row .track[data-phase=past] .lane-fill{height:5px;background:color-mix(in srgb,var(--c-muted) 43%,var(--c-bg));box-shadow:none}\n.ribbons .ribbon-row .track[data-phase=past] .lane-fill::after{display:none}\n.ribbons .ribbon-row .track[data-phase=current] .lane-fill{height:12px;background:var(--c-grad);box-shadow:0 1px 5px color-mix(in srgb,var(--c-accent) 42%,transparent)}\n.ribbons .track-dates,.track-progress,.track-number,.day,.module-range{font-family:var(--c-number)}\n.ribbon-body,.weekdays,.cell.outside,.date-module,.aside .detailed-event .material-panel{background:var(--c-subtle);border-color:var(--c-line)}\n.date-module{border-left-color:var(--c-accent)}\n.cell,.cal-legend,.aside hr,.event-card,.day-detail,.agenda-btn{border-color:var(--c-line)}\n.cell.is-selected{box-shadow:inset 0 0 0 2px var(--c-accent-text)}\n.cell[class*=\"st-\"]{background:var(--state-bg)}\n.cell[class*=\"st-\"] .day span{background:var(--c-field);color:var(--c-ink);box-shadow:inset 0 0 0 1px var(--state-dot)}\n.day.today,.is-today .day{color:var(--c-accent-text)}\n.cell[class*=\"st-\"]>.event,.cell.st-past>.event{background:var(--c-field);color:var(--c-ink);border-left-color:var(--state-dot)}\n.cell.st-past>.event{color:var(--c-muted)}\n.quick-follow{background:var(--c-field);color:var(--state-dot);box-shadow:0 0 0 1px var(--c-line)}\n.quick-follow:hover{background:var(--state-bg)}\n.event-past,.cell .event.event-past{opacity:1}\n.label{background:var(--c-soft);color:var(--c-accent-text)}\n.label.meeting{background:var(--file-bg);color:color-mix(in srgb,var(--file-dot) 45%,var(--c-ink))}\n.label.deadline{background:var(--next-bg);color:color-mix(in srgb,var(--next-dot) 45%,var(--c-ink))}\n.label.material{background:var(--both-bg);color:color-mix(in srgb,var(--both-dot) 45%,var(--c-ink))}\n:is(.hovercard,.follow-pop,dialog,.editor input,.editor select,.editor textarea,.task-entry input,.follow-select,.task-line,.agenda-btn){background:var(--c-field);border-color:var(--c-line);color:var(--c-ink)}\n.task-line input{accent-color:var(--c-accent-text)}\n.notice{background:var(--c-ink);color:var(--c-bg)}\n.editor .error,.editor .danger,.mini-danger{color:light-dark(#8f1232,#ff9bb5)}\n@media(max-width:980px){\n  .ribbons .ribbon-row .track .lane-fill{height:6px}\n  .ribbons .ribbon-row .track[data-phase=past] .lane-fill{height:4px}\n  .ribbons .ribbon-row .track[data-phase=current] .lane-fill{height:9px}\n  .track-past-label{display:block;position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}\n}\n\n/* Paint every grid state from the active dashboard theme, including empty cells. */\n.calendar .grid{background:var(--c-field)}\n.calendar .grid .cell{background:var(--c-field);color:var(--c-ink)}\n.calendar .grid .cell.outside{background:var(--c-subtle)}\n.calendar .grid .cell[class*=\"st-\"]{background:var(--state-bg)}\n.calendar .grid .outside .day{color:var(--c-muted)}\n.calendar .grid .is-today .day span{color:var(--c-accent-text)}\n.calendar .grid .cell.is-today:not([class*=\"st-\"]){background:color-mix(in srgb,var(--c-accent) 6%,var(--c-field))}\n.calendar .grid .is-selected .day span{font-weight:850}\n.hovercard,.follow-pop{z-index:60}\n\n.follow-editor{display:grid;gap:7px;min-width:0;margin-top:8px}\n.follow-editor-title{font-size:13px;font-weight:780;margin:0;color:var(--c-ink)}\n.follow-editor-hint{margin:0;color:var(--c-muted);font-size:11px;line-height:1.35}\n.follow-editor-list{display:grid;gap:5px}\n.follow-edit-row{display:grid;grid-template-columns:20px minmax(0,1fr) 24px;align-items:center;gap:6px;min-height:32px}\n.follow-edit-row .follow-edit-check{width:16px;height:16px;margin:0 0 0 2px;accent-color:var(--c-accent-text)}\n.follow-edit-row .follow-edit-check:disabled{opacity:.55}\n.follow-edit-row .follow-edit-text{min-width:0;width:100%;margin:0;min-height:31px;padding:4px 7px;font-size:13px;color:var(--c-ink);background:var(--c-field);border:1px solid var(--c-line);border-radius:clamp(3px,var(--c-radius),8px)}\n.follow-edit-row .follow-edit-text::placeholder{color:var(--c-muted);opacity:.88}\n.follow-edit-row.is-done .follow-edit-text{text-decoration:line-through;color:var(--c-muted)}\n.follow-edit-row .follow-edit-delete{width:24px;min-height:27px;padding:0;justify-self:end}\n.follow-edit-add{justify-self:start;min-height:29px;font-size:11px}\n.editor .follow-editor{margin-top:12px;padding:9px;border:1px solid var(--c-line);border-radius:clamp(5px,var(--c-radius),12px);background:var(--c-subtle)}\ndialog{max-height:min(90vh,780px);max-height:min(90dvh,780px);overflow-y:auto}\n@media(max-width:600px){.follow-edit-row .follow-edit-text{font-size:16px;min-height:35px}.follow-edit-row{grid-template-columns:22px minmax(0,1fr) 28px}.follow-edit-row .follow-edit-delete{width:28px;min-height:30px}}\n\n.follow-editor-actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px;padding-top:8px;margin-top:8px;border-top:1px solid var(--c-line)}\n.follow-editor-actions .btn{min-height:32px;font-size:12px}\n.follow-preview{margin:7px 0 2px;padding:6px 7px;background:var(--c-subtle);border:1px solid var(--c-line);border-radius:clamp(4px,var(--c-radius),9px)}\n.follow-preview>p{margin:0 0 4px!important;color:var(--c-accent-text)!important;font-size:11px!important;font-weight:720}\n.follow-preview-list{margin:0;padding:0;list-style:none;display:grid;gap:3px}\n.follow-preview-item{display:flex;align-items:baseline;gap:6px;color:var(--c-ink);font-size:12px;line-height:1.35;overflow-wrap:anywhere}\n.follow-preview-item.is-done{color:var(--c-muted)}\n.follow-preview-item.is-done .follow-preview-text{text-decoration:line-through}\n.follow-preview-mark{flex:none;width:12px;color:var(--c-accent-text);font-weight:780}\n.follow-preview-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}\n.hovercard .full-title{display:block;color:var(--c-ink);overflow-wrap:anywhere}\n";
const template=document.createElement('template'); template.innerHTML="<div class=\"shell calendar-shell\">\n<div class=\"hero\"><div><div class=\"eyebrow\">Работа команды · 2026/27</div><h2>Календарь команды</h2><p>Модули, сроки и встречи в одном месте.</p><p class=\"storage-info\" role=\"note\">Личные задачи и вложения остаются в браузере. Общие события видят участники и наставник.</p></div><button class=\"btn primary\" id=\"new-event\">＋ Событие</button></div>\n<p class=\"notice\" id=\"notice\" role=\"status\" hidden></p>\n<section class=\"roadmap\" aria-labelledby=\"roadmap-title\"><div class=\"road-head\"><div><div class=\"eyebrow\">Сентябрь 2026 — май 2027</div><h2 id=\"roadmap-title\">Лента программы</h2></div><div class=\"road-actions\"><span class=\"road-help\">Нажми на ленту, чтобы открыть чек-лист</span><button class=\"btn\" id=\"new-module\">＋ Модуль</button></div></div><div class=\"track-axis\" aria-hidden=\"true\"><span>Модуль</span><div class=\"track-months\" id=\"track-months\"></div><span>Даты</span><span></span></div><nav id=\"months\" class=\"tracks ribbons\" aria-label=\"Ленты программы\"></nav><details class=\"source\"><summary>Фото исходной схемы</summary><img src=\"avatar.svg\" alt=\"Исходный слайд: модули программы и контрольные точки\"></details></section>\n<div class=\"layout\"><section class=\"calendar\" aria-labelledby=\"month-title\"><div class=\"cal-head\"><h2 id=\"month-title\"></h2><div class=\"nav\"><button class=\"btn\" id=\"prev\" aria-label=\"Предыдущий месяц\">‹</button><button class=\"btn\" id=\"today\">Сегодня</button><select class=\"btn jump\" id=\"month-jump\" aria-label=\"Перейти к месяцу\"></select><button class=\"btn\" id=\"next\" aria-label=\"Следующий месяц\">›</button></div></div>\n<div class=\"weekdays\" aria-hidden=\"true\"><span>Пн</span><span>Вт</span><span>Ср</span><span>Чт</span><span>Пт</span><span>Сб</span><span>Вс</span></div><div class=\"grid\" id=\"grid\"></div><div class=\"cal-legend\" aria-label=\"Цвета ячеек\"><span><i class=\"sw st-planned\"></i> Запланировано</span><span><i class=\"sw st-past\"></i> Прошло без итогов</span><span><i class=\"sw st-files\"></i> Есть материалы</span><span><i class=\"sw st-actions\"></i> Есть задачи</span><span><i class=\"sw st-both\"></i> Материалы и задачи</span></div></section>\n<aside class=\"aside\" aria-label=\"Выбранный день\"><div><div class=\"eyebrow aside-kicker\">Выбранный день</div><h2 id=\"day-title\"></h2><div id=\"day-detail\"></div><button class=\"btn\" id=\"day-add\">＋ Добавить на эту дату</button></div><hr><div><h2>Модуль на эту дату</h2><div id=\"day-module\"></div></div></aside></div>\n<footer>Ваши события, задачи и файлы сохраняются только в этом браузере. Другие участники и наставник их не увидят.</footer>\n</div><section class=\"follow-pop\" id=\"cell-followups\" role=\"dialog\" aria-label=\"Задачи по итогам событий выбранной даты\" hidden></section><div class=\"hovercard\" id=\"hovercard\" role=\"tooltip\" hidden></div>\n<dialog id=\"dialog\" aria-labelledby=\"form-title\"><form class=\"editor\" id=\"form\"><div class=\"eyebrow\">Календарь команды</div><h2 id=\"form-title\"></h2><div id=\"fields\"></div><p id=\"error\" class=\"error\" role=\"alert\" hidden></p><div class=\"actions\"><button type=\"button\" class=\"btn subtle danger\" id=\"delete\">Удалить</button><button type=\"button\" class=\"btn\" id=\"cancel\">Отмена</button><button class=\"btn primary\" type=\"submit\">Сохранить</button></div></form></dialog>";
root.append(style,template.content.cloneNode(true));
{
 const sheet=document.createElement('style');sheet.textContent=`
 #months{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(min(134px,100%),1fr))!important;gap:8px!important;overflow:visible!important}
 #months .ribbon-row{display:contents!important}
 #months .ribbon-body{grid-column:1/-1;order:2;padding:18px;border-radius:20px}
 #months button.track{display:flex!important;flex-direction:column;align-items:flex-start!important;justify-content:space-between;gap:9px!important;min-width:0!important;height:auto!important;padding:12px!important;border-radius:16px!important;text-align:left;white-space:normal}
 #months .track-heading,#months .track-name{white-space:normal!important;display:block!important;line-height:1.26;overflow-wrap:anywhere;font-size:14px}
 #months .track-side{display:flex!important;flex-wrap:wrap;gap:5px;font-size:11px}
 #months .track-lane,#months .track-dates,.track-axis{display:none!important}
 #months .track[aria-expanded=true]{box-shadow:inset 0 0 0 2px #9282f3}
 #months button.track[data-phase=current]{background:#ded8ff!important;color:#221f47!important}
 #months .track[data-phase=current] .track-number{background:#fff!important} #months button.track[data-phase=current] *{color:#221f47!important}
 .task-line{border-radius:11px;padding:10px;display:flex;gap:10px}
 input[type=checkbox]{accent-color:#725bd6;width:18px;height:18px;flex-shrink:0}
 .task-line.is-done{background:#60ceaa1a}
 `;root.append(sheet);
}
if(mentor){const extra=document.createElement('style');extra.textContent='.mentor-day-add{color:var(--c-ink,var(--ink,#211832));cursor:pointer}.mentor-action-row{display:block;margin:10px 0}.mentor-action-row .follow-caption{margin:4px 0 0}.mentor-publish-hint{margin:6px 0 0}.mentor-shared-file{display:grid;gap:4px}';root.append(extra);}
const syncSkin=()=>{host.dataset.skin=document.documentElement.dataset.style||'unicorn';};
syncSkin(); new MutationObserver(syncSkin).observe(document.documentElement,{attributes:true,attributeFilter:['data-style']});

'use strict';
const $=s=>root.querySelector(s), storageId=host.dataset.storage, key='srt-team-calendar.v1:'+storageId;
const seed={events:[],modules:[{"id":"m1","n":1,"title":"Отгруппление и самоопределение в темы","note":"Модель программы · Схема эффективной группы · Бизнес как система","checkpoint":"02.10 · Самоопределение группы в тему","point":"2026-10-02"},{"id":"m2","n":2,"title":"Контекст ведения бизнеса","note":"Представление о ситуации · Норма и культура · СРТ, отрасль и рынок · Институты регулирования · Макроэкономика","checkpoint":"16.11 · Положение дел, ситуация бизнеса (EV)","point":"2026-11-16"},{"id":"m3","n":3,"title":"Устройство бизнеса и системы управления","note":"Бизнес как система деятельности · Бизнес-модель · Операционная и организационная модели · Модель управления","checkpoint":"16.02 · Тема₁","point":"2027-02-16"},{"id":"m4","n":4,"title":"Ситуация будущего","note":"Ситуация будущего · Шаг развития · Е / И-траектории · Проблематизация ситуации","checkpoint":"10.03 · Проблематизация темы₁","point":"2027-03-10"},{"id":"m5","n":5,"title":"Тематизация (разворот)","note":"Замысел и тема как результат самоопределения группы · Позиция группы · Замысел и ставка · Менеджерский / внутренний проект","checkpoint":"12.04 · Тема₂ (MEV)","point":"2027-04-12"},{"id":"m6","n":6,"title":"Проект развития","note":"Проект перехода · Архитектура проекта · Оргпроект и целевая СРТ · Проектная гипотеза и пробное действие","checkpoint":"24.04 · Предсогласование","point":"2027-04-24"},{"id":"m7","n":7,"title":"Итоговая сборка","note":"Полная сборка проекта · Субъект реализации · Оценка готовности к запуску · Передача проекта в бизнес","checkpoint":"17–18.05 · Итоговый доклад","point":"2027-05-17"}]};

const types={deadline:'Дедлайн',meeting:'Встреча',material:'Материал',checkpoint:'Контрольная точка',other:'Событие'};
let selection, view, current=null, openModule=null, data;
try{const saved=localStorage.getItem(key);data=saved?JSON.parse(saved):null;if(!Array.isArray(data?.events)||!Array.isArray(data?.modules))data=null;}catch{data=null;}
if(!data)data=JSON.parse(JSON.stringify(seed));
if(!data.programV2){for(const x of seed.modules)if(!data.modules.some(m=>m.id===x.id))data.modules.push(x);for(const x of seed.events.filter(e=>e.type==='checkpoint'))if(!data.events.some(e=>e.id===x.id))data.events.push(x);data.programV2=true;}
for(const x of data.modules){const source=seed.modules.find(m=>m.id===x.id);if(source){x.point=source.point;delete x.from;delete x.to;}}
const confirmedDates=[["2026-09-18","2026-10-02"],["2026-10-02","2026-11-16"],["2026-11-16","2027-02-16"],["2027-02-16","2027-03-10"],["2027-03-10","2027-04-12"],["2027-04-12","2027-04-24"],["2027-04-24","2027-05-18","2027-05-17"]];
if(!data.confirmedProgramDates){
 for(const x of data.modules){if(!x.n)continue;const [startDate,endDate,endAlt]=confirmedDates[x.n-1];Object.assign(x,{startDate,endDate,endAlt:endAlt??''});}
 data.confirmedProgramDates=true;
}
const programTasks=[["Модель программы","Схема эффективной группы: контур управления и контур «делания»","Бизнес как система"],["Представление о ситуации","Норма / культура","СРТ — отрасль — рынок","Институты регулирования","Макроэкономика"],["Бизнес как система деятельности","Бизнес-модель компании","Операционная модель компании / организационная модель","Модель управления"],["Ситуация будущего","Шаг развития","Е / И-траектории","Проблематизация ситуации"],["Замысел и тема как результат самоопределения группы","Позиция группы","Замысел и ставка","Менеджерский / внутренний проект"],["Проект перехода","Архитектура проекта","Оргпроект / целевая СРТ","Проектная гипотеза / пробное действие"],["Полносборка проекта","Субъект реализации","Оценка готовности к запуску","Передача проекта в бизнес"]];
for(const m of data.modules)if(!Array.isArray(m.tasks))m.tasks=(programTasks[m.n-1]??[]).map((text,i)=>({id:m.id+'-program-'+i,text,done:false,program:true}));

for(const e of data.events){e.files??=[];e.followups??=[];}
const date=(y,m,d)=>new Date(y,m,d,12), pad=n=>String(n).padStart(2,'0'), iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const asDate=s=>{const [y,m,d]=s.split('-').map(Number);return date(y,m-1,d);};
const fmt=(d,o)=>new Intl.DateTimeFormat('ru-RU',o).format(d);
const monthName=d=>fmt(d,{month:'long'}), cap=s=>s[0].toUpperCase()+s.slice(1);
const monthID=d=>iso(d).slice(0,7);
const todayIso=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Moscow',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return p.year+'-'+p.month+'-'+p.day;};
selection=todayIso(); view=asDate(selection.slice(0,7)+'-01');
const uid=()=>globalThis.crypto?.randomUUID?.()??Date.now().toString(36)+Math.random().toString(36).slice(2);
function node(tag,cls,label){const n=document.createElement(tag);if(cls)n.className=cls;if(label!==undefined)n.textContent=label;return n;}
function button(cls,label,fn){const b=node('button',cls,label);b.type='button';b.addEventListener('click',fn);return b;}
function save(){try{localStorage.setItem(key,JSON.stringify(data));return true;}catch{return false;}}
let timer;function announce(msg){const n=$('#notice');n.textContent=msg;n.hidden=false;clearTimeout(timer);timer=setTimeout(()=>{n.hidden=true;},4500);}
function monthStep(n){const moved=date(view.getFullYear(),view.getMonth()+n,1);go(moved);}
function go(d,pick){view=date(d.getFullYear(),d.getMonth(),1);selection=pick??(todayIso().slice(0,7)===monthID(view)?todayIso():iso(view));render();}
function choose(s,focus=false,showMobile=false){if(s.slice(0,7)!==monthID(view))go(asDate(s),s);else{selection=s;render();}if(focus)$('#day-'+s)?.focus({preventScroll:true});if(showMobile&&matchMedia('(hover: none)').matches)$('#day-title').scrollIntoView({block:'nearest',behavior:'smooth'});}
const stateLabels={planned:'Запланировано',past:'Прошло без итогов',files:'Есть материалы',actions:'Есть задачи',both:'Материалы и задачи'};
function dayState(s,es){
 if(!es.length)return '';
 const files=es.some(e=>(e.files??[]).length), tasks=es.some(e=>(e.followups??[]).length);
 return files&&tasks?'both':files?'files':tasks?'actions':s<todayIso()?'past':'planned';
}
const followPop=$('#cell-followups');let followAnchor=null, followDraft=null;
const followResize=new ResizeObserver(()=>{if(followAnchor&&!followPop.hidden)placeFollowups(followAnchor);});followResize.observe(followPop);
function closeFollowups(){followPop.hidden=true;followAnchor=null;followDraft=null;}
function placeFollowups(anchor){
 const r=anchor.closest('.cell')?.getBoundingClientRect()??anchor.getBoundingClientRect(),vw=document.documentElement.clientWidth,vh=document.documentElement.clientHeight;
 const w=Math.min(355,vw-20);followPop.style.width=w+'px';
 const h=followPop.offsetHeight, below=r.bottom+5, above=r.top-h-5;
 followPop.style.left=Math.max(10,Math.min(r.left,vw-w-10))+'px';
 followPop.style.top=Math.max(10,Math.min(vh-h-10,below+h<=vh-10?below:above>10?above:below))+'px';
}

function followLabel(event){
 const n=(event.followups??[]).length;
 return 'Задачи по итогам'+(n?' · '+n:'');
}
function makeFollowChecklist(items,{onChange=()=>{},inDialog=false}={}){
 const group=node('div','follow-editor');
 const title=node('p','follow-editor-title','Чек-лист');
 const hint=node('p','follow-editor-hint',inDialog?'Заполни нужные строки. Чек-лист сохранится вместе с событием.':'Заполни пункты и нажми «Сохранить», чтобы чек-лист появился в подсказке.');
 const list=node('div','follow-editor-list');list.setAttribute('role','group');list.setAttribute('aria-label','Чек-лист задач');
 const add=button('btn follow-edit-add','＋ Ещё строка',()=>makeRow().focus({preventScroll:true}));
 group.append(title,hint,list,add);
 function makeRow(initial=null){
   let task=initial;
   const row=node('div','follow-edit-row'), check=node('input','follow-edit-check'), input=node('input','follow-edit-text');
   check.type='checkbox';input.type='text';input.maxLength=180;input.placeholder='Что нужно сделать?';
   input.value=task?.text??'';
   const del=button('btn mini-danger follow-edit-delete','×',()=>{
     const focus=row.nextElementSibling?.querySelector('.follow-edit-text')||row.previousElementSibling?.querySelector('.follow-edit-text');
     if(task){const i=items.indexOf(task);if(i!==-1)items.splice(i,1);onChange();}
     row.remove();if(!list.childElementCount)makeRow().focus({preventScroll:true});else focus?.focus({preventScroll:true});
     relabel();
   });
   function draw(){
     const done=!!task?.done;
     row.classList.toggle('is-done',done);
     check.checked=done;check.disabled=!task||!input.value.trim();
     check.setAttribute('aria-label',task?(done?'Снять отметку: ':'Отметить выполненной: ')+task.text:'Отметить выполнение пустого пункта');
     del.hidden=!task;
     if(task)del.setAttribute('aria-label','Удалить задачу: '+task.text);
   }
   function commit(){
     const value=input.value.trim();
     if(!value){draw();return;}
     if(!task){task={id:uid(),text:value,done:false};items.push(task);onChange();}
     else if(task.text!==value){task.text=value;onChange();}
     draw();
   }
   input.addEventListener('input',e=>{if(!e.isComposing)commit();});
   input.addEventListener('compositionend',commit);
   input.addEventListener('blur',()=>{commit();input.value=task?.text??'';draw();});
   input.addEventListener('keydown',e=>{
     if(e.key!=='Enter'||e.isComposing)return;
     e.preventDefault();commit();
     if(input.value.trim())(row.nextElementSibling?.querySelector('.follow-edit-text')||makeRow()).focus({preventScroll:true});
   });
   check.addEventListener('change',()=>{if(task){task.done=check.checked;onChange();draw();}});
   row.append(check,input,del);list.append(row);draw();relabel();return input;
 }
 function relabel(){[...list.querySelectorAll('.follow-edit-text')].forEach((input,i)=>input.setAttribute('aria-label','Задача '+(i+1)));}
 for(const task of [...items])makeRow(task);
 for(let i=0;i<(items.length?1:3);i++)makeRow();
 return group;
}
function openFollowups(day,anchor,eventId,fromPicker=false){
 hideHover();const es=eventsAt(day).filter(e=>!e.shared);if(!es.length)return;
 if(!fromPicker||followDraft?.day!==day)followDraft={day,changes:new Map(),dirty:new Set()};
 const draft=followDraft;
 followAnchor=anchor;followPop.hidden=false;followPop.replaceChildren();
 const head=node('div','follow-head'), label=node('h3','','Задачи по итогам · '+fmt(asDate(day),{day:'numeric',month:'long'}));
 const close=button('btn','×',()=>{closeFollowups();anchor.focus({preventScroll:true});});close.setAttribute('aria-label','Закрыть задачи');head.append(label,close);followPop.append(head);
 let event=es.find(e=>e.id===eventId)??es[0];
 if(es.length>1){
  const select=node('select','follow-select');select.setAttribute('aria-label','Выбрать событие');
  for(const item of es){const o=node('option','',item.title);o.value=item.id;select.append(o);}select.value=event.id;
  select.addEventListener('change',()=>openFollowups(day,anchor,select.value,true));followPop.append(select);
 }else followPop.append(node('p','follow-caption',event.title));

 if(!draft.changes.has(event.id))draft.changes.set(event.id,(event.followups??[]).map(task=>({...task})));
 const list=makeFollowChecklist(draft.changes.get(event.id),{onChange:()=>{draft.dirty.add(event.id);saveBtn.disabled=false;}});
 const actions=node('div','follow-editor-actions');
 const cancel=button('btn','Отмена',()=>{closeFollowups();anchor.focus({preventScroll:true});});
 const saveBtn=button('btn primary','Сохранить',()=>{
   const previous=[];
   for(const e of es)if(draft.dirty.has(e.id)){previous.push([e,e.followups]);e.followups=draft.changes.get(e.id);}
   if(!save()){for(const [e,tasks] of previous)e.followups=tasks;announce('Не удалось сохранить чек-лист. Проверь хранилище браузера.');return;}
   closeFollowups();render();$('#follow-'+day)?.focus({preventScroll:true});announce('Чек-лист сохранён.');
 });
 saveBtn.disabled=draft.dirty.size===0;
 actions.append(cancel,saveBtn);followPop.append(list,actions);placeFollowups(anchor);
 const focus=fromPicker?followPop.querySelector('.follow-select'):Array.from(list.querySelectorAll('.follow-edit-text')).find(input=>!input.value);
 focus?.focus({preventScroll:true});
}
document.addEventListener('pointerdown',e=>{if(!followPop.hidden&&!e.composedPath().includes(followPop)&&!(followAnchor&&e.composedPath().includes(followAnchor)))closeFollowups();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!followPop.hidden){const a=followAnchor;closeFollowups();a?.focus({preventScroll:true});}});
window.addEventListener('resize',()=>{if(followAnchor)placeFollowups(followAnchor);});
window.addEventListener('scroll',e=>{if(followAnchor&&!e.composedPath().includes(followPop))closeFollowups();},true);
let filesDb;
function openFilesDb(){
 if(!filesDb)filesDb=new Promise((resolve,reject)=>{
  if(!globalThis.indexedDB){reject(new Error('Хранилище файлов недоступно'));return;}
  const rq=indexedDB.open('srt-team-calendar-materials:'+storageId,1);
  rq.onupgradeneeded=()=>{if(!rq.result.objectStoreNames.contains('files'))rq.result.createObjectStore('files');};
  rq.onsuccess=()=>resolve(rq.result);rq.onerror=()=>reject(rq.error);rq.onblocked=()=>reject(new Error('Хранилище заблокировано'));
 }).catch(e=>{filesDb=null;throw e;});
 return filesDb;
}
async function blobRequest(method,id,value){
 const db=await openFilesDb();return new Promise((ok,no)=>{
  const tx=db.transaction('files',method==='get'?'readonly':'readwrite');const store=tx.objectStore('files');
  const rq=method==='put'?store.put(value,id):store[method](id);
  tx.oncomplete=()=>ok(rq.result);tx.onerror=()=>no(tx.error??rq.error);tx.onabort=()=>no(tx.error??rq.error);
 });
}
async function downloadMaterial(f){
 try{
  const saved=await blobRequest('get',f.id);if(!saved){announce('Этот файл не найден в хранилище этого браузера.');return;}
  const blob=saved instanceof Blob?saved:new Blob([saved.bytes],{type:saved.type||'application/octet-stream'});
  const url=URL.createObjectURL(blob), a=node('a');a.href=url;a.download=f.name;root.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
 }catch{announce('Не удалось открыть хранилище материалов.');}
}
function materialsPanel(event){
 const wrap=node('section','material-panel');
 wrap.append(node('h4','','Материалы'));
 for(const f of event.files??[]){
  const row=node('div','material-row'), dl=button('file-download',f.name,()=>downloadMaterial(f));
  dl.title='Скачать '+f.name;
  const del=button('btn mini-danger','×',async()=>{if(!confirm('Убрать этот файл из события?'))return;try{await blobRequest('delete',f.id);event.files=event.files.filter(x=>x.id!==f.id);stored('Материал удалён.');render();}catch{announce('Файл не удалён: хранилище недоступно.');}});
  del.setAttribute('aria-label','Убрать '+f.name);row.append(dl,del);wrap.append(row);
 }
 const input=node('input');input.type='file';input.multiple=true;input.className='file-input';input.setAttribute('aria-label','Прикрепить материалы');
 const upload=node('label','btn file-label','＋ Файлы');upload.append(input);wrap.append(upload);
 input.addEventListener('change',async()=>{
  const selected=Array.from(input.files??[]);if(!selected.length)return;
  input.disabled=true;let n=0,large=0,failed=0;
  for(const file of selected){
   if(file.size>20*1024*1024){large++;continue;}
   const id=uid();
   try{
     try{await blobRequest('put',id,file);}catch(error){
       if(!['UnknownError','DataCloneError'].includes(error?.name))throw error;
       await blobRequest('put',id,{bytes:await file.arrayBuffer(),type:file.type});
     }
     event.files??=[];event.files.push({id,name:file.name,size:file.size});n++;
   }
   catch{failed++;}
  }
  if(n&&!save()){
   const unsaved=event.files.splice(event.files.length-n,n);for(const f of unsaved)blobRequest('delete',f.id).catch(()=>{});
   failed+=n;n=0;
  }
  const msg=[n?'Прикреплено: '+n+'.':'',large?'Больше 20 МБ: '+large+'.':'',failed?'Не сохранено: '+failed+'. Проверь, разрешено ли браузеру локальное хранилище.':''].filter(Boolean).join(' ');
  announce(msg);render();
 });
 const q=button('btn event-followups-button',followLabel(event),()=>{const a=$('#follow-'+event.date);if(a)openFollowups(event.date,a,event.id);});q.dataset.eventId=event.id;
 wrap.append(q);return wrap;
}

let shared=[], sharedRead=0, sharedClock=0;
const endpoint='/mentor-workspace';
const sortEvents=(a,b)=>(a.time||'').localeCompare(b.time||'')||a.title.localeCompare(b.title,'ru');
const sameTitle=(a,b)=>a.trim().toLocaleLowerCase('ru')===b.trim().toLocaleLowerCase('ru');
const eventsAt=s=>{
 const locals=data.events.filter(e=>e.date===s);
 const extra=shared.filter(e=>e.date===s&&!locals.some(l=>l.id===e.local_id||(sameTitle(l.title,e.title)&&(!l.time||!e.time||l.time===e.time))));
 return [...locals,...extra].sort(sortEvents);
};
function toShared(e){
 if(!e||typeof e.id!=='string'||typeof e.title!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(e.date||''))return null;
 const kind=['meeting','invite','event'].includes(e.kind)?e.kind:'event';
 return {...e,time:typeof e.time==='string'?e.time:'',note:typeof e.note==='string'?e.note:'',kind,type:kind==='meeting'?'meeting':kind==='invite'?'other':types[e.type||'']?e.type:'other',files:Array.isArray(e.files)?e.files:[],links:Array.isArray(e.links)?e.links:[],followups:[],shared:true};
}
async function callWorkspace(url,options={}){
 const res=await demoRequest(url,{credentials:'same-origin',cache:'no-store',...options});
 const body=await res.json().catch(()=>({}));
 if(!res.ok)throw new Error(typeof body.error==='string'&&/[а-яё]/i.test(body.error)?body.error:
  res.status===403||res.status===401?'Нужно снова войти в кабинет.':res.status===413?'Материалы слишком большие.':'Общий календарь сейчас недоступен. Попробуйте ещё раз.');
 return body;
}
async function refreshShared(force=false){
 if(!force&&Date.now()-sharedRead<10000)return;
 const seq=++sharedClock;sharedRead=Date.now();
 try {
  const d=await callWorkspace(endpoint);if(seq!==sharedClock)return;
  if(!Array.isArray(d.events))throw new Error('Нет событий в ответе календаря.');
  const next=d.events.map(toShared).filter(Boolean);
  if(followDraft||$('.task-entry:not([hidden])'))return;
  if(JSON.stringify(shared)!==JSON.stringify(next)){shared=next;render();}
 }catch{if(mentor&&seq===sharedClock)announce('Не удалось обновить общие события. Попробуйте открыть расписание ещё раз.');}
}
function patchShared(entry,id){
 ++sharedClock;sharedRead=Date.now();shared=shared.filter(e=>e.id!==id&&e.id!==entry?.id);
 if(entry)shared.push(entry);
}
function sharedDetails(event){
 const wrap=node('section','material-panel');
 for(const item of [...event.files,...event.links]){
  let url;try{url=new URL(item.url,location.origin);}catch{continue;}
  const file=event.files.includes(item);
  if(file?(url.origin!==location.origin||!url.pathname.startsWith('/mentor-workspace/')):(url.protocol!=='https:'||url.username||url.password))continue;
  const row=node('div','material-row'),a=node('a','file-download',item.name||item.label||url.hostname);a.href=url.href;
  if(file)a.download='';else{a.target='_blank';a.rel='noopener noreferrer';}row.append(a);wrap.append(row);
 }
 if(wrap.childElementCount)wrap.prepend(node('h4','','Материалы'));
 return wrap;
}
function showMentorActions(day,anchor){
 hideHover();followAnchor=anchor;followPop.hidden=false;followPop.replaceChildren();
 const head=node('div','follow-head'), label=node('h3','','Добавить · '+fmt(asDate(day),{day:'numeric',month:'long'}));
 const close=button('btn','×',()=>{closeFollowups();anchor.focus({preventScroll:true});});close.setAttribute('aria-label','Закрыть меню даты');
 head.append(label,close);followPop.append(head);
 for(const [kind,title,detail] of [['meeting','Предложить встречу группе','Группа получит уведомление в Telegram.'],['invite','Пригласить группу на мероприятие','Группа получит уведомление в Telegram.'],['event','Добавить общее событие','Бот уведомит группу в Telegram.']]){
  const row=node('div','material-row mentor-action-row'), b=button('btn',title,()=>{closeFollowups();edit('event',null,kind);});
  row.append(b,node('p','follow-caption',detail));followPop.append(row);
 }
 followPop.append(button('btn','Личная запись · без уведомления',()=>{closeFollowups();edit('event',null,'private')}));
 placeFollowups(anchor);followPop.querySelector('.mentor-action-row button')?.focus({preventScroll:true});
}
let hoverTimer, hoverSource=null;
const hoverCard=$('#hovercard');
function hideHover(){clearTimeout(hoverTimer);hoverCard.hidden=true;hoverSource?.removeAttribute('aria-describedby');hoverSource=null;}
function laterHide(){clearTimeout(hoverTimer);hoverTimer=setTimeout(hideHover,170);}
function followPreview(e){
 const tasks=(e.followups??[]).filter(t=>typeof t.text==='string'&&t.text.trim());
 if(!tasks.length)return null;
 const n=tasks.filter(t=>t.done).length;
 const block=node('div','follow-preview');
 block.append(node('p','','Чек-лист · '+n+'/'+tasks.length));
 const list=node('ul','follow-preview-list');list.setAttribute('role','list');
 for(const task of tasks){
   const item=node('li','follow-preview-item'+(task.done?' is-done':''));
   const mark=node('span','follow-preview-mark',task.done?'✓':'○');mark.setAttribute('aria-hidden','true');
   item.append(mark,node('span','follow-preview-sr',task.done?'Выполнено: ':'Не выполнено: '),node('span','follow-preview-text',task.text));
   list.append(item);
 }
 block.append(list);return block;
}
function eventDetails(e){
 const card=node('div','event-card');card.append(node('span','label '+e.type,(types[e.type]||types.other)+(e.time?' · '+e.time+' МСК':'')),node('strong','full-title',e.title));if(e.note)card.append(node('p','',e.note));const preview=followPreview(e);if(preview)card.append(preview);return card;
}
function showHover(anchor,s,events,source=anchor.querySelector('.day')??anchor){
 if(!followPop.hidden)return;
 clearTimeout(hoverTimer);if(hoverSource!==source)hoverSource?.removeAttribute('aria-describedby');hoverSource=source;hoverSource.setAttribute('aria-describedby','hovercard');
 hoverCard.replaceChildren(node('h3','',cap(fmt(asDate(s),{weekday:'short',day:'numeric',month:'long'}))),...events.map(eventDetails));hoverCard.hidden=false;
 const r=anchor.getBoundingClientRect(), vw=document.documentElement.clientWidth, vh=document.documentElement.clientHeight;
 const w=Math.min(350,vw-24);hoverCard.style.width=w+'px';
 const left=Math.max(12,Math.min(r.left,vw-w-12)), h=hoverCard.offsetHeight;
 let top=r.bottom+5;if(top+h>vh-12&&r.top>h+12)top=r.top-h-5;top=Math.max(12,Math.min(top,vh-h-12));
 hoverCard.style.left=left+'px';hoverCard.style.top=top+'px';
}
hoverCard.addEventListener('mouseenter',()=>clearTimeout(hoverTimer));
hoverCard.addEventListener('mouseleave',laterHide);
window.addEventListener('resize',hideHover);
window.addEventListener('scroll',ev=>{if(!ev.composedPath().includes(hoverCard))hideHover();},true);
document.addEventListener('keydown',ev=>{if(ev.key==='Escape')hideHover();});
const shownStarts=['2026-09-18','2026-10-02','2026-11-16','2027-02-16','2027-03-10','2027-04-12','2027-04-24'];
function startFor(m){return m.point?(m.startDate||shownStarts[m.n-1]||''):m.from;}
function modulesAt(s){
 const track=data.modules.filter(x=>x.n&&x.point).sort((a,b)=>a.n-b.n);
 const explicit=track.filter(x=>startFor(x)&&x.endDate&&startFor(x)<=s&&s<=x.endDate);
 const estimated=track.filter(x=>!(startFor(x)&&x.endDate)).filter(x=>s>=startFor(x)&&(x.n===7?s<='2027-05-18':s<x.point));
 const official=explicit.length?[explicit.sort((a,b)=>startFor(b).localeCompare(startFor(a))||b.n-a.n)[0]]:estimated;
 return [...official,...data.modules.filter(x=>!x.point&&x.from<=s&&s<=x.to)];
}
function progressText(m){const ts=m.tasks??[];return ts.length?ts.filter(t=>t.done).length+' из '+ts.length+' выполнено':'Нет задач';}
function ribbonProgress(m){const all=m.tasks??[];return all.length?all.filter(t=>t.done).length+'/'+all.length:'—';}
function datesText(m){const a=startFor(m),b=m.point?m.endDate:m.to;
 const dd=v=>v?(v.slice(8,10)+'.'+v.slice(5,7)+'.'+v.slice(2,4)):'—';
 const alt=m.endAlt;
 const finish=(alt&&b&&b!==alt)?(alt.slice(0,7)===b.slice(0,7)?alt.slice(8,10)+'/'+dd(b):dd(alt)+' или '+dd(b)):dd(b);
 return dd(a)+' – '+finish;}
function showModule(id,scroll=false){
 openModule=openModule===id&&!scroll?null:id;
 render();
 const b=$('#module-button-'+id);
 b?.focus({preventScroll:true});
 if(scroll)b?.scrollIntoView({block:'nearest',behavior:'smooth'});
}
function overview(){
 if(mentor)return;
 const m=modulesAt(todayIso())[0];
 document.dispatchEvent(new CustomEvent('srt:calendar-overview',{detail:{
  module:m&&{title:m.title,total:m.tasks.length,done:m.tasks.filter(t=>t.done).length},
  today:eventsAt(todayIso()).map(x=>x.title),days:[...data.events,...shared].map(x=>x.date),
  choose:key=>choose(key,true,true),open:()=>m&&showModule(m.id,true)
 }}));
}
document.addEventListener('srt:overview-request',overview);
function stored(msg){overview();if(!save())announce('Браузер не разрешил постоянное сохранение. Правка действует до закрытия страницы.');else if(msg)announce(msg);}
function renderRibbon(m){
 const row=node('div','ribbon-row'), shown=openModule===m.id;
 const b=button('track',undefined,()=>showModule(m.id));
 b.id='module-button-'+m.id;b.setAttribute('aria-expanded',String(shown));b.setAttribute('aria-controls','module-body-'+m.id);
 const active=modulesAt(selection).some(x=>x.id===m.id);if(active)b.dataset.active='true';const today=todayIso(),end=m.point?m.endDate:m.to;const passed=!!end&&end<today;const isCurrent=!passed&&modulesAt(today).some(x=>x.id===m.id);b.dataset.phase=passed?'past':isCurrent?'current':'future';if(passed)b.dataset.past='true';
 const heading=node('span','track-heading');heading.append(node('strong','track-name',m.title));
 const lane=node('span','track-lane');lane.setAttribute('aria-hidden','true');setLane(lane,m);const range=node('span','track-dates',datesText(m));
 const side=node('span','track-side'), progress=node('span','track-progress',ribbonProgress(m)), arrow=node('span','track-arrow',shown?'▴':'▾');
 arrow.setAttribute('aria-hidden','true');if(passed||isCurrent)side.append(node('span','track-past-label',passed?'Прошёл':'Сейчас'));side.append(progress,arrow);
 b.append(node('span','track-number',m.n?String(m.n).padStart(2,'0'):'＋'),heading,lane,range,side);row.append(b);
 const panel=node('section','ribbon-body');panel.id='module-body-'+m.id;panel.setAttribute('aria-labelledby',b.id);panel.hidden=!shown;row.append(panel);
 if(!shown)return row;
 const tools=node('div','module-tools');
 tools.append(node('span','module-point',datesText(m)+(m.checkpoint?' · '+m.checkpoint:'')));
 const acts=node('div','module-action');
 acts.append(button('btn','Изменить даты',()=>edit('module',m)));
 if(m.point)acts.append(button('btn','К точке в календаре',()=>choose(m.point,true,false)));
 tools.append(acts);panel.append(tools);
 panel.append(node('h3','module-list-title',m.tasks.some(x=>x.program)?'Задачи по умолчанию':'Задачи по модулю'));
 const list=node('div','task-list');panel.append(list);
 function drawTasks(){
  list.replaceChildren();
  if(!m.tasks?.length)list.append(node('p','module-point','Задач пока нет.'));
  let custom=false;
  for(const task of m.tasks??[]){
   if(!custom&&!task.program&&m.tasks.some(x=>x.program)){custom=true;list.append(node('h3','module-list-title','Мои задачи'));}
   const label=node('label','task-line'+(task.done?' is-done':'')), checkbox=node('input');checkbox.type='checkbox';checkbox.checked=task.done;
   const content=node('span','task-text',task.text);label.append(checkbox,content);list.append(label);
   checkbox.addEventListener('change',()=>{task.done=checkbox.checked;label.classList.toggle('is-done',task.done);progress.textContent=ribbonProgress(m);progress.setAttribute('aria-label',progressText(m));stored();renderDayModule();});
  }
 }
 drawTasks();
 if(m.n===6)panel.append(node('p','module-point photo-note','Последняя строка на фото закрыта; добавлены только читаемые пункты.'));
 const add=button('btn small-add','＋ Задача',()=>{form.hidden=false;add.hidden=true;input.focus();});
 const form=node('form','task-entry');form.hidden=true;
 const input=node('input');input.type='text';input.required=true;input.maxLength=180;input.placeholder='Название задачи';input.setAttribute('aria-label','Название новой задачи');
 const submit=node('button','btn primary','Добавить');submit.type='submit';
 const cancel=button('btn','Отмена',()=>{form.hidden=true;add.hidden=false;add.focus();});
 form.append(input,submit,cancel);form.addEventListener('submit',e=>{e.preventDefault();const title=input.value.trim();if(!title)return;m.tasks??=[];m.tasks.push({id:uid(),text:title,done:false,program:false});input.value='';form.hidden=true;add.hidden=false;drawTasks();progress.textContent=ribbonProgress(m);progress.setAttribute('aria-label',progressText(m));stored('Задача добавлена.');renderDayModule();add.focus();});panel.append(add,form);
 return row;
}
function renderDayModule(){
 const panel=$('#day-module');panel.replaceChildren();
 const records=modulesAt(selection);
 if(!records.length){panel.append(node('p','','На эту дату в ленте программы нет модуля.'));return;}
 for(const x of records){
  const card=node('div','date-module');
  if(x.n)card.append(node('div','eyebrow','Модуль '+x.n));
  card.append(node('h3','',x.title));
  card.append(node('p','module-range',datesText(x)));
  if(x.tasks?.length)card.append(node('p','module-progress',progressText(x)));
  card.append(button('btn','Открыть чек-лист',()=>showModule(x.id,true)));
  if(x.point){
   card.append(node('p','date-checkpoint','Контрольная точка: '+x.checkpoint));
   if(x.point!==selection)card.append(button('btn','К контрольной точке',()=>choose(x.point,true,false)));
  }
  panel.append(card);
 }
}
let scaleStart=0,scaleEnd=1,axisPositions=[],axisToday=null;
const utc=s=>s?Date.parse(s+'T00:00:00Z'):NaN;
const percent=ms=>100*(ms-scaleStart)/(scaleEnd-scaleStart);
function drawAxis(){
 const first=data.modules.map(startFor).filter(Boolean).sort()[0]||'2026-09-18';
 const last=data.modules.map(m=>m.point?(m.endDate||m.point):m.to).filter(Boolean).sort().at(-1)||'2027-05-18';
 const a=asDate(first), b=asDate(last);
 const lo=new Date(Date.UTC(a.getFullYear(),a.getMonth(),1)), hi=new Date(Date.UTC(b.getFullYear(),b.getMonth()+1,1));
 scaleStart=lo.getTime();scaleEnd=Math.max(hi.getTime(),scaleStart+86400000);
 const caption=$('#track-months');caption.replaceChildren();axisPositions=[];
 const monthCount=Math.max(1,(hi.getUTCFullYear()-lo.getUTCFullYear())*12+hi.getUTCMonth()-lo.getUTCMonth());
 const stride=Math.ceil(monthCount/10);
 for(let i=0;i<monthCount;i+=stride){
  const pos=percent(Date.UTC(lo.getUTCFullYear(),lo.getUTCMonth()+i,1));axisPositions.push(pos);
  const title=node('span','scale-label',fmt(date(lo.getUTCFullYear(),lo.getUTCMonth()+i,1),{month:'short'}).replace('.',''));
  title.style.left=pos+'%';caption.append(title);
 }
 const now=utc(todayIso());
 axisToday=now>=scaleStart&&now<scaleEnd?percent(now):null;
 if(axisToday!==null){
  const pin=node('span','scale-today-label','Сегодня');pin.title=fmt(asDate(todayIso()),{day:'numeric',month:'long'});pin.style.left='clamp(7%, '+axisToday+'%, 93%)';caption.append(pin);
 }
}
function setLane(lane,m){
 if(axisToday!==null){const marker=node('i','scale-today-mark');marker.style.left=axisToday+'%';lane.append(marker);}
 for(const pos of axisPositions){const mark=node('i','scale-mark');mark.style.left=pos+'%';lane.append(mark);}
 const start=utc(startFor(m)), end=utc(m.point?(m.endDate||m.point):m.to);
 if(!Number.isFinite(start)||!Number.isFinite(end))return;
 const bar=node('span','lane-fill');bar.style.left=Math.max(0,percent(start))+'%';bar.style.width=Math.max(1.4,Math.min(100,percent(end+86400000))-Math.max(0,percent(start)))+'%';lane.append(bar);
}

function render(){
  overview();
  hideHover();closeFollowups();
  drawAxis();
  const m=monthID(view), start=iso(view), end=iso(date(view.getFullYear(),view.getMonth()+1,0));
  const strip=$('#months');strip.replaceChildren();
  for(const x of [...data.modules].sort((a,b)=>(a.n??99)-(b.n??99)))strip.append(renderRibbon(x));
  const jump=$('#month-jump');jump.replaceChildren();
  const base=(view.getFullYear()===2026&&view.getMonth()<8)||view.getFullYear()<2026||view.getFullYear()>2027||(view.getFullYear()===2027&&view.getMonth()>7)?date(view.getFullYear(),0,1):date(2026,8,1);
  for(let i=0;i<12;i++){const d=date(base.getFullYear(),base.getMonth()+i,1), option=node('option','',cap(monthName(d))+' '+d.getFullYear());option.value=iso(d);jump.append(option);}
  jump.value=start;
  $('#month-title').textContent=cap(monthName(view))+' '+view.getFullYear();
  const grid=$('#grid');grid.replaceChildren();
  const first=(view.getDay()+6)%7, count=asDate(end).getDate(), cells=Math.ceil((first+count)/7)*7;
  for(let i=0;i<cells;i++){
    const d=date(view.getFullYear(),view.getMonth(),i-first+1), s=iso(d), events=eventsAt(s);
    const state=dayState(s,events);
    const cell=node('div','cell'+(state?' st-'+state:'')+(monthID(d)!==m?' outside':'')+(s===selection?' is-selected':'')+(s===todayIso()?' is-today':''));
    const b=button('day',undefined,()=>choose(s,true,true));b.id='day-'+s;b.setAttribute('aria-label',fmt(d,{dateStyle:'full'})+(events.length?', событий: '+events.length:''));b.setAttribute('aria-pressed',String(s===selection));if(state)b.setAttribute('aria-description',stateLabels[state]);if(s===todayIso())b.setAttribute('aria-current','date');b.append(node('span','',d.getDate()),node('b','','+'));cell.append(b);
    if(mentor||events.some(e=>!e.shared)){
     const quick=button('quick-follow'+(mentor?' mentor-day-add':''),'＋',()=>{
      if(selection!==s)choose(s);
      const next=$('#follow-'+s);if(!next)return;
      if(mentor)showMentorActions(s,next);else openFollowups(s,next);
     });
     quick.id='follow-'+s;quick.title=mentor?'Добавить событие на дату':'Добавить задачу по итогам';
     quick.setAttribute('aria-label',quick.title+' '+fmt(d,{day:'numeric',month:'long'}));cell.append(quick);
    }
    if(events.length){cell.addEventListener('mouseenter',()=>{if(matchMedia('(hover: hover)').matches)showHover(cell,s,events);});cell.addEventListener('mouseleave',laterHide);b.addEventListener('focus',()=>{if(b.matches(':focus-visible'))showHover(cell,s,events);});b.addEventListener('blur',laterHide);}
    for(const e of events.slice(0,2)){const eb=button('event '+e.type,(e.time?e.time+' ':'')+e.title,()=>{if(e.shared&&!(mentor&&e.editable)){choose(s,true,true);return;}selection=s;render();edit('event',e);});eb.setAttribute('aria-label',e.title+(e.date<todayIso()?' · Прошло':'')+(e.shared&&!(mentor&&e.editable)?' · Общее событие':' · Редактировать'));if(e.date<todayIso())eb.classList.add('event-past');eb.addEventListener('focus',()=>{if(eb.matches(':focus-visible'))showHover(cell,s,[e],eb);});eb.addEventListener('mouseenter',()=>{if(matchMedia('(hover: hover)').matches)showHover(cell,s,[e],eb);});eb.addEventListener('mouseleave',ev=>{if(matchMedia('(hover: hover)').matches&&ev.relatedTarget instanceof Node&&cell.contains(ev.relatedTarget))showHover(cell,s,events);else laterHide();});eb.addEventListener('blur',laterHide);cell.append(eb);}
    if(events.length>2){const mb=button('day more','Ещё '+(events.length-2),()=>choose(s));cell.append(mb);}
    grid.append(cell);
  }
  $('#day-title').textContent=cap(fmt(asDate(selection),{weekday:'short',day:'numeric',month:'long'}));
  const detail=$('#day-detail');detail.replaceChildren();const here=eventsAt(selection);
  if(!here.length)detail.append(node('p','','Событий нет.'));
  for(const e of here){const card=node('div','event-card detailed-event');card.append(node('span','label '+e.type,(types[e.type]||types.other)+(e.date<todayIso()?' · Прошло':'')+(e.time?' · '+e.time:'')),(e.shared&&!(mentor&&e.editable)?node('strong','full-title',e.title):button('event-title',e.title,()=>edit('event',e))));if(e.note)card.append(node('p','',e.note));const preview=followPreview(e);if(preview)card.append(preview);const materials=e.shared?sharedDetails(e):materialsPanel(e);if(materials.childElementCount)card.append(materials);detail.append(card);}
  renderDayModule();
  if(!mentor)notifyMentorBridge();
}
function notifyMentorBridge(){
 if(mentor)return;
 const events=eventsAt(selection).filter(e=>!e.shared).map(e=>({id:e.id,title:e.title,date:e.date,time:e.time||'',files:(e.files||[]).map(f=>({id:f.id,name:f.name,size:f.size}))}));
 const allowed=new Set(events.flatMap(e=>e.files.map(f=>f.id)));
 document.dispatchEvent(new CustomEvent('srt:mentor-calendar-day',{detail:{root,host:$('#day-detail'),selected:selection,events,readFile:async id=>{
  if(!allowed.has(id))return null;
  const saved=await blobRequest('get',id);
  return saved instanceof Blob?saved:saved?.bytes?new Blob([saved.bytes],{type:saved.type||'application/octet-stream'}):null;
 }}}));
}
document.addEventListener('srt:mentor-bridge-ready',notifyMentorBridge);
function field(name,title,type,value,opts={}){
  const lab=node('label','',title), f=node(type==='textarea'?'textarea':type==='select'?'select':'input');f.name=name;
  if(f.tagName==='INPUT')f.type=type;if(opts.required)f.required=true;if(opts.max)f.maxLength=opts.max;if(opts.placeholder)f.placeholder=opts.placeholder;
  if(type==='select')for(const [v,s] of Object.entries(types)){const opt=node('option','',s);opt.value=v;f.append(opt);}
  f.value=value??'';lab.append(f);return lab;
}
function edit(kind,item,publishKind=null){
  hideHover();closeFollowups();
  const isEvent=kind==='event', f=$('#fields');current={kind,item,followups:isEvent?(item?.followups??[]).map(task=>({...task})):null};
  current.publish=publishKind!=='private'&&mentor&&isEvent&&(!item||item.shared);
  current.publishKind=publishKind||item?.kind||'event';
  $('#form-title').textContent=item?(isEvent?'Изменить событие':'Изменить модуль'):
    !isEvent?'Новый модуль':current.publishKind==='meeting'?'Предложить встречу группе':current.publishKind==='invite'?'Пригласить группу на мероприятие':'Новое событие';
  $('#error').hidden=true;$('#delete').hidden=!item;f.replaceChildren();
  f.append(field('title','Название','text',item?.title,{required:true,max:120,placeholder:isEvent?'Например, передать материалы':'Название модуля'}));
  const pair=node('div','pair');
  if(isEvent){pair.append(field('date','Дата','date',item?.date??selection,{required:true}),field('time','Время · МСК','time',item?.time));f.append(pair);
   if(!current.publish)f.append(field('type','Тип','select',item?.type??'other'));
   f.append(field('note','Ссылка или комментарий','textarea',item?.note,{max:2000}));
   if(!current.publish)f.append(makeFollowChecklist(current.followups,{inDialog:true}));
   else{
    const label=node('label','mentor-shared-file','Добавить материалы (до 3 файлов, до 5 МБ каждый)'), files=node('input');files.type='file';files.multiple=true;files.name='files';
    files.accept='.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.odt,.ods,.odp,.jpg,.jpeg,.png,.webp,.txt,.csv,.zip';
    label.append(files);f.append(label);
    if(item?.files?.length)f.append(node('p','follow-caption','Прикреплённые ранее файлы сохранятся.'));
    f.append(node('p','follow-caption mentor-publish-hint',!item&&current.publishKind!=='event'?'Группа получит уведомление в Telegram после сохранения.':item?'Изменения появятся в общем календаре.':'Событие появится в общем календаре команды.'));
   }
  }
  else if(item?.point){pair.append(field('startDate','Дата начала','date',startFor(item),{required:true}),field('endDate','Дата конца','date',item.endDate,{required:true}));f.append(pair,field('endAlt','Другая возможная дата окончания','date',item.endAlt),node('p','module-point','Контрольная точка: '+item.checkpoint),field('note','Описание модуля','textarea',item.note,{max:2000}));}
  else{pair.append(field('from','Начало','date',item?.from??iso(view),{required:true}),field('to','Окончание','date',item?.to??iso(date(view.getFullYear(),view.getMonth()+1,0)),{required:true}));f.append(pair,field('note','Что нужно выполнить за модуль','textarea',item?.note,{max:2000}));}
  if(current.publish){
    const preview=node('div','r-preview');f.append(preview);
    const update=()=>{const v=Object.fromEntries(new FormData($('#form'))),label=item?'Наставник изменил событие':current.publishKind==='meeting'?'Наставник предложил встречу':current.publishKind==='invite'?'Наставник приглашает на мероприятие':'Наставник добавил событие';
      preview.textContent=['TELEGRAM · ЧАТ ГРУППЫ',label,v.title||'Название события',v.date.split('-').reverse().join('.')+(v.time?' · '+v.time+' МСК':''),'Ссылка на календарь'].join('\n')};
    f.oninput=update;update();
  }else f.oninput=null;
  $('#dialog').showModal();$('#fields input').focus();
}
function finish(msg){$('#dialog').close();render();if(!save())announce('Изменения видны, но браузер не разрешил сохранить их после закрытия файла.');else announce(msg);}
let publishing=false;
function busy(value){
 publishing=value;for(const x of $('#form').querySelectorAll('button'))x.disabled=value;
}
function shift(day){selection=day;const d=asDate(day);view=date(d.getFullYear(),d.getMonth(),1);}
$('#form').addEventListener('submit',async ev=>{
  ev.preventDefault();if(publishing||!current)return;
  const input=new FormData(ev.currentTarget),v=Object.fromEntries(input);v.title=v.title.trim();v.note=v.note.trim();const err=$('#error');
  if(!v.title||(current.kind==='module'&&((v.to&&v.from&&v.to<v.from)||(v.startDate&&v.endDate&&v.endDate<v.startDate)||(v.endAlt&&(v.endAlt<v.startDate||v.endAlt>v.endDate))))){err.textContent=!v.title?'Введите название.':'Проверь порядок дат: дополнительная дата окончания должна быть внутри диапазона.';err.hidden=false;return;}
  if(current.publish){
    const files=input.getAll('files').filter(f=>f instanceof File&&f.name&&f.size), remain=current.item?.files??[];
    if(remain.length+files.length>3||files.some(f=>f.size>5*1024*1024)){err.textContent='Допустимо не более 3 файлов, до 5 МБ каждый.';err.hidden=false;return;}
    current.id??=uid();
    const d=new FormData();
    for(const [k,value] of Object.entries({id:current.item?.id||current.id,date:v.date,time:v.time,title:v.title,note:v.note,kind:current.publishKind,retain:JSON.stringify(remain.map(x=>x.url)),links:JSON.stringify(current.item?.links??[])}))d.append(k,value||'');
    for(const f of files)d.append('files',f,f.name);
    busy(true);err.hidden=true;
    try{
     const result=await callWorkspace(endpoint+'/event',{method:'POST',body:d});
     const saved=toShared(result.event);if(!result.ok||!saved)throw new Error('Событие не было сохранено.');
     patchShared(saved,current.item?.id);shift(saved.date);$('#dialog').close();render();
     const message=result.notification==='sent'?'Событие сохранено. Группа уведомлена в Telegram.':
        result.notification==='not_sent'?'Событие сохранено, но уведомление в Telegram не отправлено.':
        'Событие сохранено в общем календаре.';
     announce(message);
     document.dispatchEvent(new Event('room-change'));
     if(result.notification==='not_sent'){
       const retry=node('p','follow-caption','Событие сохранено. Отправка не подтверждена. ');
       const send=button('btn','Повторить уведомление',async()=>{
         if(!confirm('Повторить уведомление в чате? Если прошлый запрос дошёл до Telegram, группа увидит повтор.'))return;
         send.disabled=true;
         try{const r=await callWorkspace(endpoint+'/notify?id='+saved.id,{method:'POST'});if(r.notification==='sent'){retry.remove();announce('Уведомление принято Telegram.')}else announce('Не удалось отправить уведомление.')}
         catch(ex){announce(ex.message)}finally{send.disabled=false}
       });retry.append(send);$('#day-detail').prepend(retry);
     }
    }catch(error){err.textContent=error.message;err.hidden=false;}finally{busy(false);}
    return;
  }
  const isEvent=current.kind==='event', key=isEvent?'events':'modules';const e={...current.item,id:current.item?.id??uid(),...v};if(isEvent){e.files??=[];e.followups=current.followups;}if(!isEvent){e.tasks??=[];openModule=e.id;}data[key]=data[key].filter(x=>x.id!==e.id);data[key].push(e);
  if(isEvent){selection=e.date;const d=asDate(e.date);view=date(d.getFullYear(),d.getMonth(),1);}finish(isEvent?'Событие сохранено.':'Модуль сохранён.');
});
$('#delete').onclick=async()=>{
 if(publishing||!current?.item||!confirm(current.item.shared?'Удалить событие из общего календаря?':'Удалить эту запись из календаря?'))return;
 if(current.item.shared){
   const id=current.item.id;busy(true);
   try{const r=await callWorkspace(endpoint+'/event/'+encodeURIComponent(id),{method:'DELETE'});if(!r.ok)throw new Error('Событие не было удалено.');patchShared(null,id);$('#dialog').close();render();document.dispatchEvent(new Event('room-change'));announce(r.notification==='not_sent'?'Событие удалено. Уведомление не подтверждено.':'Событие удалено из общего календаря.');}
   catch(error){const err=$('#error');err.textContent=error.message;err.hidden=false;}finally{busy(false);}
   return;
 }
 const key=current.kind==='event'?'events':'modules';if(key==='events')for(const f of current.item.files??[])blobRequest('delete',f.id).catch(()=>{});data[key]=data[key].filter(x=>x.id!==current.item.id);finish('Запись удалена.');
};
$('#cancel').onclick=()=>$('#dialog').close();
$('#new-event').onclick=$('#day-add').onclick=(ev)=>{
 if(mentor)showMentorActions(selection,ev.currentTarget);else edit('event');
};
$('#dialog').addEventListener('cancel',ev=>{if(publishing)ev.preventDefault();});
$('#new-module').onclick=()=>edit('module');
$('#month-jump').onchange=e=>go(asDate(e.target.value));
$('#prev').onclick=()=>monthStep(-1);$('#next').onclick=()=>monthStep(1);$('#today').onclick=()=>go(asDate(todayIso()),todayIso());
openModule=modulesAt(todayIso())[0]?.id||null;
render();

const isCalendar=()=>mentor?['#plan','#schedule','#calendar'].includes(location.hash):location.hash==='#calendar';
window.addEventListener('hashchange',()=>{if(!isCalendar()){hideHover();closeFollowups();if($('#dialog').open&&!publishing)$('#dialog').close();}else refreshShared();});
window.addEventListener('focus',()=>{if(isCalendar())refreshShared();});
document.addEventListener('srt:mentor-calendar-changed',()=>{if(!mentor)refreshShared(true);});
const showing=()=>isCalendar()||(!mentor&&location.hash==='#me');
if(mentor||showing())refreshShared(true);
function poll(){
 if(!document.hidden&&showing()&&!$('#dialog').open&&!followDraft&&!$('.task-entry:not([hidden])'))refreshShared();
}
setInterval(poll,60000);
window.addEventListener('hashchange',poll);
document.addEventListener('visibilitychange',poll);
host.addEventListener('room-day',e=>choose(e.detail,true,true));
const tone=document.createElement('style');tone.textContent=`
:host{--violet:#c12616;--deep:#202326;--soft:#eceff1;--paper:#f4f5f6;--ink:#202326;--c-ink:#202326;--c-old-ink:#202326;--muted:#555c61;--c-old-line:#d7dcde;display:block;background:#f4f5f6;color:#202326;border-radius:5px}
#months button.track[data-phase=current]{background:#ffe5de!important}
#months .track[aria-expanded=true]{box-shadow:inset 0 0 0 2px #cc2b19!important}
#months button.track,.panel,.event-card,.card{border-radius:6px!important}
input[type=checkbox]{accent-color:#bb2418!important}
.mentor-day-add{display:block!important;visibility:visible!important;opacity:1!important;color:#ac1d10!important;background:#fff!important}
.btn.primary,button.primary{background:#bf2414!important;color:white!important}
.r-preview{background:#f4f5f6;border-left:3px solid #c12616;padding:12px;font:14px/1.5 Arial;white-space:pre-line;color:#222;overflow-wrap:anywhere}
.mentor-action-row{margin:5px 0}.follow-caption{line-height:1.3}


:host{--c-accent:#be2616!important;--c-end:#555b61!important;--c-aux:#ab291c!important;--c-grad:#c62316!important;--c-surface:#fff!important;--c-field:#fff!important;--c-line:#d8dbdd!important;--c-muted:#5b6065!important;--c-soft:#eff1f2!important;--c-now:#ffeae3!important}
.roadmap:before{background:#ca2917!important}
#months .track-name{font-size:13px!important;hyphens:auto}
#months .ribbon-body,#months .ribbon-row button.track:not([data-phase=current]){background:#eef1f3!important}
#months .ribbon-row button.track:not([data-phase=current]) *{color:#33383c!important}
.mentor-day-add{min-width:18px!important;min-height:18px!important}

`;if(mentor)root.append(tone);
host.dataset.loaded='true';
})();
