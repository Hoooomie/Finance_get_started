'use strict';
const fmt=(x,d=0)=>Number(x).toLocaleString('zh-CN',{minimumFractionDigits:d,maximumFractionDigits:d});
const money=(x,d=2)=>(x<0?'−':'')+'¥'+fmt(Math.abs(x),d);
const pct=(x,d=1)=>fmt(x,d)+'%';
const signed=(x,d=1)=>Math.abs(x)<1e-9?pct(0,d):Math.abs(x)<.5/10**d?(x<0?'负值，幅度小于 ':'正值，幅度小于 ')+pct(1/10**d,d):(x>0?'+':'')+pct(x,d);
const el=(selector,root=document)=>root.querySelector(selector);
const all=(selector,root=document)=>Array.from(root.querySelectorAll(selector));
const signClass=x=>x<0?'down':x>0?'up':'';
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const big=(label,val,hint='',tone='')=>`<div class="metric"><span>${label}</span><strong class="${tone}">${val}</strong>${hint?'<p>'+hint+'</p>':''}</div>`;
const rows=arr=>`<dl class="breakdown">${arr.map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+b+'</dd></div>').join('')}</dl>`;
const say=(s,warn=false)=>`<div class="explain ${warn?'warn':''}">${s}</div>`;
function bars(list){
 const max=Math.max(1,...list.map(d=>Math.abs(d[1])));
 return '<div class="bars">'+list.map(([name,v,label,color])=>`<div><span>${name}</span><span>${label||money(v,0)}</span></div><div class="track"><i class="${color||(v<0?'lossbar':'')}" style="transform:scaleX(${Math.abs(v)/max})"></i></div>`).join('')+'</div>'
}
function curve(series,labels,desc) {
 const vals=series.flat(),min=Math.min(...vals,0),max=Math.max(...vals,1);
 const coords=row=>row.map((y,i)=>[16+348*i/(row.length-1),126-109*(y-min)/(max-min)]);
 const svg=series.map((row,i)=>{
 const dots=coords(row),p=dots.map(d=>d.join(',')).join(' ');
 return `<polygon fill="${i?'var(--aqua)':'var(--gold)'}" opacity=".07" points="16,126 ${p} 364,126"/><polyline points="${p}" stroke="${i?'var(--aqua)':'var(--gold)'}" fill="none" stroke-linejoin="round" stroke-width="2.8"/>`+dots.map(([x,y],k)=>row.length<=6||k===row.length-1?`<circle cx="${x}" cy="${y}" r="4.6" fill="${i?'var(--aqua)':'var(--gold)'}" stroke="var(--control)" stroke-width="1.8"/>`:'').join('')
 }).join('');
 return `<div class="curve"><svg viewBox="0 0 380 136" role="img" aria-label="${desc}">${[18,54,90,126].map(y=>`<path d="M16 ${y}h348" stroke="var(--label-deep)" stroke-dasharray="2 5" opacity=".35"/>`).join('')}${svg}</svg><div>${labels.map(l=>'<span>'+l+'</span>').join('')}</div></div>`
}
// All currency components in this example are rounded independently to the cent.
// Whole-lot trades have integral yuan amounts. Rates are in hundred-thousandths.
function roundFee(amount,rate){return Math.floor((amount*Math.round(rate*100000)+500)/1000)/100}
function tradeCalc(buy,sell,lots,rate){
 const n=lots*100,A=Math.round(buy*100)*lots,B=Math.round(sell*100)*lots;
 const comm=x=>Math.max(5,roundFee(x,rate/10000));
 const buyComm=comm(A),sellComm=comm(B),a=roundFee(A,.00001),b=roundFee(B,.00001),tax=roundFee(B,.0005);
 const cost=Math.round((A+buyComm+a)*100)/100;
 const net=Math.round((B-sellComm-b-tax-cost)*100)/100;
 let low=Math.round(buy*100),high=low*2+100;
 while(low<high){
   const mid=Math.floor((low+high)/2),val=mid*lots;
   if(Math.round((val-comm(val)-roundFee(val,.00001)-roundFee(val,.0005)-cost)*100)>=0)high=mid;
   else low=mid+1;
 }
 const fee=buyComm+sellComm+a+b+tax;
 return {A,B,n,buyComm,sellComm,a,b,tax,cost,net,fee,breakEven:low/100};
}
const LABS={
 share:{title:'分红能拿多少？',unit:1,icon:'pie',intro:'远洋商行有 1 万股，你花 1,000 元认购了 100 股。调一调今年的经营结果和分红率。',inputs:[
 ['今年净利润','元',-50000,100000,1000,20000],['分红占当年利润','%',0,100,5,40],['另发新股，你未跟投','股',0,10000,500,0]],
 quick:[['不分红',20000,0,0],['增发一倍',20000,40,10000],['亏损航程',-10000,40,0]],
 result(p,d,e){
 const share=100/(10000+e),div=Math.max(0,p)*d/100;
 return big('你分到的税前现金',money(div*share),'持股比例 '+pct(100*share,3))+
 bars([['本期净利润',p],['全体现金分红',div,null,'aqua'],['当期留存变动',p-div]])+
 say(p<0?'本期亏损，不动用以往积累时，本期分配为零。公司权益减少，你手中的股份也可能贬值。':d===0?'公司留用全部当期利润。持股比例与分红率决定不同的事情。':money(div,0)+' × '+fmt(100)+' ÷ '+fmt(10000+e)+' = '+money(div*share)+'。'+(e?'新股与旧股一同分配。持股被稀释，但增发也为公司带来了资金。':'留存利润可能投资新航线，能否带来回报仍取决于经营。'))
 },method:'股东现金分红 = 本期用于分配的利润 × 持股数 ÷ 分配时总股数。假设同股同权、利润可分且现金充足，忽略历年亏损、公积金、税款与其他分配限制。增发款不计入净利润。',src:'stocks'},
 split:{title:'同样是 13%，怎么算？',unit:1,icon:'scale',intro:'同一个项目，三种互斥的约定。先看按实收收入算，再看按利润算，最后看持股并参与分红时能收到多少现金。',inputs:[
 ['本期已收营业收入','元',0,100000,500,30000],['分成前各项成本','元',0,100000,500,20000],['利润中实际派发的比例','%',0,100,5,40],['你约定的比例','%',1,100,.5,13,1]],
 quick:[['收入不错，利润很薄',30000,29000,40,13],['全部留用',30000,20000,0,13],['项目亏损',15000,23000,40,13]],
 result(revenue,cost,payout,ratio){
  const profit=revenue-cost,available=Math.max(profit,0);
  const revMoney=revenue*ratio/100,earnMoney=available*ratio/100,dist=available*payout/100;
  const cash=dist*ratio/100;
  return big('若按持股比例分红，到手税前现金',money(cash),'分成前项目盈亏 '+money(profit,0))+
  bars([['按实收收入',revMoney,money(revMoney)],['按正利润',earnMoney,money(earnMoney)],['按持股比例分红',cash,money(cash),'aqua']])+
  say('假设商定比例为 '+pct(ratio,1)+'，项目实际派发 '+money(dist)+'。'+(profit<=0?'没有可分的本期利润。按收入分成仍可能产生付款义务，会加重项目的资金压力。':payout===0?'即使当期赚钱，决定全部留用时也没有现金分红。':'三行代表三种不同约定，不能合计。持股还涉及表决、增发稀释与退出时的价值。'))
 },method:'简化项目模型，视本期收入已全额收回。利润口径为收入减分成前约定成本，亏损不分摊给参与人，股权情形假设有足够的可分配利润与现金且按持股比例派发。不计历史亏损、公积金、税费及结算时差。实际分配取决于企业形式、章程与具体约定，可对照《公司法》第 56、210 条。',src:'company'},
 match:{title:'一笔限价单怎么成交？',unit:2,icon:'layers',intro:'虚拟卖盘只有三档。试着降低买入限价，观察成交量和平均价。',inputs:[
 ['买入限价','元',9.97,10.08,.01,10.02,2],['想买的数量','股',100,900,100,200]],
 quick:[['买不到',9.99,200],['只成交部分',10.02,500],['吃完三档',10.05,600]],
 result(p,n){
 const offers=[[10,100],[10.02,200],[10.05,300]];
 let remain=n,total=0,last=0;
 const out=offers.map(([price,size],i)=>{
 const take=price<=p?Math.min(size,remain):0;
 remain-=take;total+=take*price;if(take)last=price;
 return [`卖${DAYS[i]}　${fmt(price,2)} 元 × ${size} 股`,take?'成交 '+take+' 股':'未成交']
 });
 return big(remain===n?'限价低于所有卖单':remain?'部分成交':'全部成交',fmt(n-remain)+' 股','剩余 '+remain+' 股未成交')+rows(out.concat([['成交均价',total?money(total/(n-remain),3):'无成交'],['成交额（未计费用）',money(total)]]))+
 say(total?'价格更低的卖单优先成交，最后一笔成交价 '+money(last)+'。'+(remain?'余量可能排队等候，是否再成交取决于后来的卖方。':'你的限价是愿意出的上限。'):'若没人愿意按这个价格卖，委托可以一直没有成交。')
 },method:'模拟连续竞价的一次买入，简化为三档静止有效卖盘。忽略其他订单、申报价格范围校验、延迟和费用。成交均价 = 成交额 ÷ 实际成交量。',src:'market'},
 cash:{title:'账面利润去哪了？',unit:3,icon:'book',intro:'交货确认收入 10 万元，全年付现成本费用 8 万元，期初有现金 3 万元。试试客户延迟付款会怎样。',inputs:[['当期收款比例','%',0,100,5,60]],
 quick:[['全部收回',100],['刚好付清',50],['资金短缺',30]],
 result(p){
 const end=30000+p*1000-80000;
 return big(end<0?'待填补的资金缺口':'付清费用后现金',money(Math.abs(end),0),'账面净利润仍为 20,000 元',end<0?'down':'')+
 bars([['经营收款',p*1000],['尚未收回',100000-p*1000,null,'aqua'],[end<0?'如期付清时的经营净现金流':'经营现金净流量',p*1000-80000]])+
 say(end<0?'期初有 30,000 元，又收回 '+fmt(p*1000)+' 元。要付清 80,000 元，还差 '+fmt(-end)+' 元。商行需要催收欠款、筹资或协商延期付款。':end===0?'全部现金刚好用于付清账单，没有应急余量。':'期初现金 30,000 元，加上收款，减去付现 80,000 元。未收金额记入应收账款，之后还要看能否收回。',end<0)
 },method:'简化为一家无负债公司的一笔业务，年初资产还有一艘账面 7 万元的船。不计税费、折旧、坏账准备和其他现金流，成本都需要当期付现。',src:'sec'},
 report:{title:'读一份真实的航运年报',unit:3,icon:'scroll',intro:'看看中远海控的历史数据。选一个指标，把 2024 年分别和前一年、前两年比较。先留意单位和调整口径。',special:'report',method:'数据摘自中远海运控股股份有限公司 2024 年报摘要第 6 页表 3.1。2022、2023 年取本期报告所列调整后比较数。因同一控制下企业合并，公司重述了比较报表。原表单位为人民币元，图表除以一亿后保留两位。变化率以未取整原数计算。只作历史读表练习，不推算未来。',src:'cosco'},
 ddm:{title:'股息折回今天值多少？',unit:4,icon:'scale',intro:'用稳定增长股利模型试算。把永续增长率慢慢调高，看看什么时候模型会失去意义。',inputs:[
 ['下一年每股股息','元',0,3,.1,.8,2],['要求年回报率','%',3,20,.5,10,1],['股息永续年增长','%',-3,12,.5,2,1]],
 quick:[['增长停滞',.8,10,0],['要求更高回报',.8,12,2],['模型失效',.8,8,8]],
 result(d,r,g){
 if(!d)return big('永久没有股息','模型不适用')+say('假设从零股息按固定比例增长，所有未来股息都是零。不能因此断言企业没有价值，可另看回购或未来自由现金流。');
 if(r<=g)return big('超出模型边界','无法估算','要求回报率必须高于永续增长率。','down')+say('此时未来股息折回今天后，逐年累加也得不到有限的总和。先检验长期假设，难以成立时可研究分阶段估值。',true);
 const val=d*100/(r-g);
 const diffs=[r+2,r,r-2];
 return big('假设成立时的每股现值',money(val),fmt(d,2)+' ÷ ('+pct(r,1)+' − '+pct(g,1)+')')+
 rows(diffs.map(rate=>['要求回报 '+pct(rate,1),rate>g?money(d*100/(rate-g)):'不收敛']))+
 say(r-g<=2?'两个比率太接近了。微小的估计误差就会把结果放大很多倍，不能把它当目标价。':'同样的股息，要求回报越高，今天的折算值越低。请再测一次更保守的增长情景。',r-g<=2)
 },method:'戈登增长模型 P = D₁ ÷ (r − g)。下一年股息已给定，股息以后永久按 g 增长，折现率 r 恒定且 r > g。适合用来理解稳定派息的假设，未考虑税费、回购和增长阶段变化。',src:'model'},
 multiple:{title:'盈利涨了，持股还会亏吗？',unit:4,icon:'trend',intro:'以 20 元买入一股，买入时每股收益 2 元，市盈率 10 倍。改变一年后的盈利和市场愿意给的倍数。',inputs:[['一年后每股收益','元',.1,5,.1,2.4,2],['一年后市盈率','倍',1,25,1,7],['期间每股现金分红','元',0,2,.1,.8,2]],
 quick:[['盈利涨、股价跌',2.4,7,.8],['估值上升',2,15,.8],['盈利缩水',1,8,.2]],
 result(e,m,d){
 const end=Math.round(e*100)*m/100,ret=(Math.round(e*100)*m+Math.round(d*100)-2000)/20;
 return big('税费前持有期回报',signed(ret),'每股收益变化 '+signed((e/2-1)*100),signClass(ret))+
 bars([['买入价',20,money(20)],['期末股价',end,money(end)],['含分红总值',end+d,money(end+d),'aqua']])+
 say('期末股价 '+fmt(e,2)+' × '+m+' = '+money(end)+'。'+(ret<0&&e>2?'每股盈利增加了，但市场愿付的倍数降得更多，分红也没弥补差价。':'把股价变动与实际收到的分红合起来计算，避免只盯着一项。'))
 },method:'持有期回报 = (卖出价 + 持有期现金分红 − 买入价) ÷ 买入价。假设股价不复权，期末已除息，分红未再投资，不含交易税费。市盈率和盈利均为情景假设。',src:'stocks'},
 budget:{title:'我有多少钱能承受风险？',unit:5,icon:'wallet',intro:'用示例金额划出生活底线。各项互不重叠，未到账的奖金、项目分成和授信额度都先排除。',inputs:[
 ['可动用现金','元',0,100000,500,10000],['近期学费等确定支出','元',0,50000,500,6000],['到期债务','元',0,30000,500,0],['另留应急储备','元',0,30000,500,3000]],
 quick:[['有学费压力',8000,6000,500,3000],['刚好覆盖',10000,6000,1000,3000]],
 result(a,b,c,d){
 const rem=a-b-c-d;
 return big(rem<0?'必要资金缺口':'扣除预留后的余额',money(Math.abs(rem),0),'余额不等于应买股票的金额',rem<0?'down':'')+
 rows([['可动用现金',money(a,0)],['需保留金额',money(b+c+d,0)]])+
 say(rem<=0?'这组数字下没有多余资金。先确保必要开支和偿债有着落，仍可使用本站做无本金模拟。':'若余额全部损失，未来计划是否仍能照常执行？没想清楚之前可以继续观察或只做纸上记录。',rem<=0)
 },method:'初步余额 = 可动用现金 − 近期确定支出 − 到期债务 − 单独预留的应急储备。应急储备取决于家庭支持、必要开支和收入稳定性。这里只算一笔静态余额，没有评估个人适当性。输入仅供本次试算。',src:'budget'},
 drop:{title:'跌多少，要涨多少才回本？',unit:5,icon:'trend',intro:'从 10,000 元开始，分别调节下跌和反弹幅度。观察上涨率和下跌率的分母。',inputs:[['先下跌','%',0,100,1,50],['随后反弹','%',0,300,5,50]],
 quick:[['各 20%',20,20],['刚好回本',50,100],['本金归零',100,100]],
 result(d,g){
 const low=10000-d*100,end=(100-d)*(100+g);
 return big('反弹后的总值',money(end),'累计回报 '+signed((end/10000-1)*100,2),signClass(end-10000))+
 curve([[10000,low,end]],['起点 10,000','低点 '+fmt(low),'反弹 '+fmt(end)],'原本金一万元，低点 '+fmt(low)+' 元，反弹后 '+fmt(end)+' 元')+
 say(d===100?'本金归零后，无法靠同一笔本金的上涨回到高点。':('低点需要涨 <b>'+pct(d/(100-d)*100,2)+'</b> 才能回本。'+(end<10000?'目前还差 '+money(10000-end)+'。':end>10000?'目前高于起点 '+money(end-10000)+'。':'目前恰好回本。')))
 },method:'期末值 = 本金 × (1 − 跌幅) × (1 + 反弹幅度)。所需回本涨幅 = 跌幅 ÷ (1 − 跌幅)。假设无出入金、税费与分红。图只连接三次观测。',src:'risk'},
 growth:{title:'复利、费用与购买力',unit:5,icon:'clock',intro:'一次放入 10,000 元，比较两条相同毛回报、不同费用的路径。把毛回报调成负数也试一次。',inputs:[['假设年毛回报','%',-10,15,.5,5,1],['每年按年末资产扣费','%',0,3,.1,1,1],['假设年通胀率','%',0,8,.5,2,1],['持有年数','年',1,40,1,20]],
 quick:[['低费率',5,.2,2,20],['较高费用',5,2,2,20],['持续亏损',-3,1,2,10]],
 result(r,f,i,n){
 const raw=Array.from({length:n+1},(_,y)=>10000*((1+r/100)**y));
 const net=raw.map((v,y)=>v*((1-f/100)**y));
 return big('扣费后名义终值',money(net[n],0),'按今天的购买力约 '+money(net[n]/((1+i/100)**n),0))+
 curve([raw,net],['现在','第 '+n+' 年'],'未扣费 '+money(raw[n])+'，扣费后 '+money(net[n]))+
 rows([['金线 · 未扣费',money(raw[n])],['青线 · 扣费后',money(net[n])],['终值差距',money(raw[n]-net[n])]])+
 say('实际年回报约 '+signed(((1+r/100)*(1-f/100)/(1+i/100)-1)*100,2)+'。终值差包含费用带来的后续复利变化。恒定回报只用于演示。')
 },method:'税前终值 = 10,000 × [(1 + 毛回报率) × (1 − 年费率)] 的 n 次方。再除以 (1 + 通胀率) 的 n 次方得到实际购买力。假定无新增资金，现实费率计提时点和回报路径会不同。',src:'grow'},
 mix:{title:'一艘船，还是一支船队？',unit:6,icon:'layers',intro:'用 10,000 元比较全买一家航运公司、混合持有和只持宽基三种假设。宽基指跨行业的一篮子股票。',inputs:[
 ['航运个股仓位','%',0,100,5,30],['个股期间涨跌','%',-100,100,5,-60],['宽基期间涨跌','%',-60,60,5,5]],
 quick:[['公司遇险',30,-60,5],['一起下跌',30,-45,-25],['个股大涨',30,80,5]],
 result(w,a,b){
 const r=(a*w+b*(100-w))/100;
 return big('混合组合期间回报',signed(r),'航运个股 '+w+'%　宽基 '+(100-w)+'%',signClass(r))+
 bars([['全买航运股',10000+100*a],['混合持有',10000+100*r,null,'aqua'],['只持宽基',10000+100*b]])+
 say((a>b?'这次航运股表现较好，分散放弃了部分潜在上涨。':a<b?'这次航运股落后，降低其权重会减轻影响。':'两者表现相同，改权重没有改变结果。')+(a<0&&b<0?' 两种资产都下跌，混合持有仍会亏损。':' 权重只描述持有比例，不代表收益保证。'))
 },method:'组合回报 = 个股权重 × 个股回报 + 宽基权重 × 宽基回报。假定均为含息总回报，期间未交易，不计费用。此处只比较一个时期的结果，不能据此推断长期相关性或最优仓位。',src:'balance'},
 fees:{title:'一笔交易的真实成本',unit:7,icon:'calculator',intro:'模拟沪市主板普通 A 股，分两个交易日各成交一笔。佣金万 2.5 表示成交额的 0.025%，按每笔最低 5 元估算。',inputs:[
 ['买入单价','元',1,100,.01,10,2],['卖出单价','元',.5,120,.01,10,2],['买卖手数','手',1,100,1,1],['含规费佣金（万分之）','',.6,30,.1,2.5,1]],
 quick:[['原价卖出',10,10,1,2.5],['卖 10.10 元',10,10.1,1,2.5],['卖 10.11 元',10,10.11,1,2.5],['放大到 30 手',10,10,30,2.5]],
 result(b,s,l,r){
 const t=tradeCalc(b,s,l,r);
 return big(t.n+' 股交易净盈亏',money(t.net),'净收益率 '+signed(100*t.net/t.cost,3),signClass(t.net))+
 rows([['买入实际支出',money(t.cost)],['未扣费买卖价差',money(t.B-t.A)],['买 / 卖佣金',money(t.buyComm)+' / '+money(t.sellComm)],['双向过户费合计',money(t.a+t.b)],['卖出印花税',money(t.tax)],['交易费用共计',money(t.fee)],['最低回本卖价',money(t.breakEven)+' / 股']])+
 say('卖出到账 '+money(t.B-t.sellComm-t.b-t.tax)+'，减去买入支出。'+(t.buyComm===5?'小额交易碰到最低佣金，成本占本金的比例可能较高。':'含规费佣金已包含经手费、证管费。'))
 },method:'按 2026 年 12 月查阅的沪市 A 股费用口径，过户费按成交额 0.001% 双向计，印花税按 0.05% 仅卖出计。每笔每项四舍五入至分，逐分寻找净盈亏不低于零的最低卖价。假设全额成交，无分红、利息和滑点，不判断价格路径能否成交。实际以券商协议和交割单为准。',src:'stockcn'},
 settlement:{title:'含分红，最后赚了多少钱？',unit:7,icon:'wallet',intro:'远洋商行每股 10 元，买 100 股，佣金按万 2.5、每笔最低 5 元。除息后卖出，和同一笔钱的另一种用法比较。',inputs:[
 ['卖出单价','元',.5,25,.01,9.2,2],['每股税前分红','元',0,2,.01,.8,2],['持有整月数','月',1,36,1,2],['替代方案同期净回报','%',-30,30,.5,0,1]],
 quick:[['分红抵消价差',9.2,.8,2,0],['超过一年',9.2,.8,13,0],['赚了却落后',10.2,.2,6,5],['遇上大跌',5,0,6,1]],
 result(s,div,months,alt){
  const t=tradeCalc(10,s,1,2.5),taxRate=months<=1?20:months<=12?10:0;
  const grossCents=Math.round(div*100)*t.n,taxCents=Math.round(grossCents*taxRate/100);
  const netCents=Math.round(t.net*100)+grossCents-taxCents;
  const other=Math.sign(alt)*Math.round(Math.round(t.cost*100)*Math.round(Math.abs(alt)*10)/1000);
  const gap=(netCents-other)/100;
  return big('含税费与分红的净盈亏',money(netCents/100),'持有 '+months+' 个月 · 净回报 '+signed(netCents/t.cost,2),signClass(netCents))+
  rows([['买入总支出',money(t.cost)],['未扣费价差',money(t.B-t.A)],['交易税费',money(-t.fee)],['税前分红',money(grossCents/100)],['红利税（'+taxRate+'%）',money(-taxCents/100)],['卖出及分红净收回',money(t.cost+netCents/100)],['替代方案净盈亏',money(other/100)],['相对多赚或少赚',money(gap)]])+
  say((gap>0?'比替代方案多得 '+money(gap)+'。':gap<0?'比替代方案少得 '+money(-gap)+'。':'两种方式期末金额相同。')+(netCents>0&&gap<0?'即使账户赚钱，也可能错过更好的结果。':'比较时也要看两种方案承担的风险、资金占用与取用难度。'))
 },method:'按沪市主板普通 A 股示例，佣金含规费，双向过户费 0.001%，卖出印花税 0.05%，各项按分取整。假设个人从公开市场买入，在登记日持股，收到一次现金分红，随后整笔卖出。用整月简化持股期限，实务按登记结算记录和实际持有期限确定。净盈亏 = 价差 + 税前现金分红 − 红利税 − 买卖税费。分红不再投资，不使用复权价。替代方案按相同买入总支出和同一期间的净回报计算，不作年化。',src:'tax'},
 frame:{title:'换个说法，你还会这样选吗？',unit:8,icon:'brain',intro:'两道虚拟选择题。按第一反应作答，没有标准答案。',special:'frame',method:'改编自卡尼曼 2002 年诺奖演讲中的问题 2 和 3。为方便比较，加入了不同的初始金额。两道题的最终金额与概率完全相同，一次选择无法诊断你的风险偏好。',src:'behavior'},
 decision:{title:'买入前的六项检查',unit:8,icon:'list',intro:'用一家你熟悉的公司做纸上练习。每一项都能拿出依据时再勾选，内容自动保存在当前浏览器。',special:'decision',method:'自查用于帮助发现信息缺口。即使全部勾选，也没有预测盈利或完成个人风险评估。可以保留观察、继续学习或不交易。',src:'foundation'}
};
const tasks=[
 '交完学费、生活费和债务后，我仍留有应急金，投入全部亏掉也不影响生活。',
 '我能用两句话说清公司如何赚钱，知道这笔买入款付给谁。',
 '我查了公司公告、合并报表和审计意见，能解释利润与现金流的差别。',
 '我试过不同的买入价格和悲观情景，算过交易费用与可能损失的金额。',
 '我比较了分散持有和保留现金的得失，并写下会推翻自己判断的证据。',
 '我从监管官网核对过机构和交易渠道，了解申报、退出和退市规则。'
];
function labMarkup(id,standalone=false){
 const l=LABS[id];
 const sliders=(l.inputs||[]).map(([name,unit,min,max,step,initial,dec],i)=>{
 const key='field-'+id+i;
 return `<div class="range-group"><div><label for="${key}">${name}${unit?'（'+unit+'）':''}</label><input class="value-box" type="number" inputmode="decimal" min="${min}" max="${max}" step="${step}" value="${initial.toFixed(dec||0)}" data-ix="${i}" aria-label="${name}数值"></div><input id="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${initial}" data-ix="${i}"><div class="ends"><span>${fmt(min,dec||0)}</span><span>${fmt(max,dec||0)}</span></div></div>`
 }).join('');
 return `<section class="lab ${l.special?'special':''}" id="sim-${id}" data-sim="${id}"><div class="lab-heading"><h${standalone?'1':'2'}>${l.title}</h${standalone?'1':'2'}><button class="bare" data-act="reset-lab">${icon('reset')} 重置</button></div>
 <p class="lab-intro">${l.intro}</p>
 <div class="lab-pair">${l.special?'':`<div class="controls"><button class="live-summary" type="button" data-detail><span></span><b>查看明细 ↓</b></button>${sliders}<div class="presets">${l.quick.map(([txt],i)=>`<button data-preset="${i}">${txt}</button>`).join('')}</div><small class="validation" role="status"></small></div>`}<div class="lab-out" aria-live="polite" aria-atomic="true"></div></div>
 <details class="method"><summary>计算方法与适用范围</summary><p>${l.method}</p>${external(SOURCES[l.src])}</details></section>`
}
function frameExperiment(out){
 const qs=[['手上有 1,000 元。','保留 1,000 元','各一半机会赚 150 元或亏 100 元'],['手上有 1,100 元。','确定损失 100 元','各一半机会赚 50 元或亏 200 元']];
 const answers=[];
 function draw(){
  out.closest('[data-sim]').dataset.picks=answers.join('');
  const i=answers.length;
  out.innerHTML=i===2?`<h3>${answers[0]===answers[1]?'两次选择一致':'你改变了选择'}</h3>
  <p>两次选择的最终结果其实一样。确定方案都留下 1,000 元，另一种方案都是一半概率留下 1,150 元、一半概率留下 900 元。</p>
  ${rows(answers.map((v,k)=>['第 '+(k+1)+' 题',v?'选择承担波动':'选择确定金额']))}
  ${say('有波动的方案，平均值为 1,025 元，但单次可能只剩 900 元。你愿不愿承受这种结果，和你对这笔钱的用途有关。改变描述也可能影响选择，这叫框架效应。')}`:
  `<h3>${i+1} / 2　${qs[i][0]}</h3><div class="answers">${qs[i].slice(1).map((x,j)=>`<button data-opt="${j}">${x}</button>`).join('')}</div>`;
  all('[data-opt]',out).forEach(b=>b.onclick=()=>{answers.push(+b.dataset.opt);draw(); (el('button',out)||out).focus({preventScroll:true})});
 }
 out.tabIndex=-1;draw()
}
function printDecision(out){
 out.innerHTML='<div class="checklist">'+tasks.map((t,i)=>`<label><input type="checkbox" ${state.ready[i]?'checked':''}><span>${t}</span></label>`).join('')+'</div><div class="decision-status"></div><div class="actions"><button class="btn muted" data-act="export">'+icon('download')+'导出学习记录</button></div>';
 const inputs=all('input',out);
 function update(){
  const n=inputs.filter(a=>a.checked).length;
  el('.decision-status',out).innerHTML=say('<b>已核对 '+n+' / 6 项。</b> '+(n===6?'可以把依据写进学习笔记，一段时间后复查。勾完清单也可能亏钱。':'尚不确定的项目可以留空。先查原始材料，等信息充分再决定。'))
 }
 inputs.forEach((a,i)=>a.onchange=()=>{state.ready[i]=a.checked;save();update()});update()
}
// CNY, COSCO SHIPPING Holdings 2024 annual report summary, table 3.1.
// The comparative years use the restated figures from that same publication.
const statementTable=[
 ['营业收入',[391058496607.18,175452975431.13,233859078966.99],'营收记录这段时间确认的业务收入。接下来可以看集装箱业务的运量和单价，区分增长来自销量还是价格。'],
 ['归母净利润',[109703065983.39,23860168952.59,49100495233.55],'归母净利润指归属于上市公司股东的净利润。它没有告诉你公司会分出多少现金，也没有给出下一年的利润。'],
 ['经营现金净流量',[196814775064.25,22583829373.50,69312919440.49],'这里是合并现金流量表中的经营活动现金流量净额。归母利润只计归属母公司股东的部分，两项口径不同，不能简单相减当作欠款。']
];
function reportExperiment(box,out){
 out.innerHTML='<div class="report-head"><b>中远海控 · 2024 年报摘要</b>'+external(SOURCES.cosco)+'</div>'+
  '<div class="plate-options" role="group" aria-label="年报指标">'+statementTable.map(([name],i)=>'<button data-indicator="'+i+'">'+name+'</button>').join('')+'</div>'+
  '<div class="report-chart"></div><div class="compare-row">2024 年对比 <div class="plate-options" role="group" aria-label="比较年份"><button data-base="1">2023 年</button><button data-base="0">2022 年</button></div></div>'+
  '<div class="report-answer" aria-live="polite"></div>';
 let indicator=1,base=1;
 function read(){
  const previous=atlasMotion.measure(out);
  const [lbl,v,learn]=statementTable[indicator];
  const d=(v[2]/v[base]-1)*100;
  const value=x=>fmt(x/1e8,2)+' 亿元';
  box.dataset.selection=indicator+'-'+base;
  all('[data-indicator]',out).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.indicator===indicator));
  all('[data-base]',out).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.base===base));
  el('.report-chart',out).innerHTML=bars(v.map((x,i)=>[(2022+i)+' 年'+(i<2?'（调整后）':''),x,value(x),i===2?'aqua':'']));
  el('.report-answer',out).innerHTML=big(lbl+'相较 '+(2022+base)+' 年',signed(d,2),'对比基数为 '+value(v[base]),signClass(d))+
  say((base?'2023 年的起点较低，改用 2022 年作参照，结论还一样吗？':'2024 年超过了 2023 年，但仍低于 2022 年。这里算的是两年间的总变化。')+' '+learn)
  atlasMotion.changed(out,previous)
 }
 all('[data-indicator]',out).forEach(b=>b.onclick=()=>{indicator=+b.dataset.indicator;read()});
 all('[data-base]',out).forEach(b=>b.onclick=()=>{base=+b.dataset.base;read()});
 box.restoreReport=key=>{[indicator,base]=key.split('-').map(Number);read()};
 el('[data-act="reset-lab"]',box).onclick=()=>box.restoreReport('1-1');
 read()
}
function initLab(box){
 const l=LABS[box.dataset.sim],out=el('.lab-out',box),reset=el('[data-act="reset-lab"]',box);
 if(l.special==='report'){reportExperiment(box,out);return}
 if(l.special==='frame'){frameExperiment(out);reset.onclick=()=>frameExperiment(out);return}
 if(l.special==='decision'){
  printDecision(out);reset.onclick=()=>{state.ready=[];save();printDecision(out)};return
 }
 const inputs=all('[type=range]',box),num=all('[type=number]',box),note=el('.validation',box);
 function render(editing=-1,animate=false){
  const previous=animate?atlasMotion.measure(out):null;
  inputs.forEach((e,i)=>{
   const v=+e.value;
   if(i!==editing)num[i].value=v.toFixed(l.inputs[i][6]||0);
   e.style.setProperty('--fill',100*(v-e.min)/(e.max-e.min)+'%')
  });
  const values=inputs.map(e=>+e.value);
  all('[data-preset]',box).forEach((b,i)=>b.setAttribute('aria-pressed',values.every((v,j)=>v===l.quick[i][j+1])));
  out.innerHTML=l.result(...values);
  const metric=el('.metric',out),sticky=el('.live-summary span',box);
  if(metric)sticky.innerHTML=el('span',metric).outerHTML+el('strong',metric).outerHTML
  atlasMotion.changed(out,previous)
 }
 function set(vals){inputs.forEach((e,i)=>e.value=vals[i]);note.textContent='';render(-1,true)}
 inputs.forEach((e,i)=>{
  e.oninput=()=>{note.textContent='';render()};
  num[i].oninput=()=>{
   if(num[i].value===''||!num[i].validity.valid){note.textContent='请输入 '+e.min+' 至 '+e.max+' 之间的有效数字，步长 '+e.step+'。结果暂用上一次有效值。';return}
   note.textContent='';e.value=num[i].value;render(i)
  };
  num[i].onblur=()=>{const ok=num[i].value!==''&&num[i].validity.valid;render();if(!ok)note.textContent='超出范围或精度，已恢复上次有效值。'};
  num[i].onkeydown=ev=>{if(ev.key==='Enter')num[i].blur()}
 });
 all('[data-preset]',box).forEach(b=>b.onclick=()=>set(l.quick[+b.dataset.preset].slice(1)));
 out.tabIndex=-1;
 el('[data-detail]',box).onclick=()=>{
  out.focus({preventScroll:true});
  out.scrollIntoView({block:'start',behavior:atlasMotion.enabled()?'smooth':'instant'})
 };
 reset.onclick=()=>set(l.inputs.map(a=>a[5]));render()
}
