'use strict';
const icons={
 pause:'<path d="M8 5v14M16 5v14"/>',
 play:'<path d="m7 4 12 8-12 8z"/>',
 right:'<path d="M3 12h17m-6-6 6 6-6 6"/>',
 search:'<circle cx="10.8" cy="10.8" r="7.6"/><path d="m16.4 16.4 5 5"/>',
 bookmark:'<path d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4-7 4Z"/>',
 book:'<path d="M12 6C8.7 3.6 5.3 3.4 2 4.3V19c3.8-.9 7-.4 10 1.6 3-2 6.2-2.5 10-1.6V4.3C18.7 3.4 15.3 3.6 12 6v14.6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
 scroll:'<path d="M6 21h12a2 2 0 0 0 2-2V6a3 3 0 0 0-3-3H5m12 14H3v1a3 3 0 0 0 3 3m11-4v2a2 2 0 0 0 2 2M8 17V6a3 3 0 1 0-6 0v1h4m5 1h5m-5 4h4"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 list:'<path d="M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1"/>',
 layers:'<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
 pie:'<path d="M10 3a9 9 0 1 0 11 11H10zM14 2v8h8a9.3 9.3 0 0 0-8-8Z"/>',
 trend:'<path d="M3 3v18h18M6 14l5-6 4 4 6-8M8 12v5m6-6v6m6-10v10"/>',
 scale:'<path d="M12 3v18M6 21h12M3 7l9-2 9 2M5 7l-4 8q4 4 8 0L5 7ZM19 7l-4 8q4 4 8 0l-4-8ZM1 15h8m6 0h8"/>',
 wallet:'<path d="M21 8V6H5a2 2 0 0 1-.3-4L17 2v4M3 4v14q0 3 3 3h15v-5M14 10h8v6h-8q-5-3 0-6ZM16 13h.5"/>',
 calculator:'<rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 7h8M8 11h.5m3.5 0h.5m3.5 0h.5M8 14.5h.5m3.5 0h.5m3.5 0h.5M8 18h.5m3.5 0h.5m3.5 0h.5"/>',
 brain:'<path d="M12 5c0-4-6-4-6 0a4 4 0 0 0-2 7 5 5 0 0 0 2 7c1 4 6 3 6 0zm0 0c0-4 6-4 6 0a4 4 0 0 1 2 7 5 5 0 0 1-2 7c-1 4-6 3-6 0M6 5v3m12-3v3M4 12h3m13 0h-3M6 19v-3m12 3v-3"/>',
 reset:'<path d="M4 4v6h6M4.3 10A8.5 8.5 0 1 1 5 17"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 download:'<path d="M12 3v12m-5-4 5 5 5-5M3 16v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3"/>',
 close:'<path d="M5 5l14 14M19 5 5 19"/>',
 menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',
 anchor:'<circle cx="12" cy="5" r="3"/><path d="M12 8v14m-4-11h8M2 14q1 6 10 8 9-2 10-8M2 14l4 1m16-1-4 1"/>',
 compass:'<circle cx="12" cy="12" r="9.7"/><path d="m16.8 7.2-2.9 6.7-6.7 2.9 2.9-6.7z"/>',
 map:'<path d="m2 5 7-3 6 3 7-3v17l-7 3-6-3-7 3zm7-3v17m6-14v17"/>',
 lab:'<path d="M8 2h8M10 2v7L3 19c-.6 1 0 3 2 3h14c2 0 2.6-2 2-3L14 9V2M7 14h10M10 18h.5m3-2h.5"/>',
 link:'<path d="m10 13 4-4M8 8 5 11a5.5 5.5 0 1 0 8 8l3-3M8 8l3-3a5.5 5.5 0 1 1 8 8l-3 3"/>',
 journal:'<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M3 7h4M3 12h4M3 17h4m4-9h5m-5 4h4"/>'
};
function icon(key){return '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7">'+(icons[key]||icons.book)+'</svg>'}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function external(source){return '<a class="ref" href="'+esc(source[1])+'" target="_blank" rel="noopener noreferrer">'+icon('link')+esc(source[0])+'</a>'}
const defaults=()=>({answers:{},notes:{},marked:[],ready:[],last:0,view:'grid',motion:true});
const storageKey='guhai.study.v1';
let state=defaults(),memoryOnly=false,mode='',arg='',toastTimer;
function decodeState(s){
 if(!s||typeof s!=='object'||!Array.isArray(s.marked)||!Array.isArray(s.ready)||!s.notes||typeof s.notes!=='object'||!s.answers||typeof s.answers!=='object')throw Error('无效的记录');
 const next=defaults();
 next.marked=[...new Set(s.marked)].filter(v=>typeof v==='string'&&(/^lesson\/[1-8]$/.test(v)||(/^books\/item-\d{1,2}$/.test(v)&&BOOKS[+v.split('-')[1]])));
 next.notes=Object.fromEntries(Object.entries(s.notes).filter(([k,v])=>/^[1-8]$/.test(k)&&typeof v==='string'&&v.length<=6000));
 next.answers=Object.fromEntries(Object.entries(s.answers).filter(([k,v])=>/^[1-8]-[01]$/.test(k)&&Number.isInteger(v)&&v>=0&&v<COURSE[+k[0]-1].check[+k[2]][1].length));
 next.ready=s.ready.slice(0,tasks.length).map(x=>x===true);
 if(Number.isInteger(s.last)&&s.last>=0&&s.last<=8)next.last=s.last;
 if(s.view==='list')next.view='list';
 if(s.motion===false)next.motion=false;
 return next
}
try{
 const raw=localStorage.getItem(storageKey);
 if(raw)state=decodeState(JSON.parse(raw))
}catch{memoryOnly=true}
function save(){
 try{localStorage.setItem(storageKey,JSON.stringify(state));memoryOnly=false}
 catch{if(!memoryOnly)toast('浏览器未允许存储，本次进度只在当前页面保留。');memoryOnly=true}
}
const completed=n=>COURSE[n-1].check.every((q,i)=>state.answers[n+'-'+i]===q[2]);
const count=()=>COURSE.filter((_,i)=>completed(i+1)).length;
const nextUnit=()=>state.last&&COURSE[state.last-1]&&!completed(state.last)?+state.last:COURSE.findIndex((_,i)=>!completed(i+1))+1;
function toast(msg){const n=el('#notice');n.textContent=msg;n.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>{n.classList.remove('visible');n.textContent=''},3200)}
const paths=[['home','学习首页'],['history','股市简史'],['lab','实验室'],['books','藏书阁'],['terms','术语表']];
function header(){
 const current=mode==='lesson'?'home':mode;
 const items=paths.map(([id,title])=>`<a href="#${id}" ${current===id?'aria-current="page"':''}>${title}</a>`).join('');
 el('#mast').innerHTML=`<div class="wrap mast-row"><a href="#home" class="brand" aria-label="股海图志首页"><img src="art/compass.svg" alt="">股海图志</a><nav aria-label="主导航">${items}</nav><div class="utilities">
 <button class="icobtn" data-act="search" title="搜索课程、实验和术语（/）" aria-label="站内搜索">${icon('search')}</button>
 <a href="#study" class="personal" aria-label="我的学习" ${current==='study'?'aria-current="page"':''}>${icon('journal')}<span>我的学习</span></a>
 <button class="icobtn mobile-only" aria-label="展开导航" data-act="menu">${icon('menu')}</button></div></div>`;
 el('#foot').innerHTML=`<div class="wrap"><div><b>股海图志</b><span>本站用于投资者教育，股票投资可能损失全部本金。</span></div><div class="foot-actions"><button class="bare" data-act="motion" aria-pressed="${state.motion}">${state.motion?'关闭动效':'开启动效'}</button><button class="bare" data-act="about">说明与来源</button></div></div>`
}
function progress(){return `<div class="progress"><span>已完成 <b>${count()}</b> / 8 课</span><div class="track" aria-hidden="true"><i style="transform:scaleX(${count()/8})"></i></div></div>`}
const ports=[0,1,4,5,9,12];
const stops=['远航认股','股份转让','轮船招商局','华尔街股灾','上交所开业','主动 ETF'];
function crossing(){
 const points=ports.map(i=>HISTORY[i]);
 return `<nav class="crossing wrap" aria-label="股市简史精选年代">
 <a href="#history" class="chronicle">${icon('compass')}<span>股市简史</span>${icon('right')}</a>
 <div class="sea-route">
 <svg class="route-line" viewBox="0 0 600 32" preserveAspectRatio="none" aria-hidden="true">
 <path d="M0 16H600" stroke="currentColor" vector-effect="non-scaling-stroke"/>
 ${Array.from({length:60},(_,i)=>i%10===5?'':`<path d="M${i*10} 16v${i%2===0?4:2}" stroke="currentColor" vector-effect="non-scaling-stroke"/>`).join('')}
 </svg>
 <span class="route-light" aria-hidden="true"></span>
 ${points.map((t,i)=>`<a href="#history/${t.year.split('–')[0]}" class="port" style="--arrive:${[.01,.21,.34,.47,.62,.93][i]}s" aria-label="${t.year} 年，${t.place}，${t.title}"><b>${t.year.split('–')[0]}</b><span class="bearing" aria-hidden="true"></span><span class="place">${stops[i]}</span><span class="port-question" aria-hidden="true">${t.title}</span></a>`).join('')}
 </div></nav>`
}
function card(n){
 const c=COURSE[n-1],done=completed(n);
 return `<a class="lesson-card${done?' cleared':''}" href="#lesson/${n}">
 <div class="card-art"><img src="art/${c.art}.jpg" alt="${PLATES[n-1]}" width="780" height="520"></div>
 <div class="card-text"><div class="chapter-name"><span class="chapter-number" aria-label="第${DAYS[n-1]}课">${String(n).padStart(2,'0')}</span><h3>${c.name}</h3></div>
 <p>${c.ask}</p><div class="meta"><span>${c.mins} 分钟</span><span>${c.lab.length} 个实验</span>${done?'<span class="done">'+icon('check')+' 已完成</span>':''}</div></div>
 <span class="course-open" aria-hidden="true">${icon('right')}</span></a>`
}
function home(){
 const n=nextUnit(),g=state.view!=='list';
 return `<section class="hero" aria-labelledby="hero-title">
 <div class="sea-art"><img src="art/hero.jpg" width="1983" height="793" fetchpriority="high" alt="海上的三桅商船穿过月光和金色航海经纬线"><div class="waterlight" aria-hidden="true">${Array.from({length:13},(_,i)=>`<i style="--glint:${i};--drift:${(i*29)%43}%;--beam:${(i*17)%23+7}%"></i>`).join('')}</div></div>
 <div class="wrap hero-body">
 <div class="hero-lockup"><h1 id="hero-title">从一股开始</h1><span class="seal" aria-hidden="true">股海<br>图志</span></div>
 <p>你出资 1,000 元，买下商行 1% 的股份，<br>等船回港，能分到多少钱？</p>
 <div class="actions"><a class="btn primary" href="${n?'#lesson/'+n:'#study'}">${n?(state.last||count()?'继续第'+DAYS[n-1]+'课':'开始第一课'):'查看学习记录'}${icon('right')}</a>
 <a href="#lab/share" class="try-share">${icon('scale')}试算分红</a></div></div>
 <button type="button" class="sea-switch" data-act="sea-motion" aria-label="暂停动效"></button>
 ${crossing()}
 </section>
 <section class="wrap course-path"><div class="section-row"><div class="heading"><h2>学习航线</h2></div><div class="course-right">${progress()}
 <div class="layout-toggle" role="group" aria-label="课程布局"><button class="icobtn" data-layout="grid" aria-label="图文视图" title="图文视图" aria-pressed="${g}">${icon('grid')}</button><button class="icobtn" data-layout="list" aria-label="列表视图" title="列表视图" aria-pressed="${!g}">${icon('list')}</button></div></div></div>
 <div class="course-grid ${g?'':'list-mode'}">${[0,4].map(start=>`<div class="volume">${COURSE.slice(start,start+4).map((_,i)=>card(i+start+1)).join('')}</div>`).join('')}</div></section>
 <section class="wrap teaser"><div><h2>跌了一半，再涨一半呢？</h2><p>先猜一个数字，再看 10,000 元经历两次涨跌后还剩多少。</p><a href="#lab/drop" class="btn muted">${icon('trend')}进入回本实验</a></div>
 <div class="tease-plot">${curve([[10000,5000,7500]],['10,000 元','下跌 50%','反弹 50%'],'先跌一半再反弹一半，仍然低于起点')}</div></section>`
}
function crumb(back,label,current){return `<div class="crumb"><a href="#${back}">${label}</a><span>/</span><span>${current}</span></div>`}
function mark(id){
 const on=state.marked.includes(id);
 return `<button class="mark bare" data-mark="${id}" aria-pressed="${on}">${icon('bookmark')}${on?'已收藏':'收藏'}</button>`
}
const tabs=(list,active,name)=>`<div class="tabs" role="group" aria-label="${name}">${list.map(([id,text])=>`<button data-tab="${id}" aria-pressed="${active===id}">${text}</button>`).join('')}</div>`;
function titleBlock(name,sub){
 return `<div class="page-head"><h1>${name}</h1><p>${sub}</p></div>`
}
function miniUnit(n,section=''){return `<a class="unit-link" href="#lesson/${n}${section}">${icon('book')}第${DAYS[n-1]}课　${COURSE[n-1].name}</a>`}
function voice(v){return `<figure class="voice"><div aria-hidden="true">“</div><blockquote>${v.quote}</blockquote><figcaption>${v.name}　<span>${v.credit}</span></figcaption><details><summary>读人物故事</summary><p>${v.story}</p>${external(['查看原始出处',v.url])}</details></figure>`}
function quiz(n){
 const c=COURSE[n-1];
 return c.check.map(([q,opts,ans,h],i)=>{
 const key=n+'-'+i,pick=state.answers[key];
 return `<fieldset><legend>${i+1}. ${q}</legend><div class="answers">${opts.map((op,j)=>`<button data-answer="${key}" data-choice="${j}" aria-pressed="${pick===j}" class="${j===pick?(j===ans?'correct':'incorrect'):''}"><span>${'ABC'[j]}</span>${op}</button>`).join('')}</div><div role="status" class="quiz-result">${pick===undefined?'':pick===ans?'<b>答对了。</b>'+h:'<b>再想一想。</b>'+h}</div></fieldset>`
 }).join('')+`<div class="actions"><span class="result-copy">${completed(n)?icon('check')+' 已完成本课':'两题答对后，计入学习进度。'}</span><button class="bare" data-act="again">${icon('reset')}重新答题</button></div>`
}
function unitNavigation(n){
 return `<div class="endnav">${n>1?`<a class="btn muted" href="#lesson/${n-1}">上一课</a>`:'<a class="btn muted" href="#home">课程目录</a>'}<a class="btn primary" href="${n<8?'#lesson/'+(n+1):'#study'}">${n<8?'下一课　'+COURSE[n].name:'回顾我的学习'}</a></div>`
}
function lesson(n){
 const c=COURSE[n-1],v=VOICES.find(x=>x.unit===n);
 state.last=n;save();
 const body=c.sections.map(([h,...paras],i)=>`<section class="reading" id="sec${i}"><h2>${h}</h2>${paras.map(p=>'<p>'+p+'</p>').join('')}${FIGURES[n-1].after===i?figure(n):''}</section>`).join('');
 return `<div class="wrap"><div class="section-row compact">${crumb('home','学习航线','第'+DAYS[n-1]+'课')}${mark('lesson/'+n)}</div>
 <section class="unit-title"><img src="art/${c.art}.jpg" alt="${PLATES[n-1]}"><div><h1>${c.ask}</h1><p>${c.lead}</p><div class="unit-meta">${c.name}<span>${c.mins} 分钟</span><span>${c.lab.length} 个实验</span></div></div></section>
 <div class="reading-layout">
 <aside class="unit-aside"><div class="lesson-tools"><button data-act="toc">${icon("list")}本课目录</button><button data-act="vocab">${icon("book")}本课术语</button></div><div class="toc"><strong>本课目录</strong>${c.sections.map(([h],i)=>`<button data-go="sec${i}">${h}</button>`).join('')}${c.lab.map(id=>`<button data-go="sim-${id}">${icon('lab')}${LABS[id].title}</button>`).join('')}<button data-go="quiz">${icon('check')}随堂小测</button><button data-go="notes">${icon('journal')}笔记与资料</button><div class="termcloud">${TERMS.map(([t,,,u],i)=>u===n?`<button data-term="${i}">${t}</button>`:'').join('')}</div></div></aside>
 <article class="unit-content prose"><p class="scope">${icon('compass')} ${n===7?'沪市主板普通 A 股，规则查阅于 2026 年 12 月':'远洋商行为虚构案例，金额为人民币。'}</p>
 ${body}
 ${c.lab.map(id=>labMarkup(id)).join('')}
 <aside class="insight"><h3>${c.note[0]}</h3><p>${c.note[1]}</p><a href="#history/${c.year}">${icon('scroll')} 关联史料　${HISTORY.find(x=>x.year.startsWith(c.year)).title}</a></aside>
 ${v?voice(v):''}
 <section id="quiz" class="quiz"><div class="heading">${icon('check')}<h2>随堂小测</h2></div><div id="questions">${quiz(n)}</div></section>
 <section id="notes"><div class="section-row"><h2>我的笔记</h2><small id="saved">${memoryOnly?'仅本次有效':'自动保存在本机'}</small></div><textarea aria-label="第${n}课笔记" data-note="${n}" rows="4" maxlength="6000" placeholder="试着用自己的话回答本课开头的问题。">${esc(state.notes[n]||'')}</textarea></section>
 <details class="source-box" open><summary>原始资料与延伸阅读</summary><div class="refs">${c.refs.map(k=>external(SOURCES[k])).join('')}</div>
 ${BOOKS.map((b,i)=>({...b,i})).filter(b=>b.unit===n).slice(0,2).map(b=>`<a class="suggest" href="#books/item-${b.i}">${icon('book')}《${b.title}》</a>`).join('')}</details>
 ${unitNavigation(n)}</article></div></div>`
}
function historyPage(id){
 const k=HISTORY.findIndex(h=>h.year.startsWith(id)),i=k<0?0:k,h=HISTORY[i],src=['hero','market','basket','market','shares','risk','ledger','basket','value','trade','ledger','mind','trade'][i];
 return `<div class="wrap sub">${titleBlock('股市简史','从远航认股到今天的交易所，沿时间线读懂股东、市场与规则怎样一起变化。')}
 <div class="history-layout"><nav class="years" aria-label="历史年份">${HISTORY.map((t,j)=>`<a href="#history/${t.year.split('–')[0]}" ${i===j?'aria-current="step"':''}><b>${t.year}</b><span>${t.place}</span></a>`).join('')}</nav>
 <article class="history-article"><div class="history-art"><img src="art/${src}.jpg" alt="章节主题插画"><div><strong>${h.year}</strong><span>${h.place}　情境插画</span></div></div>
 <div class="history-text prose"><h2>${h.title}</h2><p>${h.story}</p><div class="explain">${h.lesson}</div>${miniUnit(h.unit)}<div class="refs">${h.links.map(external).join('')}</div><div class="endnav">${i?`<a href="#history/${HISTORY[i-1].year.split('–')[0]}" class="btn muted">上一段</a>`:'<span></span>'}${i<HISTORY.length-1?`<a class="btn primary" href="#history/${HISTORY[i+1].year.split('–')[0]}">下一段　${HISTORY[i+1].year}</a>`:'<a class="btn primary" href="#lesson/1">开始第一课</a>'}</div></div></article></div></div>`
}
function labPage(id){
 const l=LABS[id];
 if(l)return `<div class="wrap experiment-page">${crumb('lab','实验室','第'+DAYS[l.unit-1]+'课 · '+COURSE[l.unit-1].name)}${labMarkup(id,true)}<div class="section-row bottom">${miniUnit(l.unit)}<a class="btn muted" href="#lab">全部实验</a></div></div>`;
 return `<div class="wrap sub">${titleBlock('实验室','先猜结果，再调数字。15 个实验按课次排列，年报练习采用历史披露数据，其余金额为教学假设。')}
 <div class="experiments">${COURSE.map((c,i)=>`<section class="lab-chapter">
 <a href="#lesson/${i+1}" class="chapter-link"><img src="art/${c.art}.jpg" alt="" width="780" height="520"><h2><span class="chapter-number">${String(i+1).padStart(2,'0')}</span>${c.name}</h2></a>
 <div>${c.lab.map(key=>`<a href="#lab/${key}" class="experiment"><div><h3>${LABS[key].title}</h3><p>${LABS[key].intro}</p></div>${icon('right')}</a>`).join('')}</div>
 </section>`).join('')}</div></div>`
}
function bookTile(b,i,opened=false){
 return `<article class="book-item"><div class="section-row"><h${opened?1:2}>${b.title}</h${opened?1:2}>${mark('books/item-'+i)}</div><p class="author">${b.author}<small>${b.group} · ${b.access}</small></p><p>${b.question}</p><details ${opened?'open':''}><summary>怎么读</summary><p>${b.guide}</p><div class="refs">${external([b.access,b.url])}${miniUnit(b.unit)}</div></details></article>`
}
function booksPage(id){
 const k=id&&id.startsWith('item-')?Number(id.slice(5)):-1,b=BOOKS[k];
 if(b)return `<div class="wrap single-book">${crumb('books','藏书阁',b.group)}${bookTile(b,k,true)}<a href="#books" class="btn muted">回到全部书目</a></div>`;
 return `<div class="wrap sub">${titleBlock('藏书阁','从一个问题选书。展开「怎么读」，查看阅读提示、原书出处和对应课程。')}
 ${tabs(['全部','起步','公司','组合','心理','历史','人物故事'].map(x=>[x,x]),id||'全部','阅读主题')}
 <div class="books">${id==='人物故事'?VOICES.map(v=>voice(v)).join(''):BOOKS.map((b,i)=>!id||id==='全部'||id===b.group?bookTile(b,i):'').join('')}</div></div>`
}
function studyPage(){
 const notes=Object.entries(state.notes).filter(([k,v])=>v.trim()&&COURSE[k-1]);
 const last=nextUnit();
 return `<div class="wrap sub study">${titleBlock('我的学习',memoryOnly?'浏览器存储受限。本页仍可学习，请在离开前导出记录。':'学习记录仅保存在当前浏览器。换设备、切换在线与离线版本或清理浏览器数据前，请先备份进度。')}
 <div class="studystats">${progress()}<span>买入前核对 ${state.ready.filter(Boolean).length} / 6 项</span><div class="actions"><a class="btn primary" href="${last?'#lesson/'+last:'#lab/decision'}">${last?'学习第'+DAYS[last-1]+'课':'回顾买入前检查'}</a><button class="btn muted" data-act="export">${icon('download')}导出文字版</button></div></div>
 <details class="backups"><summary>备份进度或从其他设备恢复</summary><p>「导出文字版」适合阅读和打印。要继续学习，请下载 JSON 备份，把文件带到另一台设备或另一个版本，打开「我的学习」恢复。文件只由当前浏览器读取，含笔记，请自行保管。</p><div class="actions"><button class="btn muted" data-act="backup">${icon('download')}下载进度备份</button><button class="btn muted" data-act="restore">从文件恢复</button><input hidden type="file" accept=".json,application/json" id="read-backup" aria-label="选择进度备份"></div></details>
 <div class="lesson-list">${COURSE.map((c,i)=>`<a href="#lesson/${i+1}"><span>第${DAYS[i]}课　${c.name}</span><span>${completed(i+1)?icon('check')+'已完成':c.check.filter((q,j)=>state.answers[(i+1)+'-'+j]===q[2]).length+' / 2 题'}</span></a>`).join('')}</div>
 <div class="study-lists"><div><h2>我的收藏</h2>${state.marked.length?state.marked.map(x=>`<div class="saved-item"><a href="#${x}">${x.startsWith('books/')?'《'+BOOKS[+x.split('-')[1]].title+'》':COURSE[+x.split('/')[1]-1].name}</a>${mark(x)}</div>`).join(''):'<p>课程页和书目上都有收藏按钮。</p><a href="#books" class="ref">浏览藏书阁</a>'}</div>
 <div><h2>学习笔记</h2>${notes.length?notes.map(([k,v])=>`<div class="saved-note">${miniUnit(+k,'/notes')}<p>${esc(v)}</p></div>`).join(''):'<p>每课小测下方可以写下你的推理。</p><a href="#lesson/1" class="ref">从第一课开始记录</a>'}</div></div>
 <div class="actions"><a class="btn muted" href="#lab/decision">买入前检查</a><button class="bare" data-act="clear">清除本机学习记录</button></div></div>`
}
function termList(q='',only=0){
 const needle=norm(q);
 const items=TERMS.map(([t,s,d,u],i)=>({t,s,d,u,i,score:score(needle,t+' · '+s,d)})).filter(x=>(!only||only===x.u)&&x.score).sort((a,b)=>b.score-a.score);
 return items.length?`<p class="term-summary">找到 ${items.length} 个术语</p><div class="terms-grid">${items.map(x=>`<details><summary>${x.t} <small>${x.s}</small></summary><p>${x.d}</p>${miniUnit(x.u)}</details>`).join('')}</div>`:'<div class="empty"><p>没有匹配的术语。试试「分红」「市盈率」或「ETF」。</p><button class="btn muted" data-act="all-terms">查看全部</button></div>'
}
function norm(s){return String(s).normalize('NFKC').toLowerCase().replace(/[\s·/]/g,'')}
function score(needle,title,description){
 if(!needle)return 1;
 const names=title.split(/[·、]/).map(norm);
 if(names.includes(needle))return 5;
 const match=s=>/^[a-z]+$/.test(needle)?s.split(/[^a-z]+/).some(word=>word.startsWith(needle)):s.includes(needle);
 if(names.some(t=>t.startsWith(needle)))return 4;
 if(names.some(match))return 3;
 return match(norm(description))?1:0
}
function termsPage(id){
 const only=Number(id)||0;
 return `<div class="wrap sub">${titleBlock('术语表','80 个常见词，点开看白话解释。输入中文、英文缩写或关键词即可查找。')}
 <label class="find">${icon('search')}<input type="search" id="termquery" aria-label="搜索术语" placeholder="输入股息、PE、ETF…"></label>
 ${tabs([['0','全部'],...DAYS.map((d,i)=>[String(i+1),'第'+d+'课'])],String(only),'按课程筛选')}
 <div id="termlist">${termList('',only)}</div></div>`
}
function searchResult(q){
 const src=[
 ...COURSE.map((c,i)=>['第'+DAYS[i]+'课',c.name,'lesson/'+(i+1),c.ask+c.lead+c.sections.flat().join('')+c.note.join('')+FIGURES[i].title]),
 ...Object.entries(LABS).map(([id,l])=>['实验',l.title,'lab/'+id,l.intro]),
 ...TERMS.map(([t,s,d],i)=>['术语',t+(s?' · '+s:''),'term-'+i,d]),
 ...HISTORY.map(t=>['简史',t.year+' '+t.title,'history/'+t.year.split('–')[0],t.story+t.place]),
 ...BOOKS.map((b,i)=>['读物',b.title,'books/item-'+i,b.author+b.question+b.guide]),
 ...VOICES.map((v,i)=>['人物',v.name,'voice-'+i,v.quote+v.story])];
 const needle=norm(q);
 const hits=needle?src.map(x=>[x,score(needle,x[1],x[3])]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]):[src[0],src[2],src.find(x=>x[2]==='lab/split'),src.find(x=>x[2]==='lab/settlement'),src.find(x=>x[2]==='lab/drop')];
 return (needle?'<small>找到 '+hits.length+' 项</small>':'<small>试试这些内容</small>')+hits.map(([k,t,r])=>{
 const inner='<small>'+k+'</small><span>'+t.replace(' · ','　')+'</span>';
 return r.startsWith('term-')?'<button data-term="'+r.slice(5)+'">'+inner+'</button>':r.startsWith('voice-')?'<button data-voice="'+r.slice(6)+'">'+inner+'</button>':'<a href="#'+r+'">'+inner+'</a>'
 }).join('')+(hits.length?'':'<p>试试其他关键词，如「仓位」或「现金流」。</p>')
}
const modal=el('#popup');
function popup(title,body){
 modal.innerHTML='<div class="section-row"><h2 id="modalTitle">'+title+'</h2><button data-act="close" class="icobtn" aria-label="关闭">'+icon('close')+'</button></div>'+body;
 if(!modal.open)modal.showModal();
 document.body.classList.add('has-modal');
 modal.scrollTop=0;
 (el('input',modal)||el('button',modal)).focus()
}
modal.addEventListener('close',()=>document.body.classList.remove('has-modal'));
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
let searchMemory=null;
function searchBox(restore=false){
 popup('站内搜索','<label class="find">'+icon('search')+'<input aria-label="搜索全站" type="search" placeholder="搜课程、实验、人物、书籍、术语…"></label><div class="hits">'+searchResult('')+'</div>');
 const box=el('input',modal);
 box.oninput=e=>el('.hits',modal).innerHTML=searchResult(e.target.value);
 if(restore&&searchMemory){
  box.value=searchMemory.q;
  el('.hits',modal).innerHTML=searchResult(box.value);
  el('.hits',modal).children[searchMemory.index]?.focus({preventScroll:true});
  modal.scrollTop=searchMemory.y
 }
 searchMemory=null
}
function returnButton(b){
 const field=el('.find input',modal);
 if(field){
  searchMemory={q:field.value,y:modal.scrollTop,index:[...b.parentElement.children].indexOf(b)};
  return '<button class="back-results" data-act="results">返回搜索结果</button>';
 }
 return b.closest('dialog')?'<button class="back-results" data-act="vocab">返回本课术语</button>':''
}
function learnTerm(i,b){
 const [t,s,d,n]=TERMS[i],inUnit=mode==='lesson'&&n===+arg;
 popup(t,returnButton(b)+`<div class="prose term-pop"><small>${s||'第'+DAYS[n-1]+'课'}</small><p>${d}</p>${inUnit?'<button data-act="close" class="btn muted">继续阅读</button>':miniUnit(n)}</div>`)
}
function exportNotes(){
 const lines=['股海图志 · 学习记录','完成 '+count()+' / 8 课',''];
 COURSE.forEach((c,i)=>{
 const n=i+1;lines.push('第'+DAYS[i]+'课　'+c.name+'　'+(completed(n)?'已完成':'待复习'),c.ask);
 c.check.forEach(([q,op,ans,h],j)=>{
 const chosen=state.answers[n+'-'+j];
 lines.push('  '+q,'  我的回答　'+(op[chosen]||'尚未作答'),chosen===undefined?'':'  解析　'+h)
 });
 lines.push('笔记　'+(state.notes[n]||'尚未记录'),'')
 });
 lines.push('买入前核对',...tasks.map((t,i)=>(state.ready[i]?'[已核对] ':'[待核对] ')+t),'','我的收藏',...state.marked.map(x=>x.startsWith('books/')?BOOKS[+x.split('-')[1]].title+' '+BOOKS[+x.split('-')[1]].url:COURSE[+x.split('/')[1]-1].name));
 const u=URL.createObjectURL(new Blob(['\uFEFF'+lines.join('\r\n')],{type:'text/plain;charset=utf-8'}));
 const a=document.createElement('a');a.href=u;a.download='股海图志-学习记录.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast('已生成本机学习记录')
}
function downloadBackup(){
 const body=JSON.stringify({format:storageKey,created:new Date().toISOString(),record:state},null,2);
 const url=URL.createObjectURL(new Blob([body],{type:'application/json;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='股海图志-进度备份.json';document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),5000);
 toast('已生成本地备份，文件含笔记，请妥善保管')
}
async function loadBackup(input){
 const f=input.files[0];if(!f)return;
 input.value='';
 let next;
 try{
  if(f.size>512*1024)throw Error();
  const content=JSON.parse(await f.text());
  if(content.format!==storageKey)throw Error();
  next=decodeState(content.record);
  if(Object.keys(next.notes).length!==Object.keys(content.record.notes).length||
    Object.keys(next.answers).length!==Object.keys(content.record.answers).length||
    next.marked.length!==content.record.marked.length)throw Error()
 }catch{toast('无法识别，请选择本站生成的 JSON 进度备份。');return}
 if(!input.isConnected)return;
 const n=Object.values(next.notes).filter(s=>s.trim()).length;
 const done=COURSE.filter((c,i)=>c.check.every((q,j)=>next.answers[(i+1)+'-'+j]===q[2])).length;
 popup('恢复学习进度？','<div class="prose"><p>备份中有 '+done+' 课已完成、'+n+' 条笔记和 '+next.marked.length+' 个收藏。恢复会替换当前浏览器内的记录，包括答题和检查项。</p><p>如需保留现有进度，请先取消并备份。</p></div><div class="actions"><button class="btn muted" data-act="close">取消</button><button class="btn primary" id="restore">确认恢复</button></div>');
 el('#restore').onclick=()=>{
  state=next;save();views.clear();currentView='';modal.close();render();
  toast(memoryOnly?'已导入。浏览器限制存储，进度仅本次有效。':'已恢复学习记录')
 }
}
const actions={
 backup:downloadBackup,restore:()=>el('#read-backup').click(),
 search:searchBox,results:()=>searchBox(true),close:()=>modal.close(),export:exportNotes,
 toc:()=>popup('本课目录','<div class="hits">'+all('.toc>[data-go]').map(b=>b.outerHTML).join('')+'</div>'),
 vocab:()=>popup('本课术语','<div class="hits">'+el('.toc .termcloud').innerHTML+'</div>'),
 menu:()=>popup('探索图志','<div class="hits">'+paths.concat([['study','我的学习']]).map(([k,t])=>'<a href="#'+k+'">'+t+'</a>').join('')+'</div>'),
 about:()=>popup('说明与资料来源',`<div class="prose"><p>为第一次接触股票的读者编写。建议按八课顺序读，调节实验参数，每课两题都答对后自动记为完成。可以随时跳读。</p>
 <p>远洋商行、盘口与收益均为虚构教学案例。第三课另选一份上市公司的历史年报练习读表。插图为 AI 创作的情境画。课程不接入实时行情或真实账户，不作个股推荐。涉及沪市交易的内容查阅于 2026 年 12 月，交易前请复核所在板块、最新规则和券商协议。</p>
 <p>历史、引文和实验附有来源。外部资料需要联网，书目介绍可能需付费购书。境外资料用来解释原理，交易规则以本地市场为准。笔记和进度仅保存到本浏览器，切换版本可在「我的学习」里手动备份与恢复。</p>
 <details><summary>主要参考资料（${Object.keys(SOURCES).length}）</summary><div class="refs">${Object.values(SOURCES).map(external).join('')}</div></details>
 <p class="font-note">标题使用 Noto Serif SC，数字使用 Crimson Pro。<a href="art/OFL.txt" download="股海图志-字体授权.txt">下载字体授权</a></p></div>`),
 'sea-motion':()=>actions.motion(),
 motion:()=>{state.motion=!state.motion;save();atlasMotion.sync();toast(state.motion?'动效已启用，仍遵循系统减少动效设置':'动效已关闭')},
 again:()=>{COURSE[+arg-1].check.forEach((_,i)=>delete state.answers[arg+'-'+i]);save();el('#questions').innerHTML=quiz(+arg);el('#quiz').scrollIntoView({block:'start'});el('#questions button').focus({preventScroll:true})},
 'all-terms':()=>{if(+arg)location.hash='terms';else{el('#termquery').value='';el('#termlist').innerHTML=termList();el('#termquery').focus()}},
 clear:()=>popup('清除本机学习记录？','<p>将清除这台设备上本版本的答题进度、收藏、检查项和笔记，无法撤销。若需留存，请先下载进度备份。</p><div class="actions"><button class="btn primary" data-act="close">取消</button><button class="btn muted" data-act="confirm-clear">确认清除</button></div>'),
 'confirm-clear':()=>{state=defaults();views.clear();currentView='';lastYear='';save();modal.close();render();toast('已清除本机学习记录')}
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');
 if(!b||b.disabled)return;
 const d=b.dataset;
 if(b.tagName==='A'){
  if(b.hash==='#main'){e.preventDefault();el('#main').focus();return}
  if(b.hash==='#history'&&lastYear&&mode!=='history'){b.hash='history/'+lastYear}
  if(b.getAttribute('href')?.startsWith('#')){
   if(modal.open)modal.close();
   if(b.hash===location.hash){e.preventDefault();if(b.hash.endsWith('/notes'))jumpNotes();else window.scrollTo(0,0)}
  }
  return
 }
 if(d.act&&actions[d.act])actions[d.act]();
 if(d.layout&&d.layout!==state.view){state.view=d.layout;save();atlasMotion.layout(d.layout)}
 if(d.go&&modal.open)modal.close();
 if(d.go)el('#'+d.go)?.scrollIntoView({behavior:atlasMotion.enabled()?'smooth':'instant',block:'start'});
 if(d.term!==undefined)learnTerm(+d.term,b);
 if(d.voice!==undefined){const v=VOICES[+d.voice];popup('人物故事',returnButton(b)+voice(v)+miniUnit(v.unit));el('details',modal).open=true}
 if(d.tab!==undefined){
   if(mode==='terms'){el('#termlist').innerHTML=termList(el('#termquery').value,+d.tab);all('[data-tab]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));arg=d.tab;history.replaceState(history.state,'','#terms/'+arg)}
   else location.hash=mode+'/'+encodeURIComponent(d.tab)
 }
 if(d.mark){
   const on=state.marked.includes(d.mark);
   if(on)state.marked=state.marked.filter(x=>x!==d.mark);else state.marked.push(d.mark);
   save();if(mode==='study')render(false);else{
    b.outerHTML=mark(d.mark);
    const saved=el('[data-mark="'+d.mark+'"]');
    saved?.focus({preventScroll:true});
    atlasMotion.enter(el('svg',saved),0,on?3:-5,240)
   }
   toast(on?'已取消收藏':'已放入「我的学习」')
 }
 if(d.answer){
   const n=+arg,was=completed(n),index=+d.answer.split('-')[1];
   state.answers[d.answer]=+d.choice;save();
   const oldTop=b.getBoundingClientRect().top;
   el('#questions').innerHTML=quiz(n);
   const newButton=el('[data-answer="'+d.answer+'"][data-choice="'+d.choice+'"]');
   window.scrollBy(0,newButton.getBoundingClientRect().top-oldTop);
   newButton.focus({preventScroll:true});
   atlasMotion.enter(el('.quiz-result',newButton.closest('fieldset')),0,6,240);
   if(completed(n)&&!was)toast(count()===8?'八课全部完成，去我的学习回顾吧':'第'+DAYS[n-1]+'课完成，'+count()+' / 8 课')
   else if(state.answers[d.answer]!==COURSE[n-1].check[index][2])toast('看看解析，可以重新选择')
 }
});
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!modal.open&&!e.target.closest('textarea,input,[contenteditable]')){e.preventDefault();searchBox()}
});
modal.addEventListener('cancel',e=>{
 const back=el('.back-results',modal);
 if(back){e.preventDefault();back.click()}
});
const views=new Map();
let currentView='',lastYear='',serial=0;
const generation=Date.now()+'-';
function viewKey(){
 try{
  if(!history.state?.atlasKey)history.replaceState({...history.state,atlasKey:generation+(++serial)},'');
  return history.state.atlasKey
 }catch{return location.hash||'#home'}
}
function rememberPage(){
 if(!currentView)return;
 const main=el('#main');
 const anchor=all('.reading,.lab,.insight,#quiz,#notes,.source-box,.book-item,.terms-grid details,.history-text,.voice',main).find(a=>a.getBoundingClientRect().bottom>86);
 const baseTop=anchor?.getBoundingClientRect().top;
 views.set(currentView,{
  y:window.scrollY,query:el('#termquery')?.value,
  opened:all('details',main).map(d=>d.open),
  ranges:all('[type=range]',main).map(r=>r.value),
  report:el('[data-sim="report"]',main)?.dataset.selection,
  frames:all('[data-sim="frame"]',main).map(l=>Array.from(l.dataset.picks||'')),
  figures:all('[data-plate] [aria-pressed="true"]',main).map(b=>b.dataset.variant),
  anchor:anchor?anchor.id:'',baseTop,
  rail:el('.years')?.scrollLeft,side:el('.unit-aside')?.scrollTop
 });
 if(views.size>80)views.delete(views.keys().next().value)
}
function jumpNotes(){
 el('[data-note]')?.focus({preventScroll:true});
 el('#notes')?.scrollIntoView({block:'start'})
}
function recallPage(s){
 const main=el('#main'),q=el('#termquery');
 if(q&&s.query){q.value=s.query;q.dispatchEvent(new Event('input'))}
 all('details',main).forEach((d,i)=>{if(i<s.opened.length)d.open=s.opened[i]});
 all('[type=range]',main).forEach((r,i)=>{if(s.ranges[i]!==undefined){r.value=s.ranges[i];r.dispatchEvent(new Event('input'))}});
 all('[data-sim="frame"]',main).forEach((l,i)=>{for(const pick of s.frames[i]||[])el('[data-opt="'+pick+'"]',l)?.click()});
 all('[data-plate]',main).forEach((plate,i)=>el('[data-variant="'+s.figures[i]+'"]',plate)?.click());
 if(s.report)el('[data-sim="report"]',main)?.restoreReport(s.report);
 if(s.rail&&el('.years'))el('.years').scrollLeft=s.rail;
 if(s.side&&el('.unit-aside'))el('.unit-aside').scrollTop=s.side;
 const a=s.anchor&&document.getElementById(s.anchor);
 const y=a&&s.y>20?window.scrollY+a.getBoundingClientRect().top-s.baseTop:s.y;
 window.scrollTo(0,y)
}
function render(toStart=true){
 const from=mode,year=lastYear;
 if(toStart){rememberPage();currentView=viewKey()}
 if(modal.open)modal.close();
 let hash='';try{hash=decodeURIComponent(location.hash.slice(1))}catch{}
 [mode,arg='']=hash.split('/');
 if(![...paths.map(p=>p[0]),'lesson','study'].includes(mode)||mode==='lesson'&&!/^[1-8]$/.test(arg)){mode='home';arg=''}
 if(mode==='books'&&!/^(全部|起步|公司|组合|心理|历史|人物故事|item-\d+)$/.test(arg))arg='';
 if(mode==='books'&&arg.startsWith('item-')&&!BOOKS[+arg.slice(5)])arg='';
 if(mode==='terms'&&!/^[0-8]$/.test(arg))arg='';
 if(mode==='lab'&&!Object.keys(LABS).includes(arg))arg='';
 document.documentElement.classList.toggle('still',!state.motion);
 header();
 const content={home,history:historyPage,lab:labPage,books:booksPage,terms:termsPage,study:studyPage,lesson:()=>lesson(+arg)}[mode](arg);
 const main=el('#main');main.innerHTML=content;main.className='page-'+mode;
 document.title=(el('h1',main)?.textContent||'从一股开始')+' · 股海图志';
 all('[data-sim]',main).forEach(initLab);
 all('[data-plate]',main).forEach(initPlate);
 if(mode==='study')el('#read-backup').onchange=e=>loadBackup(e.target);
 const note=el('[data-note]',main);
 if(note)note.oninput=()=>{state.notes[arg]=note.value;save();el('#saved').textContent=memoryOnly?'仅本次有效':'已保存到本机'};
 if(mode==='terms')el('#termquery').oninput=e=>el('#termlist').innerHTML=termList(e.target.value,+arg);
 if(toStart){main.focus({preventScroll:true});window.scrollTo(0,0)}
 if(mode==='history'){
  lastYear=el('.years [aria-current]')?.hash.split('/')[1]||'';
  const rail=el('.years'),y=el('[aria-current]',rail);if(y){rail.scrollLeft=y.offsetLeft-rail.clientWidth/2+y.offsetWidth/2;rail.scrollTop=y.offsetTop-rail.clientHeight/2+y.offsetHeight/2}
 }
 if(toStart){
  const previous=views.get(currentView);
  if(previous)recallPage(previous);
  else if(mode==='lesson'&&hash.split('/')[2]==='notes')jumpNotes();
 }
 atlasMotion.mount(from,year,toStart&&!views.has(currentView)&&!hash.endsWith('/notes'));
}
history.scrollRestoration='manual';
window.addEventListener('hashchange',()=>render());
render();
