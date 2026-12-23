'use strict';
(() => {
const $=id=>document.getElementById(id);
const icons={
  pause:'M7 5h3v14H7zM14 5h3v14h-3z',full:'M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5',shrink:'M8 4v5H3M16 4v5h5M3 15h5v5m8 0v-5h5',
  menu:'M3 6h18M3 12h18M3 18h18', close:'M6 6l12 12M18 6L6 18',
  search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5',
  qr:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM21 14v3M14 21h3M20 20h1v1h-1z',
  overview:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  auto:'M3 8V5a2 2 0 0 1 2-2h3m8 0h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3M2 12h5l3-5 4 10 3-5h5',
  manual:'M13 5a5 5 0 0 0-1 6L3.8 19.2a1.6 1.6 0 0 0 2.3 2.3l8-8A6 6 0 0 0 22 6l-4 4-4-4 3.7-3.7A6 6 0 0 0 13 5Z',
  param:'M3 6h3m4 0h11M3 12h11m4 0h3M3 18h6m4 0h8M10 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M13 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  hist:'M3 3v17a1 1 0 0 0 1 1h17M7 16v-4m6 4V6m6 10V9',
  log:'M5 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1ZM9 8h6m-6 4h6m-6 4h4',
  setup:'M10 2h4l.7 2.4 2.1 1.2 2.5-.5 2.1 3.6-1.8 1.9v2.8l1.8 1.9-2.1 3.6-2.5-.5-2.1 1.2L14 22h-4l-.7-2.4-2.1-1.2-2.5.5-2.1-3.6 1.8-1.9v-2.8L2.6 8.7l2.1-3.6 2.5.5 2.1-1.2ZM15.4 12a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 1 1 6.8 0',
  play:'M6 4.7a1 1 0 0 1 1.55-.84l12 7.3a1 1 0 0 1 0 1.68l-12 7.3A1 1 0 0 1 6 19.3Z',
  right:'m9 6 6 6-6 6', left:'m15 6-6 6 6 6',down:'m6 9 6 6 6-6',
  check:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7.5 12l3.2 3.2 6.2-6.4',
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5m0-9v.5',
  route:'M8 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M21 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M8 6h9a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h9',
  share:'M9 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0M21 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0M21 19a3 3 0 1 1-6 0 3 3 0 0 1 6 0M8.6 10.5l6.8-4m-6.8 7 6.8 4',
  view:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M10 8l6 4-6 4Z'
};
const icon=id=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="'+(id==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[id]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const chapters=guideChapters;
const all=chapters.flatMap((ch,c)=>ch.items.map((s,j)=>Object.assign(s,{c,j,ch:ch.id})));
const lookup=id=>all.find(s=>s.id===id);
const video=$('video'),cover=$('cover'),player=$('player'),items=$('items');
const routes=[
 {name:'模拟测量',note:'打开 HMI 与本机模拟 PLC。已登录管理员可从第 3 步连接。练习两台自动记录与一台手动记录并行，最后按工装和时间核对批次并导出。',ids:[
  'setup-activation','setup-admin','setup-link','overview-views','overview-force','auto-modes','auto-choice','auto-lift',
  'auto-record','auto-flags','auto-vin','auto-result','hist-quality','hist-table','hist-export']},
 {name:'逐项激活',note:'用已有管理员账号登录。每次只追加一项，检查前一项仍可用，再验证新入口。三项授权可独立开通。',ids:[
  'setup-activation','setup-login','setup-grants','setup-link','hist-demo','hist-surface','setup-cadgrant','hist-wall',
  'setup-analysisgrant','hist-case','hist-time','hist-raw']},
 {name:'单台调试',note:'仅在本机模拟 PLC 上练习，先结束所有记录。练习在同一台工装上读取、复制和确认参数，再核对步长与实际位置。',ids:[
  'setup-link','overview-detail','manual-select','manual-axis','manual-trend','manual-auto','param-copy','param-check','param-save',
  'manual-step','manual-jog','manual-reset','auto-reset']},
 {name:'三维分析',note:'准备好三项扩展。连接模拟器，清除 VIN，停止记录。前半段核对几何与测点，后半段用多工装演示批次复查载荷差异。',ids:[
  'setup-xy','setup-model','setup-point1','setup-point2','hist-demo','hist-query','hist-surface','hist-camera','hist-vectors',
  'hist-slider','hist-wall','hist-layers','hist-focus','hist-case','hist-map','hist-balance','hist-link','hist-time',
  'hist-raw','hist-review','hist-window','hist-gap']},
 {name:'故障追溯',note:'在模拟器设置故障、力超限和离线。核对故障来源，再根据时间查工装状态、操作人和登录记录。',ids:[
  'overview-filter','log-fault','manual-reset','overview-limit','log-limit','log-export','log-outage','log-device',
  'setup-heart','log-operator','log-login']},
 {name:'工程维护',note:'账号与备份由管理员管理。恢复演练只用隔离测试库。最后两段由工程人员断开 PLC 后检查草稿，无需保存。',ids:[
  'setup-login','setup-operator','setup-backup-plan','setup-backup-export','setup-restore','setup-binding','setup-errors']}
];
let route=routes[0].ids,routeIndex=0;
const signals={
 'overview-views':'ActPosition 是各轴实际位置。CurrentPosition 表示工位，1 为工作位，2 为原位，其他已读到的值表示不在这两个工位。',
 'overview-filter':'现场只在工装总故障 Error 和主 PLC 通讯故障 MainCom_error 同时有效时标记该台离线。没有明确在线反馈时显示未知。',
 'overview-force':'PLC 返回带正负号的 Torque_X、Torque_Y、Torque_Z。HMI 用同一帧三个分量的平方和开平方，得到合力大小。',
 'overview-limit':'各向读数按绝对值与本台 PS_MaxForce_X、Y、Z 比较。现场黄色预警比例由 PLC 提供，变量地址和类型待确认。未读到比例或对应上限时不显示黄色。',
 'auto-modes':'AutoMode_Button、ManualMode_Button 分别请求自动、手动模式。命令位按下写 1，松开写 0，两次均回读。是否切换成功请看 CurrentMode。',
 'auto-choice':'WorkSelect[1]～[25] 对应工装 01～25，[0] 备用。选中写 1，取消写 0，逐位回读。该名单用于集体动作，每台自动记录由自己的信号控制。',
 'auto-lift':'按下「确认」才向 AutoWork_Button（顶升）或 AutoHome_Button（回原位）写 1，松开写 0。命令位回读后还要看 ActPosition（实际位置）。',
 'auto-reset':'Reset_Button 发总复位请求。按下写 1，松开写 0。故障是否解除由 PLC 的实际反馈决定。',
 'auto-record':'每台工装各有一个 StartRecord。读到 1 开始本台记录，读到 0 正常结束，信号中断则标为中断。现场该位未绑定时仍可使用手动记录。',
 'auto-flags':'HMI 最多并行 25 批自动记录和 1 批单台手动记录。每批目标每秒 2 组。同一台的两种记录独立起止，手动记录不写 StartRecord。',
 'auto-vin':'确认 VIN 时向 BodyVIN 写入编号并回读。「清除 VIN」清空本机确认值。',
 'auto-result':'每批保存工装号、记录方式、起止时间及采样明细。文件名使用记录方式、工装号和开始时间，VIN 可在批次中查询。',
 'manual-select':'CB_Device_Select 选择工装，CB_Axis_Select 选择操作轴。核对反馈编号 DeviceNO 和工装模式 CurrentMode。',
 'manual-axis':'各轴 SB_Servo 反馈中，AxisWarn 表示驱动报警，Lockout 表示接通禁止，Error 表示组故障。ActWarn 为报警号，ActFault 为故障码。',
 'manual-auto':'CB_WorkAuto_Button 和 CB_HomeAuto_Button 分别请求单台去工作位和回原位。通过 AxisPosOk 核对目标到位。',
 'manual-step':'CB_ForwordManual_Button 请求正向单步，CB_BackwordManual_Button 请求反向单步。步距来自所选轴的 PS_MovementOnce 参数。',
 'manual-jog':'正向 CB_JogFMaintenance_Button、反向 CB_JogBMaintenance_Button 均按下写 1、松开写 0，分别回读。寻参后看 AxisRef（参考点反馈）。',
 'manual-reset':'CB_Reset_Button 只向选定工装发复位请求。检查 AxisError（轴故障）及 ActFault（故障码）。',
 'param-copy':'HMI 先核对 DeviceSelectNo（工装号）和 PS_Read（当前参数）。PS_Copy 按下写 1、松开写 0，PLC 把本台当前参数复制到 PS_Write，HMI 回读该区填入修改栏。',
 'param-check':'25 台共用一组 PS_Read 和 PS_Write。换台后必须重新选台读取，再执行本台复制。复制不会把 01 号的值写到 02 号。',
 'param-save':'HMI 复核工装号，只写 PS_Write 中改动的项目并核对整组。PS_ComfirOK（参数确认）按下写 1、松开写 0，最后从 PS_Read 核对实际参数。',
 'hist-quality':'TorqueSensor_ComStatu（传感器通讯码）为 1 表示正常，为 2 表示异常。HMI 按实际取得的三轴坐标和三向力判断数据完整性。',
 'log-fault':'工装总故障 Error 有效时，HMI 解析 ErrorList 的明细位。伺服轴故障 AxisError 和故障码 ActFault 独立检查，不能假定与工装明细逐项对应。',
 'setup-link':'HMI 只连接一台汇总 PLC。绿灯表示通讯正常，不能据此断定每台工装都在线。PLC 自行处理心跳，HMI 不显示或回写心跳位。',
 'setup-heart':'检查最后更新时间和工装数据。恢复通讯后，仍为 1 的自动记录信号会开始新批次，手动记录需重新开始。',
 'setup-binding':'Data_HMI 主块为 DB100，工装 01～25 的反馈块依次为 DB101～DB125。每台的 StartRecord 偏移需逐项核实，DBX72.0 仅供演练。',
 'setup-errors':'ErrorList 存放故障位。HMI 根据置位项查找本机故障文本。'
};
const links={
 overview:['setup-link','auto-choice','manual-trend','log-limit'],
 auto:['setup-link','hist-query','hist-export','log-fault'],
 manual:['param-save','log-fault','overview-force','auto-modes'],
 param:['manual-step','log-operator','setup-login'],
 hist:['auto-record','setup-xy','setup-point2','setup-backup-export'],
 log:['manual-reset','auto-reset','overview-filter','setup-heart'],
 setup:['overview-views','auto-record','hist-demo','hist-wall']
};
const chosenLinks={
 'overview-force':['overview-limit','manual-trend','hist-vectors'],
 'overview-limit':['log-limit','overview-force','param-copy'],
 'auto-record':['auto-flags','auto-vin','auto-result','hist-export'],
 'auto-flags':['auto-result','hist-quality','hist-export'],
 'auto-choice':['auto-modes','auto-lift','setup-binding'],
 'manual-jog':['manual-select','manual-reset','log-operator'],
 'manual-axis':['manual-reset','log-fault','manual-trend'],
 'manual-auto':['auto-lift','manual-step','manual-trend'],
 'param-copy':['param-check','param-save','setup-binding'],
 'param-check':['param-save','param-copy','manual-step'],
 'param-save':['manual-step','log-operator','param-copy'],
 'hist-quality':['log-outage','hist-gap','hist-export'],
 'hist-export':['auto-result','hist-query','log-export'],
 'hist-case':['hist-time','hist-raw','hist-window'],
 'hist-time':['hist-case','hist-raw','hist-gap'],
 'hist-surface':['hist-camera','hist-slider','hist-wall'],
 'hist-link':['hist-map','hist-balance','hist-raw'],
 'hist-focus':['hist-wall','hist-layers','setup-point2'],
 'setup-grants':['setup-xy','hist-demo','hist-surface','setup-cadgrant'],
 'setup-cadgrant':['setup-model','hist-wall','setup-analysisgrant'],
 'setup-analysisgrant':['hist-case','hist-time','hist-review'],
 'setup-link':['setup-heart','overview-views','auto-record'],
 'setup-binding':['setup-errors','param-copy','auto-choice'],
 'setup-errors':['setup-binding','log-fault','log-export'],
 'log-fault':['manual-reset','setup-errors','log-export'],
 'log-limit':['overview-limit','log-fault','log-export']
};
const fill=(id,txt)=>{$(id).textContent=txt};
const pad=n=>String(n).padStart(2,'0');
const time=s=>pad(Math.floor(s/60))+':'+pad(Math.floor(s%60));
const fmt=s=>time(Math.round(s));
fill('course-count',chapters.length+' 章 · '+all.length+' 个视频');
const get=(key,d)=>{try{return JSON.parse(localStorage.getItem('boray-guide-'+key))??d}catch{return d}};
const put=(key,d)=>{try{localStorage.setItem('boray-guide-'+key,JSON.stringify(d))}catch{}};
const watched=new Set(get('watched',[]).filter(id=>lookup(id)));
let current=null,auto=get('auto',false)===true,trail=false,active=-1,last=get('last',''),previousFocus;
function refreshProgress(){
 $('progress').max=all.length;$('progress').value=watched.size;
 fill('watched',watched.size+' / '+all.length);
 $('resume').hidden=!lookup(last)||last===current?.id;
 $('resume').title=lookup(last)?.title||'';
}
function showAuto(){
 $('autoplay').setAttribute('aria-checked',String(auto||trail));
 $('autoplay').firstChild.textContent=trail?'引导连播':'连播';
}
function menu(open){
 if(open) previousFocus=document.activeElement;
 document.body.classList.toggle('drawer',open);
 $('shade').hidden=!open;$('menu-toggle').setAttribute('aria-expanded',String(open));
 if(open){$('menu-close').focus()}else if(previousFocus&&document.activeElement.closest('#rail'))previousFocus.focus();
}
function drawItems(ch){
 const track=trail?route.map(lookup):ch.items;
 const grouping=!trail&&track[0].group!==track.at(-1).group;
 let before='';
 fill('place',pad(track.indexOf(current)+1)+' / '+pad(track.length));
 document.querySelector('.list-head h2').firstChild.textContent=trail?routes.find(r=>r.ids===route).name+' ':'本章视频 ';
 items.innerHTML=track.map(s=>{
   const selected=s===current;
   const group=grouping&&before!==s.group?'<div class="group">'+s.group+'</div>':'';
   before=s.group;
   return group+'<a class="clip'+(selected?' current':'')+'" href="#'+s.id+'"'+(selected?' aria-current="true"':'')+'><span class="thumb"><img alt="" loading="lazy" src="posters/'+s.id+'.jpg">'+(selected?'<span class="now">'+icon('play')+'</span>':'')+'</span><div>'+s.title+'<small>'+fmt(s.seconds)+(s.ticks.some(t=>t[2])?'<i></i>模拟 PLC':'')+(watched.has(s.id)?'<span title="已看完" aria-label="已看完">'+icon('check')+'</span>':'')+'</small></div></a>'
 }).join('');
 const here=items.querySelector('.current');
 if(here&&items.scrollHeight>items.clientHeight){
  const box=items.getBoundingClientRect(),rect=here.getBoundingClientRect();
  if(rect.top<box.top+8||rect.bottom>box.bottom-8||track.indexOf(current)===0)items.scrollTop+=rect.top-box.top-items.clientHeight*.32;
 }
}
function msg(s){return chapters[s.c].title+' · '+s.title}
function refresh(){
 const ch=chapters[current.c];
 const index=all.indexOf(current),id=current.id;
 document.title=msg(current)+' | Boray HMI 操作手册';
 fill('num','第 '+pad(current.c+1)+' 章');fill('totals',ch.items.length+' 个视频  ·  '+fmt(ch.items.reduce((n,s)=>n+s.seconds,0)));
 fill('heading',ch.title);fill('chapter-desc',ch.description);
 fill('lesson-title',current.title);fill('description',current.description);
 $('signal').hidden=!signals[id];fill('signal-text',signals[id]||'');
 fill('cover-title',current.title);fill('cover-tag',current.group);
 fill('cover-index',ch.title+'    /    '+pad(current.j+1));fill('cover-length',fmt(current.seconds));
 cover.setAttribute('aria-label','播放演示，'+current.title);
 video.setAttribute('aria-label',current.title);
 $('chapters').innerHTML=chapters.map(c=>'<a href="#'+c.items[0].id+'"'+(c===ch?' aria-current="page"':'')+'>'+icon(c.id)+c.title+'<span>'+c.items.length+'</span></a>').join('');
 $('steps').innerHTML=current.ticks.map(([sec,step,sim],j)=>'<li><button data-step="'+j+'"><time>'+time(sec)+'</time>'+step+'<em class="'+(sim?'sim':'')+'">'+(sim?'模拟 PLC':'HMI')+'</em></button></li>').join('');
 active=-1;
 $('links').innerHTML=(chosenLinks[id]||links[ch.id]).map(key=>'<a href="#'+key+'">'+icon('view')+lookup(key).title+icon('right')+'</a>').join('');
 const prev=trail?lookup(route[route.indexOf(id)-1]):all[index-1],next=trail?lookup(route[route.indexOf(id)+1]):all[index+1];
 $('adjacent').innerHTML=(prev?'<a href="#'+prev.id+'">'+icon('left')+'<span>上一段　'+prev.title+'</span></a>':'<span></span>')+(next?'<a href="#'+next.id+'"><span>下一段　'+next.title+'</span>'+icon('right')+'</a>':'');
 showAuto();refreshProgress();drawItems(ch);
}

let speed=1;
const transport=$('transport'),bar=$('seek');
function toggle(){
 if(video.paused){if(video.ended)video.currentTime=0;video.play().catch(()=>{$('problem').hidden=false})}
 else video.pause()
}
function controls(){
 const stopped=video.paused||video.ended;
 $('toggle').innerHTML=icon(stopped?'play':'pause');
 $('toggle').setAttribute('aria-label',stopped?'播放':'暂停');
 $('paused').hidden=!stopped||!cover.hidden||!$('problem').hidden;
 const duration=video.duration||current.seconds;
 bar.max=duration;bar.value=video.currentTime;
 bar.style.setProperty('--track',(100*video.currentTime/duration)+'%');
 $('clock').textContent=time(video.ended?Math.round(duration):Math.floor(video.currentTime));
 $('end').textContent=fmt(duration);
}
$('toggle').onclick=toggle;video.onclick=toggle;
video.onkeydown=e=>{
 if(e.key===' '||e.key==='Enter'){e.preventDefault();toggle()}
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();video.currentTime=Math.max(0,Math.min(video.duration,video.currentTime+(e.key==='ArrowLeft'?-2:2)))}
};
for(const name of ['play','pause','timeupdate','loadedmetadata','durationchange','ended','seeked'])video.addEventListener(name,()=>{if(current)controls()});
bar.oninput=()=>{if(video.readyState>0){video.currentTime=+bar.value;controls()}};
$('speed').onclick=()=>{
 const rates=[1,1.25,1.5,2,.75];
 speed=rates[(rates.indexOf(speed)+1)%rates.length];
 video.playbackRate=speed;fill('speed',speed+'×');
};
function expandLabel(){
 let full=!!document.fullscreenElement||player.classList.contains('theater');
 $('expand').setAttribute('aria-label',full?'退出全屏':'全屏播放');
 $('expand').innerHTML=icon(full?'shrink':'full');
}
$('expand').onclick=async()=>{
 if(document.fullscreenElement){await document.exitFullscreen();return}
 if(player.classList.contains('theater')){player.classList.remove('theater');expandLabel();return}
 if(player.requestFullscreen){try{await player.requestFullscreen();return}catch{}}
 if(video.webkitEnterFullscreen){try{video.webkitEnterFullscreen();return}catch{}}
 player.classList.add('theater');expandLabel()
};
document.addEventListener('fullscreenchange',expandLabel);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){player.classList.remove('theater');expandLabel()}});

function seek(sec=0){
 cover.hidden=true;video.hidden=false;transport.hidden=false;video.playbackRate=speed;active=-1;$('problem').hidden=true;
 if(video.readyState>=1){video.currentTime=sec}else if(sec){video.addEventListener('loadedmetadata',()=>{video.currentTime=sec},{once:true})}
 const task=video.play();
 if(task)task.catch(err=>{if(err.name==='NotAllowedError'){cover.hidden=false;video.hidden=true;transport.hidden=true;$('paused').hidden=true}else if(err.name!=='AbortError')$('problem').hidden=false});
}
function reveal(){
 const r=player.getBoundingClientRect(),top=document.querySelector('.topbar').offsetHeight;
 if(r.top<top-1||r.bottom>innerHeight)window.scrollBy(0,r.top-top-10);
}
function select(id,play=false,preserveTrail=false,scroll=true){
 const s=lookup(id)||all[0];
 if(!preserveTrail||!route.includes(s.id))trail=false;
 if(document.body.classList.contains('drawer'))menu(false);
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());
 if(!current||current.id!==s.id||!play){
   current=s;video.pause();cover.hidden=false;transport.hidden=true;$('paused').hidden=true;$('problem').hidden=true;
   video.src='media/'+s.id+'.mp4';$('direct').href=video.src;
   video.poster='posters/'+s.id+'.jpg';video.hidden=true;video.load();
   refresh();
 }else refresh();
 if(scroll)window.scrollTo(0,0);
 if(play){seek();if(scroll)reveal()}
}
function navigate(id,play=false,keep=false,scroll=true,replace=false){
 if(location.hash!=='#'+id){history[replace?'replaceState':'pushState'](null,'','#'+id)}
 select(id,play,keep,scroll)
}
$('autoplay').onclick=()=>{
 if(trail){trail=false;auto=false;refresh()}
 else auto=!auto;
 put('auto',auto);showAuto();
};
cover.onclick=()=>seek();
$('retry').onclick=()=>{video.load();seek()};
$('resume').onclick=()=>navigate(last,true);
$('steps').addEventListener('click',e=>{let b=e.target.closest('button');if(b){seek(current.ticks[+b.dataset.step][0]);reveal()}});
video.addEventListener('error',()=>{if(!cover.hidden)$('problem').hidden=false});
video.addEventListener('playing',()=>{
 cover.hidden=true;last=current.id;put('last',last);refreshProgress();
});
video.addEventListener('timeupdate',()=>{
 if(!current||!cover.hidden)return;
 let n=0;current.ticks.forEach((t,j)=>{if(video.currentTime+.005>=t[0])n=j});
 if(n===active)return;
 active=n;
 $('steps').querySelectorAll('button').forEach((b,i)=>b.classList.toggle('active',i===n&&cover.hidden));
});
video.onended=()=>{
 watched.add(current.id);put('watched',Array.from(watched));refreshProgress();
 let next;
 if(trail)next=lookup(route[route.indexOf(current.id)+1]);else if(auto)next=chapters[current.c].items[current.j+1];
 if(next){navigate(next.id,true,trail,false,true);return}
 if(trail){trail=false;refresh()}else drawItems(chapters[current.c]);
};

function openModal(id){
 video.pause();
 $(id).showModal()
}
const dialog=$('share-dialog'),search=$('search-dialog');
function share(home=false){

 const key=home?'home':current.id;
 fill('share-title',home?'手机查看手册':'分享这段视频');
 fill('share-caption',home?'Boray HMI · 机翼测量工装操作手册':msg(current));
 $('link').value='https://13817589401.github.io/boray-hmi-guide/'+(home?'':'#'+current.id);fill('copy','复制链接');
 const [n,s]=guideCodes[key],bits=atob(s);
 let c=$('qr'),k=8;c.width=c.height=(n+8)*k;
 let ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);
 ctx.fillStyle='#0b203c';
 for(let j=0;j<n*n;j++)if(bits.charCodeAt(j>>3)&1<<(j&7))ctx.fillRect((4+j%n)*k,(4+Math.floor(j/n))*k,k,k);
 openModal('share-dialog');
}
$('copy').onclick=async()=>{
 let success=false;
 try{await navigator.clipboard.writeText($('link').value);success=true}
 catch{$('link').select();success=document.execCommand('copy')}
 fill('copy',success?'已复制':'请手动复制')
};
function matches(){
 const norm=v=>v.normalize('NFKC').toLowerCase().replace(/[\s._-]+/g,'');
 const q=$('query').value.trim().split(/\s+/).map(norm).filter(Boolean);
 const hits=q.length?all.filter(s=>{
  const text=norm([s.title,s.group,s.description,chapters[s.c].title,signals[s.id],...s.ticks.map(t=>t[1])].join(' '));
  return q.every(word=>text.includes(word))||text.includes(q.join(''));
 }).sort((a,b)=>+norm(b.title).includes(q.join(''))- +norm(a.title).includes(q.join(''))):
 ['setup-link','setup-grants','auto-record','auto-flags','param-check','hist-export','hist-surface','hist-time','log-export','setup-binding'].map(lookup);
 $('matches').innerHTML='<h3>'+(q.length?'找到 '+hits.length+' 个视频':'常用操作')+'</h3>'+hits.map(s=>'<a href="#'+s.id+'">'+icon('view')+s.title+'<small>'+chapters[s.c].title+'　'+fmt(s.seconds)+'</small></a>').join('')+(hits.length?'':'<p>未找到匹配的视频。试试“点动”“PS_Read”或“合力”。</p>');
 $('matches').scrollTop=0;
}
function find(){openModal('search-dialog');$('query').value='';matches();$('query').focus()}
$('query').oninput=matches;
$('query').onkeydown=e=>{if(e.isComposing)return;if(e.key==='Enter')$('matches').querySelector('a')?.click();if(e.key==='ArrowDown'){e.preventDefault();$('matches').querySelector('a')?.focus()}};
function routeMenu(index){
 routeIndex=index;
 const {ids,note}=routes[index];
 Array.from($('route-picker').children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
 fill('route-note',note);
 $('route-list').innerHTML=ids.map((id,i)=>'<a href="#'+id+'"><span>'+pad(i+1)+'</span>'+lookup(id).title+'<small>'+fmt(lookup(id).seconds)+'</small></a>').join('');
 $('route-list').scrollTop=0;
 $('route-play').lastChild.textContent='连播 '+ids.length+' 段 · '+fmt(ids.reduce((sec,id)=>sec+lookup(id).seconds,0));
}
routes.forEach(({name},index)=>{
 const b=document.createElement('button');
 b.textContent=name;b.onclick=()=>routeMenu(index);$('route-picker').appendChild(b);
});
function playRoute(id){
 route=routes[routeIndex].ids;trail=true;
 navigate(id||route[0],true,true);
}
$('route-play').onclick=()=>playRoute();
$('start').onclick=()=>{menu(false);routeMenu(trail?routes.findIndex(r=>r.ids===route):0);openModal('route-dialog')};
$('menu-toggle').onclick=$('browse').onclick=()=>menu(true);
$('menu-close').onclick=$('shade').onclick=()=>menu(false);
$('qr-open').onclick=()=>share(true);
$('share').onclick=()=>share();
$('search-open').onclick=find;
document.querySelectorAll('dialog').forEach(d=>{
 d.querySelector('.dismiss').onclick=()=>d.close();
 d.addEventListener('click',e=>{if(e.target!==d)return;const box=d.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)d.close()})
});
document.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
 const link=e.target.closest('a[href^="#"]');if(!link)return;
 const id=link.hash.slice(1);
 if(!lookup(id))return;
 e.preventDefault();
 if(link.closest('#route-list')){playRoute(id);return}
 const inList=!!link.closest('#items,#adjacent');
 navigate(id,!!link.closest('#items,#matches,#links,#adjacent'),trail&&inList);
});
document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]'))return;
 if(e.key==='Escape'&&document.body.classList.contains('drawer'))menu(false);
 if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();menu(false);find()}
 if(e.key==='Tab'&&document.body.classList.contains('drawer')){
   const els=Array.from($('rail').querySelectorAll('a,button:not([hidden])'));
   if(e.shiftKey&&document.activeElement===els[0]){e.preventDefault();els.at(-1).focus()}
   else if(!e.shiftKey&&document.activeElement===els.at(-1)){e.preventDefault();els[0].focus()}
 }
});
window.addEventListener('resize',()=>{if(innerWidth>1040&&document.body.classList.contains('drawer'))menu(false)});
window.addEventListener('hashchange',()=>{if(location.hash!=='#lesson')select(location.hash.slice(1))});
select(location.hash.slice(1),false,false,false);
})();
