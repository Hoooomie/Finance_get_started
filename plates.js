'use strict';
// One visual question per lesson. Every scene is a hypothetical worked example.
const PLATE_COLORS=['var(--gold)','var(--aqua)','var(--graph-ref)','var(--red)'];
function plateSvg(desc,content,h=157){
 return '<svg class="folio-svg" role="img" viewBox="0 0 308 '+h+'" aria-label="'+esc(desc)+'" fill="none" xmlns="http://www.w3.org/2000/svg">'+content+'</svg>'
}
function tag(x,y,s,c='var(--paper)',size=13,a='middle'){
 return '<text text-anchor="'+a+'" font-size="'+size+'" x="'+x+'" y="'+y+'" fill="'+c+'">'+s+'</text>'
}
function guide(y,x1=12,x2=296){
 return '<path d="M'+x1+' '+y+'H'+x2+'" stroke="var(--label-deep)" stroke-dasharray="2 4" opacity=".38"/>'
}
function pathTrace(points,i=0){
 return '<polyline class="tracing" pathLength="1" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" stroke="'+PLATE_COLORS[i]+'" points="'+points.map(p=>p.join(',')).join(' ')+'"/>'+points.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3.1" stroke="var(--graph-shade)" stroke-width="1.1" fill="'+PLATE_COLORS[i]+'"/>').join('')
}
const FIGURES=[
 {
  after:1,title:'你的 100 股在哪里？',modes:['认购时','增发后'],draw(k){
   const cells=Array.from({length:k?125:100},(_,i)=>{
    const x=15+Math.floor(i/10)*13,y=14+i%10*13;
    return '<rect rx="2.3" x="'+x+'" y="'+y+'" width="10" height="10" fill="'+(i===0?PLATE_COLORS[0]:i>=100?PLATE_COLORS[1]:'var(--muted-deep)')+'"/>'
   }).join('');
   return [plateSvg(k?'125 格中，你持有一格，比例为 0.8%':'100 格中，你持有一格，比例为 1%',cells+tag(237,40,'你的占比')+tag(237,80,k?'0.8%':'1%',PLATE_COLORS[0],30)+tag(237,112,k?'100 / 12,500':'100 / 10,000','var(--label)',14)),k?'新发的 25 格由其他人认购。你手里还是 100 股，只是每格占整个公司的比例变小了。':'每格代表 100 股，金色这一格属于你。全体股东的 100 格合起来，恰好是 1 万股。']
  }
 },
 {
  after:2,title:'一根 K 线，两种走法',modes:['先涨后跌','先跌后涨'],draw(k){
   const c=PLATE_COLORS[0],coords=k?[[72,103],[111,134],[163,19],[203,49]]:[[72,103],[111,19],[163,134],[203,49]];
   const anchors=[[19,'高 10.8'],[49,'收 10.5'],[103,'开 10.0'],[134,'低 9.7']];
   const grid=anchors.map(([y,l])=>guide(y,64,289)+tag(4,y+4,l,'var(--label)',13,'start')).join('');
   return [plateSvg('开盘 10 元，收盘 10.5 元，最高 10.8 元，最低 9.7 元。',grid+pathTrace(coords,1)+'<path d="M254 19V134" stroke="'+c+'" stroke-width="2"/><rect x="241" y="49" width="26" height="54" rx="2" fill="'+c+'"/>'+tag(137,159,'盘中路径（元）')+tag(254,159,'日 K 线',c),170),k?'开盘后先跌到 9.70 元，再升到 10.80 元。四个价格都没变，右边这根 K 线和刚才完全相同。':'开盘后先升到 10.80 元，再跌到 9.70 元，最后收在 10.50 元。换条路径，留意右边的日 K 线。']
  }
 },
 {
  after:2,title:'年末的资产多在了哪里？',modes:['收回六成','全部收回'],draw(k){
   const row=(y,vals,title)=>tag(10,y-8,title,'var(--paper)',13,'start')+vals.map((v,i)=>{
    if(!v)return '';
    const x=10+24*vals.slice(0,i).reduce((a,b)=>a+b,0);
    return '<rect x="'+x+'" y="'+y+'" width="'+(v*24-2)+'" height="29" rx="4" fill="'+PLATE_COLORS[i]+'"/>'+tag(x+v*12-1,y+20,v,'var(--underwater)',15)
   }).join('');
   const legend=['现金','应收款','商船'].map((s,i)=>'<circle cx="'+(51+i*91)+'" cy="147" r="4" fill="'+PLATE_COLORS[i]+'"/>'+tag(62+i*91,152,s,'var(--label)',13,'start')).join('');
   return [plateSvg('年初资产 10 万，年末 12 万。现金占比随客户付款进度变化。',row(25,[3,0,7],'年初　10 万元')+row(90,k?[5,0,7]:[1,4,7],'年末　12 万元')+legend,164),k?'剩余 4 万元到账，应收款换成现金。利润仍是 2 万元，年末资产总额也没有增加。':'利润增加了 2 万元，但现金从 3 万降到 1 万。年末还有 4 万元在客户手里。']
  }
 },
 {
  after:1,title:'同样的 110 元，等多久？',modes:['折现率 5%','折现率 10%'],draw(k){
   const rate=k?.1:.05,years=[1,3,5,10],cash=years.map(y=>110/Math.pow(1+rate,y));
   const bars=cash.map((v,i)=>{
    const x=19+73*i,h=.87*v;
    return '<rect class="growbar" x="'+x+'" y="'+(127-h)+'" width="50" height="'+h+'" rx="5" fill="'+PLATE_COLORS[i===0?0:1]+'" opacity="'+(1-i*.117)+'"/>'+tag(x+25,119-h,fmt(v,2),'var(--pale)',13)+tag(x+25,149,years[i]+' 年后')
   }).join('');
   return [plateSvg('按 '+pct(rate*100,0)+' 折现，收到 110 元的时间越晚，今天的等价值越低。',[40,83,127].map(y=>guide(y)).join('')+bars),'若 '+(k?'要求年回报 10%':'要求年回报 5%')+'，十年后收到的 110 元，折到今天约合 '+fmt(cash[3],2)+' 元。四根柱子代表四种到账时间，不能加在一起。']
  }
 },
 {
  after:2,title:'同样赚 10%，你经历了什么？',modes:['平稳上涨','途中大跌'],draw(k){
   const vals=k?[100,120,60,90,110]:[100,102,105,108,110];
   const dots=vals.map((v,i)=>[32+61*i,138-(v-50)*1.53]);
   const texts=dots.map(([x,y],i)=>tag(x,y-10,vals[i],i===2&&k?PLATE_COLORS[3]:'var(--caption)',14)).join('');
   return [plateSvg('期初 100，期末 110。'+(k?'从 120 跌到 60，最大回撤 50%。':'观察点之间全程上行。'),guide(dots[0][1])+pathTrace(dots,k?3:0)+texts+tag(32,151,'起点')+tag(276,151,'终点')),k?'从 120 跌到 60，按图中观察点算，最大回撤为 50%。如果那时急需用钱，就无法享有终点的回报。':'把期初资产记为 100，期末变成 110。按图中观察点算，期间最大回撤为零。试试另一条也以 110 收尾的路径。']
  }
 },
 {
  after:1,title:'同样持有十家企业',modes:['同一行业','分属五个行业'],draw(k){
   const tile=Array.from({length:10},(_,i)=>{
    const x=12+(i%5)*36,y=18+Math.floor(i/5)*62,shock=!k||i%5===0;
    return '<g transform="translate('+x+' '+y+')"><rect x="0" y="0" width="31" height="51" rx="6" fill="'+PLATE_COLORS[shock?3:1]+'" opacity=".23"/><g stroke="'+PLATE_COLORS[shock?3:1]+'" stroke-width="1.5"><path d="M8 32V11h15v21M5 32h21M12 17h2m3 0h2m-7 5h2m3 0h2"/></g>'+tag(15,45,['航','食','电','药','农'][k?i%5:0],PLATE_COLORS[shock?3:1],10)+'</g>'
   }).join('');
   return [plateSvg(k?'十家等权公司中，两家航运企业各跌三成，组合下跌百分之六。':'十家航运公司各跌三成，组合下跌三成。',tile+tag(250,48,'组合跌幅')+tag(250,90,k?'6%':'30%',PLATE_COLORS[3],28),147),k?'两家航运企业各占 10%，各跌 30%，其余八家不变，组合损失 6%。同一事件也可能波及其他行业。':'假设航运成本上升，十家等权航运公司都跌了 30%。公司名字虽多，整个组合仍承受同一种风险。']
  }
 },
 {
  after:1,title:'交易日里，订单到哪一步了？',modes:['开盘','盘中','收盘','盘后'],draw(k){
   const slots=[
    ['09:15 – 09:25','集合竞价','09:20 起至开盘集合竞价结束，上交所交易系统不接受撤单申报。'],
    ['09:30 – 11:30','连续竞价','下午 13:00 至 14:57 恢复连续竞价。价格优先，同价按时间先后排队。'],
    ['14:57 – 15:00','集合竞价','收盘集合竞价期间不接受撤单。尚未成交的竞价委托不会自动转入盘后。'],
    ['15:05 – 15:30','盘后固定价格交易','沪市 A 股依收盘价按时间优先撮合收盘定价委托。15:00 仍停牌的股票不参加。']
   ];
   const line='<path d="M37 110H271" stroke="var(--label-deep)" stroke-width="1.5" opacity=".55"/>'+this.modes.map((m,i)=>'<circle cx="'+(37+i*78)+'" cy="110" r="'+(k===i?7:4)+'" fill="'+PLATE_COLORS[k===i?0:1]+'"/>'+tag(37+i*78,141,m,k===i?PLATE_COLORS[0]:'var(--hint)')).join('');
   return [plateSvg(slots[k][0]+' '+slots[k][1],tag(154,43,slots[k][0],PLATE_COLORS[0],26)+tag(154,76,slots[k][1],'var(--body)',16)+line),slots[k][2]]
  }
 },
 {
  after:0,title:'回测时，你能看见哪份财报？',modes:['3 月 1 日','4 月 30 日'],draw(k){
   const route='<path d="M28 89H280" stroke="var(--growth)" stroke-width="2" stroke-dasharray="3 4"/><path d="M28 89H'+(k?280:112)+'" stroke="var(--aqua)" stroke-width="2.5"/>';
   const dates=['12/31','03/01','04/20','04/30'].map((d,i)=>{
    const color=i===(k?3:1)?PLATE_COLORS[0]:!k&&i>1?'var(--muted)':PLATE_COLORS[1];
    return '<circle cx="'+(28+i*84)+'" cy="89" r="5" fill="'+color+'"/>'+tag(28+i*84,114,d,color,14)+tag(28+i*84,137,['年末','观察点','已公告','观察点'][i],color,12)
   }).join('');
   return [plateSvg(k?'四月三十日，年报已公布。':'三月一日，年报尚未公布。',tag(154,37,k?'年报已公开':'年报尚未公开',PLATE_COLORS[k?1:3],19)+route+dates),k?'假设公司在 4 月 20 日晚公布年报。到 4 月 30 日，可以用它研究之后的表现。测试期还要和训练期按时间分开。':'即使财报封面写着去年 12 月 31 日，3 月 1 日做判断时仍看不到 4 月 20 日才公布的数字。用上这些数字就是偷看未来。']
  }
 }
];
function figure(n){
 const f=FIGURES[n-1];
 return '<figure class="plate" data-plate="'+n+'"><figcaption>'+icon('layers')+'<span>'+f.title+'</span></figcaption><div class="plate-options" role="group" aria-label="'+f.title+'">'+f.modes.map((s,i)=>'<button data-variant="'+i+'" aria-pressed="'+(!i)+'">'+s+'</button>').join('')+'</div><div class="scene" aria-live="polite"></div></figure>'
}
function initPlate(box){
 const f=FIGURES[+box.dataset.plate-1],buttons=all('button',box);
 function draw(k){
  const [art,hint]=f.draw(k);
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===k)));
  el('.scene',box).innerHTML=art+'<p>'+hint+'</p>'
 }
 buttons.forEach((b,i)=>b.onclick=()=>draw(i));
 draw(0)
}
