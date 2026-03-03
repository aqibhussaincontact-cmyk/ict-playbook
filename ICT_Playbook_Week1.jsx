import { useState, useEffect, useCallback } from "react";

// ═══════════════════════════════════════
// ICT PLAYBOOK — Week 1 Multi-Page Course
// ═══════════════════════════════════════

const C = {
  bg: "#06090f", bgCard: "#0c1018", bgHover: "#111827",
  border: "#1a2035", borderL: "#253050",
  gold: "#d4a84b", goldDim: "#a07c2e", goldBg: "rgba(212,168,75,0.06)",
  blue: "#4e8cff", blueBg: "rgba(78,140,255,0.06)",
  green: "#3ddc84", greenDim: "#22a55b", greenBg: "rgba(61,220,132,0.06)",
  red: "#ff5252", redDim: "#c62828", redBg: "rgba(255,82,82,0.06)",
  orange: "#ffab40", purple: "#b388ff",
  text: "#e8edf5", dim: "#9ba8c2", muted: "#5e6d8a",
};
const F = {
  d: "'EB Garamond','Playfair Display',Georgia,serif",
  b: "'DM Sans',system-ui,sans-serif",
  m: "'JetBrains Mono','Fira Code',monospace",
};

// ── Copy Protection ──
function useCopyProtect() {
  useEffect(() => {
    const s = document.createElement("style");
    s.textContent = `*{-webkit-user-select:none!important;user-select:none!important}img{-webkit-user-drag:none;pointer-events:none}`;
    document.head.appendChild(s);
    const no = e => { e.preventDefault(); return false; };
    const noKey = e => {
      if ((e.ctrlKey||e.metaKey)&&"caups".includes(e.key)) { e.preventDefault(); return false; }
      if (e.key==="F12"||(e.ctrlKey&&e.shiftKey&&"IJC".includes(e.key))) { e.preventDefault(); return false; }
    };
    document.addEventListener("contextmenu",no);
    document.addEventListener("keydown",noKey);
    document.addEventListener("dragstart",no);
    document.addEventListener("copy",no);
    document.addEventListener("cut",no);
    return ()=>{
      document.head.removeChild(s);
      document.removeEventListener("contextmenu",no);
      document.removeEventListener("keydown",noKey);
      document.removeEventListener("dragstart",no);
      document.removeEventListener("copy",no);
      document.removeEventListener("cut",no);
    };
  },[]);
}

// ── Shared Components ──
const Pr = ({children})=><p style={{fontFamily:F.b,fontSize:15.5,lineHeight:1.82,color:C.dim,marginBottom:18,maxWidth:720}}>{children}</p>;
const B = ({children})=><strong style={{color:C.text,fontWeight:600}}>{children}</strong>;
const Go = ({children})=><span style={{color:C.gold,fontWeight:600}}>{children}</span>;
const Gr = ({children})=><span style={{color:C.green,fontWeight:600}}>{children}</span>;
const Rd = ({children})=><span style={{color:C.red,fontWeight:600}}>{children}</span>;
const ST = ({children})=><h4 style={{fontFamily:F.b,fontSize:16.5,color:C.gold,fontWeight:600,marginBottom:10,marginTop:28}}>{children}</h4>;

function NB({type="note",title,children}){
  const m={note:{c:C.gold,bg:C.goldBg,i:"📌",l:title||"ICT NOTE"},key:{c:C.blue,bg:C.blueBg,i:"🔑",l:title||"KEY CONCEPT"},tip:{c:C.green,bg:C.greenBg,i:"💡",l:title||"PRO TIP"},warn:{c:C.orange,bg:"rgba(255,171,64,0.06)",i:"⚠️",l:title||"IMPORTANT"},ref:{c:C.purple,bg:"rgba(179,136,255,0.06)",i:"🎬",l:title||"VIDEO REFERENCE"}};
  const v=m[type];
  return <div style={{background:v.bg,borderLeft:`3px solid ${v.c}`,borderRadius:"0 10px 10px 0",padding:"16px 20px",margin:"16px 0 22px",maxWidth:720}}>
    <div style={{fontSize:10,fontFamily:F.m,color:v.c,fontWeight:700,letterSpacing:1.5,marginBottom:8}}>{v.i} {v.l}</div>
    <div style={{fontSize:14.5,fontFamily:F.b,color:C.dim,lineHeight:1.7}}>{children}</div>
  </div>;
}

function BL({items}){return <div style={{margin:"12px 0 20px",maxWidth:720}}>{items.map((x,i)=><div key={i} style={{display:"flex",gap:10,marginBottom:10,fontSize:14.5,fontFamily:F.b,color:C.dim,lineHeight:1.65}}><span style={{color:C.gold,flexShrink:0,marginTop:1}}>▸</span><span>{x}</span></div>)}</div>;}

function VR({title,desc}){return <div style={{display:"flex",gap:12,padding:"12px 16px",background:"rgba(179,136,255,0.05)",border:`1px solid ${C.borderL}`,borderRadius:8,margin:"10px 0 20px",maxWidth:720,alignItems:"flex-start"}}><span style={{fontSize:18,flexShrink:0}}>🎬</span><div><div style={{fontSize:13,fontFamily:F.b,color:C.purple,fontWeight:600}}>{title}</div>{desc&&<div style={{fontSize:12,color:C.muted,marginTop:2}}>{desc}</div>}</div></div>;}

function CB({title,caption,children}){return <div style={{background:C.bgCard,border:`1px solid ${C.border}`,borderRadius:14,padding:"18px 14px 10px",margin:"20px 0 24px",maxWidth:720,overflow:"hidden"}}>{title&&<div style={{fontSize:10.5,fontFamily:F.m,color:C.gold,fontWeight:700,letterSpacing:1.2,marginBottom:14,textTransform:"uppercase"}}>{title}</div>}<div style={{display:"flex",justifyContent:"center",overflowX:"auto"}}>{children}</div>{caption&&<div style={{fontSize:12,fontFamily:F.b,color:C.muted,marginTop:10,textAlign:"center",fontStyle:"italic",lineHeight:1.5}}>{caption}</div>}</div>;}

// ── Candle Utilities ──
function mkS(data,pt=22,pb=32,sh=300){let mn=Infinity,mx=-Infinity;data.forEach(d=>{mn=Math.min(mn,d.l);mx=Math.max(mx,d.h)});const r=mx-mn||1;return v=>pt+((mx-v)/r)*(sh-pt-pb);}
function Cdl({x,o,h,l,c,w=14,sY}){const bull=c>=o,col=bull?C.green:C.red,yo=sY(o),yc=sY(c),yh=sY(h),yl=sY(l),t=Math.min(yo,yc),bt=Math.max(yo,yc),bh=Math.max(bt-t,1.8);return<g><line x1={x+w/2}y1={yh}x2={x+w/2}y2={yl}stroke={col}strokeWidth={1.1}/><rect x={x+1.5}y={t}width={w-3}height={bh}fill={col}rx={1}opacity={0.92}/></g>;}
function CC({data,w,h,pL=20,gap=2,cw=14,sY:ext,children}){const sY=ext||mkS(data,22,32,h);return<g>{Array.from({length:5},(_,i)=>{const y=22+(i/4)*(h-54);return<line key={i}x1={pL}y1={y}x2={w-10}y2={y}stroke={C.border}strokeWidth={0.4}strokeDasharray="3,4"opacity={0.35}/>})}{data.map((d,i)=><Cdl key={i}x={pL+i*(cw+gap)}o={d.o}h={d.h}l={d.l}c={d.c}w={cw}sY={sY}/>)}{children}</g>;}

// ═══ DIAGRAMS ═══

function DiagParadigm(){
  const w=560,h=250;
  return<svg viewBox={`0 0 ${w} ${h}`}width="100%"style={{maxWidth:580}}>
    <circle cx={185}cy={125}r={98}fill="rgba(255,82,82,0.05)"stroke={C.red}strokeWidth={1.5}strokeDasharray="6,4"/>
    <text x={185}y={52}textAnchor="middle"fill={C.red}fontSize={11}fontFamily={F.m}fontWeight="bold">UNINFORMED MONEY</text>
    {["Retail Traders","Indicators / Patterns","Supply & Demand Myths","90% Lose Money"].map((t,i)=><text key={i}x={185}y={105+i*15}textAnchor="middle"fill={C.muted}fontSize={9}fontFamily={F.m}>{t}</text>)}
    <text x={185}y={190}textAnchor="middle"fill={C.redDim}fontSize={8}fontFamily={F.m}>"We think WE drive price"</text>
    <circle cx={415}cy={125}r={58}fill="rgba(61,220,132,0.07)"stroke={C.green}strokeWidth={2}/>
    <text x={415}y={96}textAnchor="middle"fill={C.green}fontSize={11}fontFamily={F.m}fontWeight="bold">SMART MONEY</text>
    {["Banks / Institutions","Control Price Delivery","Quiet. No Social Media."].map((t,i)=><text key={i}x={415}y={118+i*15}textAnchor="middle"fill={C.dim}fontSize={9}fontFamily={F.m}>{t}</text>)}
    <text x={415}y={178}textAnchor="middle"fill={C.greenDim}fontSize={8}fontFamily={F.m}>"Everyone else is liquidity"</text>
    <path d="M295,125 L345,125"fill="none"stroke={C.gold}strokeWidth={2}markerEnd="url(#aG)"/>
    <defs><marker id="aG"markerWidth="8"markerHeight="6"refX="8"refY="3"orient="auto"><path d="M0,0 L8,3 L0,6"fill={C.gold}/></marker></defs>
    <text x={320}y={115}textAnchor="middle"fill={C.gold}fontSize={8}fontFamily={F.m}fontWeight="bold">PARADIGM</text>
    <text x={320}y={140}textAnchor="middle"fill={C.gold}fontSize={8}fontFamily={F.m}fontWeight="bold">SHIFT</text>
    <text x={280}y={240}textAnchor="middle"fill={C.muted}fontSize={8.5}fontFamily={F.m}>The small circle is the DRIVE SHAFT. The big circle is the FUEL.</text>
  </svg>;
}

function DiagFourConds(){
  const w=600,h=170;
  const bx=[{l:"CONSOLIDATION",s:"Accumulating Orders",c:C.blue,x:15},{l:"EXPANSION",s:"Impulse Price Swing",c:C.green,x:155},{l:"RETRACEMENT",s:"Pullback / OTE Zone",c:C.orange,x:305},{l:"REVERSAL",s:"Change of Direction",c:C.red,x:455}];
  return<svg viewBox={`0 0 ${w} ${h}`}width="100%"style={{maxWidth:620}}>
    {bx.map((b,i)=><g key={i}><rect x={b.x}y={18}width={130}height={70}rx={8}fill={b.c}opacity={0.06}stroke={b.c}strokeWidth={1.5}strokeDasharray="4,3"/><text x={b.x+65}y={44}textAnchor="middle"fill={b.c}fontSize={9.5}fontFamily={F.m}fontWeight="bold">{b.l}</text><text x={b.x+65}y={60}textAnchor="middle"fill={C.muted}fontSize={8}fontFamily={F.m}>{b.s}</text><text x={b.x+65}y={78}textAnchor="middle"fill={C.muted}fontSize={18}>{["▬","↗","↙","↩"][i]}</text>{i<3&&<path d={`M${b.x+133},53 L${b.x+152},53`}stroke={C.border}strokeWidth={1.5}markerEnd="url(#aG)"/>}</g>)}
    <text x={300}y={116}textAnchor="middle"fill={C.dim}fontSize={9.5}fontFamily={F.b}>The market can ONLY be in one of these four states at any given time.</text>
    <text x={300}y={134}textAnchor="middle"fill={C.gold}fontSize={8.5}fontFamily={F.m}>"It only takes a second or two to determine which condition you're in." — ICT</text>
  </svg>;
}

function DiagSwingStructure(){
  const w=640,h=290,cw=12,gap=2,pL=20;
  const d=[{o:100,h:103,l:96,c:97},{o:97,h:101,l:93,c:99},{o:99,h:106,l:98,c:105},{o:105,h:107,l:101,c:102},{o:102,h:104,l:99,c:103},{o:103,h:112,l:102,c:111},{o:111,h:118,l:110,c:117},{o:117,h:119,l:113,c:114},{o:114,h:116,l:110,c:112},{o:112,h:115,l:109,c:113},{o:113,h:122,l:112,c:121},{o:121,h:128,l:120,c:127},{o:127,h:132,l:126,c:131},{o:131,h:133,l:126,c:127},{o:127,h:129,l:123,c:125},{o:125,h:128,l:122,c:126},{o:126,h:134,l:125,c:133},{o:133,h:138,l:132,c:137},{o:137,h:140,l:135,c:136},{o:136,h:138,l:130,c:131},{o:131,h:133,l:126,c:127},{o:127,h:129,l:121,c:122},{o:122,h:126,l:119,c:124},{o:124,h:125,l:116,c:117},{o:117,h:123,l:116,c:121},{o:121,h:122,l:114,c:115}];
  const sY=mkS(d,18,35,h);const cx=i=>pL+i*(cw+gap)+cw/2;
  const sw=[[2,106,"SH","h",1],[4,99,"SL","l",1],[6,118,"HH","h",1],[9,109,"HL","l",1],[12,132,"HH","h",1],[15,122,"HL","l",1],[18,140,"HH","h",1],[24,116,"LL","l",0],[25,123,"LH","h",0],[26,114,"LL","l",0]];
  return<svg viewBox={`0 0 ${w} ${h}`}width="100%"style={{maxWidth:660}}>
    <CC data={d}w={w}h={h}pL={pL}gap={gap}cw={cw}sY={sY}>
      {sw.map(([i,v,lb,t,g],idx)=><g key={idx}><circle cx={cx(i)}cy={sY(v)}r={3.5}fill="none"stroke={g?C.green:C.red}strokeWidth={1.5}/><text x={cx(i)}y={t==="h"?sY(v)-10:sY(v)+15}textAnchor="middle"fill={g?C.green:C.red}fontSize={8.5}fontFamily={F.m}fontWeight="bold">{lb}</text></g>)}
      {[[2,6,106],[6,12,118],[12,18,132]].map(([a,b,v],i)=><g key={`b${i}`}><line x1={cx(a)}y1={sY(v)}x2={cx(b)}y2={sY(v)}stroke={C.green}strokeWidth={0.8}strokeDasharray="4,3"opacity={0.6}/><text x={(cx(a)+cx(b))/2}y={sY(v)-5}textAnchor="middle"fill={C.green}fontSize={7.5}fontFamily={F.m}>BOS ✓</text></g>)}
      <line x1={cx(15)}y1={sY(122)}x2={cx(22)}y2={sY(122)}stroke={C.red}strokeWidth={1.5}strokeDasharray="5,3"/>
      <text x={(cx(15)+cx(22))/2}y={sY(122)-6}textAnchor="middle"fill={C.red}fontSize={9}fontFamily={F.m}fontWeight="bold">CHoCH ✗</text>
      <rect x={pL+19*(cw+gap)}y={sY(138)}width={4*(cw+gap)}height={sY(121)-sY(138)}fill={C.redBg}rx={3}stroke={C.red}strokeWidth={0.5}strokeDasharray="3,3"/>
      <text x={pL+21*(cw+gap)}y={sY(121)+14}textAnchor="middle"fill={C.red}fontSize={7}fontFamily={F.m}>DISPLACEMENT</text>
    </CC>
    <rect x={15}y={h-18}width={w-30}height={15}fill={C.bgCard}rx={4}/>
    <text x={w/2}y={h-8}textAnchor="middle"fill={C.muted}fontSize={7.5}fontFamily={F.m}>BOS = continuation │ CHoCH = reversal warning │ HH/HL = Bullish │ LL/LH = Bearish</text>
  </svg>;
}

function DiagDealingRange(){
  const w=620,h=290,cw=13,gap=2,pL=22;
  const d=[{o:140,h:142,l:135,c:136},{o:136,h:139,l:130,c:132},{o:132,h:134,l:126,c:128},{o:128,h:131,l:124,c:125},{o:125,h:127,l:120,c:121},{o:121,h:128,l:120,c:127},{o:127,h:133,l:126,c:132},{o:132,h:138,l:131,c:137},{o:137,h:141,l:135,c:140},{o:140,h:146,l:139,c:145},{o:145,h:150,l:143,c:149},{o:149,h:155,l:148,c:154},{o:154,h:160,l:152,c:159},{o:159,h:161,l:153,c:154},{o:154,h:157,l:149,c:150},{o:150,h:153,l:145,c:147},{o:147,h:149,l:142,c:143},{o:143,h:146,l:138,c:140},{o:140,h:143,l:136,c:137},{o:137,h:140,l:132,c:134},{o:134,h:138,l:131,c:136},{o:136,h:142,l:135,c:141},{o:141,h:148,l:140,c:147}];
  const sY=mkS(d,18,30,h);
  return<svg viewBox={`0 0 ${w} ${h}`}width="100%"style={{maxWidth:640}}>
    <rect x={pL-5}y={sY(160)}width={w-pL}height={sY(140)-sY(160)}fill={C.redBg}rx={4}/>
    <text x={w-15}y={sY(160)+14}textAnchor="end"fill={C.red}fontSize={10}fontFamily={F.m}fontWeight="bold">PREMIUM</text>
    <text x={w-15}y={sY(160)+26}textAnchor="end"fill={C.muted}fontSize={8}fontFamily={F.m}>Sell zone — never buy here</text>
    <rect x={pL-5}y={sY(140)}width={w-pL}height={sY(120)-sY(140)}fill={C.greenBg}rx={4}/>
    <text x={w-15}y={sY(140)+14}textAnchor="end"fill={C.green}fontSize={10}fontFamily={F.m}fontWeight="bold">DISCOUNT</text>
    <text x={w-15}y={sY(140)+26}textAnchor="end"fill={C.muted}fontSize={8}fontFamily={F.m}>Buy zone — never sell here</text>
    <line x1={pL-5}y1={sY(140)}x2={w-15}y2={sY(140)}stroke={C.gold}strokeWidth={2}strokeDasharray="8,5"/>
    <text x={pL}y={sY(140)-5}fill={C.gold}fontSize={9}fontFamily={F.m}fontWeight="bold">50% EQUILIBRIUM</text>
    <CC data={d}w={w}h={h}pL={pL}gap={gap}cw={cw}sY={sY}>
      <circle cx={pL+20*(cw+gap)+cw/2}cy={sY(131)}r={5}fill="none"stroke={C.green}strokeWidth={2}/>
      <text x={pL+20*(cw+gap)+cw+6}y={sY(131)+4}fill={C.green}fontSize={8}fontFamily={F.m}fontWeight="bold">BUY</text>
      <circle cx={pL+12*(cw+gap)+cw/2}cy={sY(160)}r={5}fill="none"stroke={C.red}strokeWidth={2}/>
      <text x={pL+12*(cw+gap)+cw+6}y={sY(160)+4}fill={C.red}fontSize={8}fontFamily={F.m}fontWeight="bold">SELL</text>
    </CC>
    <text x={w/2}y={h-6}textAnchor="middle"fill={C.gold}fontSize={8}fontFamily={F.m}>"Above equilibrium = premium. Below = discount." — ICT</text>
  </svg>;
}

function DiagLiqSweep(){
  const w=640,h=290,cw=13,gap=2,pL=20;
  const d=[{o:120,h:124,l:118,c:122},{o:122,h:128,l:121,c:127},{o:127,h:135,l:126,c:134},{o:134,h:140,l:133,c:139},{o:139,h:141,l:133,c:134},{o:134,h:136,l:129,c:130},{o:130,h:133,l:127,c:131},{o:131,h:137,l:130,c:136},{o:136,h:141,l:135,c:140},{o:140,h:142,l:134,c:135},{o:135,h:137,l:130,c:131},{o:131,h:134,l:128,c:132},{o:132,h:138,l:131,c:137},{o:137,h:140,l:135,c:139},{o:139,h:141,l:134,c:135},{o:135,h:137,l:130,c:132},{o:132,h:136,l:130,c:135},{o:135,h:142,l:134,c:141},{o:141,h:148,l:140,c:143},{o:143,h:149,l:138,c:139},{o:139,h:140,l:130,c:131},{o:131,h:133,l:123,c:124},{o:124,h:126,l:118,c:119},{o:119,h:122,l:114,c:116},{o:116,h:118,l:110,c:112}];
  const sY=mkS(d,18,30,h);const cx=i=>pL+i*(cw+gap)+cw/2;
  return<svg viewBox={`0 0 ${w} ${h}`}width="100%"style={{maxWidth:660}}>
    <line x1={pL}y1={sY(141)}x2={cx(19)}y2={sY(141)}stroke={C.green}strokeWidth={1.2}strokeDasharray="5,3"opacity={0.7}/>
    <text x={pL+5}y={sY(141)-8}fill={C.green}fontSize={8.5}fontFamily={F.m}fontWeight="bold">EQUAL HIGHS — BSL pool $$$</text>
    <rect x={pL}y={sY(149)}width={cx(19)-pL+10}height={sY(141)-sY(149)}fill="rgba(61,220,132,0.08)"rx={3}/>
    <text x={(pL+cx(19))/2}y={sY(148)+10}textAnchor="middle"fill={C.greenDim}fontSize={7.5}fontFamily={F.m}>Buy Stops resting above</text>
    <CC data={d}w={w}h={h}pL={pL}gap={gap}cw={cw}sY={sY}>
      <circle cx={cx(19)}cy={sY(149)}r={7}fill="none"stroke={C.gold}strokeWidth={2.5}/>
      <text x={cx(19)+12}y={sY(149)-2}fill={C.gold}fontSize={10}fontFamily={F.m}fontWeight="bold">SWEEP!</text>
      <text x={cx(19)+12}y={sY(149)+10}fill={C.muted}fontSize={7.5}fontFamily={F.m}>SM fills SELL orders here</text>
      {[3,8,13].map(i=><circle key={i}cx={cx(i)}cy={sY(d[i].h)}r={3}fill={C.green}opacity={0.6}/>)}
    </CC>
    <text x={w/2}y={h-6}textAnchor="middle"fill={C.muted}fontSize={8}fontFamily={F.m}>"Equal highs are NOT resistance — they are a liquidity pool." — ICT</text>
  </svg>;
}

function DiagResistance(){
  const w=640,h=260,cw=10,gap=1,pL=15;
  const hi=[{o:120,h:124,l:118,c:122},{o:122,h:127,l:121,c:126},{o:126,h:129,l:123,c:124},{o:124,h:127,l:121,c:125},{o:125,h:131,l:124,c:130},{o:130,h:133,l:127,c:128},{o:128,h:131,l:125,c:129},{o:129,h:134,l:128,c:133},{o:133,h:136,l:130,c:131},{o:131,h:134,l:128,c:132},{o:132,h:137,l:131,c:135},{o:135,h:138,l:132,c:133},{o:133,h:136,l:130,c:134},{o:134,h:138,l:133,c:136}];
  const lo=[{o:120,h:122,l:118,c:119},{o:119,h:121,l:115,c:116},{o:116,h:126,l:115,c:125},{o:125,h:132,l:124,c:131},{o:131,h:138,l:130,c:137},{o:137,h:139,l:133,c:134},{o:134,h:136,l:132,c:135},{o:135,h:142,l:134,c:141},{o:141,h:147,l:140,c:146},{o:146,h:148,l:142,c:143},{o:143,h:145,l:141,c:144},{o:144,h:151,l:143,c:150},{o:150,h:156,l:149,c:155},{o:155,h:160,l:154,c:159}];
  const sL=mkS(hi,25,26,h),sR=mkS(lo,25,26,h),hw=w/2-10;
  return<svg viewBox={`0 0 ${w} ${h}`}width="100%"style={{maxWidth:660}}>
    <rect x={5}y={8}width={hw}height={h-18}fill="rgba(255,82,82,0.02)"rx={8}stroke={C.border}strokeWidth={1}/>
    <text x={hw/2}y={26}textAnchor="middle"fill={C.red}fontSize={9.5}fontFamily={F.m}fontWeight="bold">HIGH RESISTANCE</text>
    <text x={hw/2}y={40}textAnchor="middle"fill={C.muted}fontSize={7.5}fontFamily={F.m}>AVOID — choppy, many peaks & troughs</text>
    {hi.map((d,i)=><Cdl key={`h${i}`}x={pL+i*(cw+gap)}o={d.o}h={d.h}l={d.l}c={d.c}w={cw}sY={sL}/>)}
    <text x={hw/2}y={h-22}textAnchor="middle"fill={C.red}fontSize={8}fontFamily={F.m}>❌ Low probability</text>
    <rect x={hw+15}y={8}width={hw}height={h-18}fill="rgba(61,220,132,0.02)"rx={8}stroke={C.border}strokeWidth={1}/>
    <text x={hw+15+hw/2}y={26}textAnchor="middle"fill={C.green}fontSize={9.5}fontFamily={F.m}fontWeight="bold">LOW RESISTANCE</text>
    <text x={hw+15+hw/2}y={40}textAnchor="middle"fill={C.muted}fontSize={7.5}fontFamily={F.m}>TRADE THIS — clean, easy run</text>
    {lo.map((d,i)=><Cdl key={`l${i}`}x={hw+25+i*(cw+gap)}o={d.o}h={d.h}l={d.l}c={d.c}w={cw}sY={sR}/>)}
    {[5,9].map(i=><circle key={i}cx={hw+25+i*(cw+gap)+cw/2}cy={sR(lo[i].l)}r={4}fill={C.gold}opacity={0.9}/>)}
    <text x={hw+15+hw/2}y={h-22}textAnchor="middle"fill={C.green}fontSize={8}fontFamily={F.m}>✅ High probability</text>
  </svg>;
}

function DiagJudas(){
  const w=640,h=260,cw=12,gap=2,pL=20;
  const d=[{o:140,h:142,l:138,c:141},{o:141,h:143,l:140,c:142},{o:142,h:144,l:141,c:143},{o:143,h:148,l:142,c:147},{o:147,h:152,l:146,c:151},{o:151,h:154,l:149,c:150},{o:150,h:151,l:144,c:145},{o:145,h:147,l:140,c:141},{o:141,h:143,l:136,c:137},{o:137,h:139,l:133,c:134},{o:134,h:136,l:130,c:131},{o:131,h:137,l:130,c:136},{o:136,h:140,l:135,c:139},{o:139,h:140,l:133,c:134},{o:134,h:136,l:128,c:129},{o:129,h:131,l:124,c:125},{o:125,h:127,l:120,c:121},{o:121,h:123,l:116,c:117},{o:117,h:119,l:112,c:113}];
  const sY=mkS(d,18,30,h);const cx=i=>pL+i*(cw+gap)+cw/2;
  return<svg viewBox={`0 0 ${w} ${h}`}width="100%"style={{maxWidth:660}}>
    <rect x={pL-3}y={10}width={3*(cw+gap)+6}height={h-42}fill="rgba(179,136,255,0.04)"rx={4}/>
    <rect x={pL+3*(cw+gap)-3}y={10}width={8*(cw+gap)+6}height={h-42}fill="rgba(255,171,64,0.04)"rx={4}/>
    <rect x={pL+11*(cw+gap)-3}y={10}width={8*(cw+gap)+6}height={h-42}fill="rgba(61,220,132,0.04)"rx={4}/>
    <text x={cx(1)}y={h-20}textAnchor="middle"fill={C.purple}fontSize={8}fontFamily={F.m}fontWeight="bold">ASIAN</text>
    <text x={cx(7)}y={h-20}textAnchor="middle"fill={C.orange}fontSize={8}fontFamily={F.m}fontWeight="bold">LONDON</text>
    <text x={cx(15)}y={h-20}textAnchor="middle"fill={C.green}fontSize={8}fontFamily={F.m}fontWeight="bold">NEW YORK</text>
    <CC data={d}w={w}h={h}pL={pL}gap={gap}cw={cw}sY={sY}>
      <line x1={cx(3)-cw/2}y1={sY(154)+2}x2={cx(5)+cw/2}y2={sY(154)+2}stroke={C.red}strokeWidth={1.5}/>
      <text x={cx(4)}y={sY(154)-5}textAnchor="middle"fill={C.red}fontSize={8.5}fontFamily={F.m}fontWeight="bold">JUDAS SWING ↑</text>
      <text x={cx(4)}y={sY(154)-16}textAnchor="middle"fill={C.muted}fontSize={7}fontFamily={F.m}>Fake rally — TRAP</text>
      <line x1={cx(11)-cw/2}y1={sY(140)+2}x2={cx(12)+cw/2}y2={sY(140)+2}stroke={C.red}strokeWidth={1.5}/>
      <text x={cx(11.5)}y={sY(140)-5}textAnchor="middle"fill={C.red}fontSize={8}fontFamily={F.m}fontWeight="bold">NY JUDAS ↑</text>
      <text x={cx(16)}y={sY(125)-5}fill={C.green}fontSize={8.5}fontFamily={F.m}fontWeight="bold">REAL MOVE ↓</text>
    </CC>
    <text x={w/2}y={h-6}textAnchor="middle"fill={C.gold}fontSize={8}fontFamily={F.m}>"If it moves higher after 7am and the bias is bearish — that is manipulation." — ICT</text>
  </svg>;
}

// ═══ LESSON DATA ═══
const LESSONS=[
  {id:0,num:"1.1",title:"The Market Efficiency Paradigm"},
  {id:1,num:"1.2",title:"The Four Market Conditions"},
  {id:2,num:"1.3",title:"Market Structure — BOS & CHoCH"},
  {id:3,num:"1.4",title:"Premium, Discount & Equilibrium"},
  {id:4,num:"1.5",title:"Fair Valuation — The Market Maker's View"},
  {id:5,num:"1.6",title:"Impulse Price Swings & Displacement"},
  {id:6,num:"1.7",title:"Liquidity — The Foundation of Everything"},
  {id:7,num:"1.8",title:"High vs. Low Resistance Liquidity Runs"},
  {id:8,num:"1.9",title:"Market Protraction & The Judas Swing"},
  {id:9,num:"1.10",title:"Week 1 Exercises & Homework"},
];

// ═══ LESSON PAGE COMPONENTS ═══

function L0(){return<>
  <VR title="ICT Core Content — Month 1: How Market Makers Condition The Market" desc="The foundational teaching on the two groups in every market."/>
  <Pr>When you first sit down to trade, you come in with a belief that you are part of a large group of participants who collectively push price up and down through buying and selling pressure. This is the facade. ICT calls it the <B>Market Efficiency Paradigm</B>, and understanding it is the single most important shift you will make as a trader.</Pr>
  <Pr>There are exactly two groups in every market. The first is the <Rd>uninformed money</Rd> — retail traders, social media gurus, indicator-based systems, and everyone who believes retail participation drives price. ICT was part of this group himself early in his career, packing chatrooms on America Online teaching stochastic and RSI crossovers.</Pr>
  <Pr>The second group is <Gr>smart money</Gr> — banks, central banks, institutional liquidity providers. A small, quiet group. They don't have Twitter accounts flashing Lamborghinis. They quietly control the mechanism that makes price go up and down. ICT describes them as "the drive shaft" — the actual motor spinning the whole price engine.</Pr>
  <CB title="The Market Efficiency Paradigm" caption="The big circle thinks it drives price. The small circle actually does."><DiagParadigm/></CB>
  <Pr>ICT puts it bluntly: <Go>"The banks drive price. Whether you want to accept it or not, that's what's going on."</Go> The foreign exchange market is not a free auction — it is delivered by an algorithmic engine called the <B>Interbank Price Delivery Algorithm (IPDA)</B>. Now 90% electronic. It knows human behavior because it hasn't changed: fear and greed.</Pr>
  <Pr>The paradigm shift: stop thinking like a retail trader looking for indicator signals, and start thinking like a liquidity provider. When you adopt the smart money perspective, <B>everyone else becomes liquidity</B>. Their stop losses, pending orders, breakout entries — all fuel for institutional order filling.</Pr>
  <NB type="key"><B>The Smart Money Perspective:</B> Hold the view of a liquidity provider. The market is not random — it is engineered for the efficiency of the banks. Price is delivered to specific levels at specific times to facilitate institutional order filling.</NB>
  <Pr>You've felt it before: you enter a trade, it immediately goes against you, hits your stop, then reverses in your original direction. It wasn't random. The algorithm identified where your stop was and delivered price there to fill institutional orders.</Pr>
  <ST>The Interbank Price Delivery Algorithm (IPDA)</ST>
  <Pr>All modern markets are driven by this algorithm — it delivers price based on time and liquidity. It's not a person on the other side. It's a computer program designed to manage order flow for banks. Its fingerprints are predictable: order blocks, fair value gaps, liquidity sweeps, and time-specific behaviors.</Pr>
  <BL items={[<><B>It is not random.</B> Price is delivered to specific levels at specific times.</>,<><B>It is not supply and demand.</B> Banks set the price. They are the store owner.</>,<><B>It is not indicator-driven.</B> Indicators lag. ICT uses price alone.</>,<><B>It is manipulation.</B> "Every single minute detail is absolutely controlled." — ICT</>]}/>
  <NB type="note">ICT spent years in the uninformed circle himself. He's direct: <Go>"Get indicators out of your system. Get them off your charts."</Go> New traders have the advantage — they haven't been infected with "indicator-itis" yet.</NB>
</>;}

function L1(){return<>
  <VR title="ICT Core Content — Month 1: Elements Of A Trade Setup" desc="The four conditions and their institutional tool pairings."/>
  <Pr>Every market, on every timeframe, at every moment, exists in exactly one of four conditions. Identifying which one takes only a second — and determines everything about your approach.</Pr>
  <CB title="The Four Market Conditions" caption="Each state pairs with specific ICT tools."><DiagFourConds/></CB>
  <ST>1. Consolidation → Accumulating Orders</ST>
  <Pr>When the market trades sideways, it is accumulating orders. There's no such thing as the market "doing nothing." Smart money builds positions quietly. The tool: <B>patience</B> — wait for the expansion that must follow.</Pr>
  <ST>2. Expansion → Impulse Price Swing</ST>
  <Pr>All markets move from consolidation into expansion — a sudden directional impulse. This is displacement: large candles, strong momentum, institutional intent. Tools: <B>Order Blocks</B> and <B>Fair Value Gaps</B>.</Pr>
  <ST>3. Retracement → Pullback to PD Arrays</ST>
  <Pr>After expansion, price retraces. Tools: <B>Equilibrium</B> and the <B>Optimal Trade Entry (OTE)</B>. You enter during retracements, not expansions.</Pr>
  <ST>4. Reversal → Change of Direction</ST>
  <Pr>Almost always preceded by a liquidity sweep. Tools: <B>Liquidity Pools</B> and <B>Stop Runs</B>.</Pr>
  <NB type="key"><B>Context & Framework:</B> The four conditions provide <Go>context</Go> (what the market is doing). The institutional tools provide <Go>framework</Go> (what you do about it).</NB>
</>;}

function L2(){return<>
  <VR title="Essentials To ICT Market Structure" desc="Swing highs, swing lows, and directional bias across multiple timeframes."/>
  <Pr>Market structure determines <B>trade direction</B>. Is the market bullish or bearish? Read swing highs and swing lows to answer unambiguously.</Pr>
  <Pr><B>Bullish:</B> <Gr>Higher highs (HH)</Gr> and <Gr>higher lows (HL)</Gr>. <B>Bearish:</B> <Rd>Lower lows (LL)</Rd> and <Rd>lower highs (LH)</Rd>.</Pr>
  <CB title="Market Structure — BOS, CHoCH & Displacement" caption="Bullish structure continues until CHoCH signals potential reversal."><DiagSwingStructure/></CB>
  <ST>Break of Structure (BOS)</ST>
  <Pr>A <Gr>continuation signal</Gr>. In a bullish market, BOS occurs when price trades above the most recent swing high, confirming the uptrend is intact.</Pr>
  <ST>Change of Character (CHoCH)</ST>
  <Pr>A <Rd>potential reversal signal</Rd>. The first time market structure breaks — e.g., price breaks below the most recent higher low in a bullish trend, creating the first lower low.</Pr>
  <NB type="warn"><B>Critical:</B> A lower-timeframe CHoCH does not invalidate the higher-timeframe trend. A 5-minute CHoCH in a strong daily bullish trend is usually just a retracement. Always check HTF context.</NB>
  <ST>Multi-Timeframe Structure</ST>
  <BL items={[<><B>Position:</B> Monthly → Weekly → Daily</>,<><B>Swing:</B> Daily → 4H → 1H</>,<><B>Short-Term:</B> 4H → 1H → 15M</>,<><B>Day Trade:</B> 1H → 15M → 5M</>]}/>
  <Pr>Highest timeframe = <B>directional bias</B>. Mid = management. Lowest = entry timing. ICT counsels beginners to start with day trading for the fastest feedback.</Pr>
</>;}

function L3(){return<>
  <VR title="ICT Core Content — Month 1: Equilibrium vs. Discount / Premium" desc="Where to buy and where to sell."/>
  <Pr>Take any swing high to swing low range. Divide in half. That midpoint is <Go>equilibrium</Go> (50% Fib). Above = <Rd>premium</Rd>. Below = <Gr>discount</Gr>.</Pr>
  <CB title="Dealing Range — Premium, Discount & Equilibrium" caption="Smart money buys in discount, sells in premium."><DiagDealingRange/></CB>
  <Pr>ICT is emphatic: <Go>"If you want to buy, the market must be below equilibrium. If you want to sell, it must be above."</Go> Smart money buys cheap and sells expensive — always relative to the current dealing range.</Pr>
  <ST>How Equilibrium Determines Direction</ST>
  <Pr>At equilibrium, price can go either way. Resolve by checking the most recent structure break. Broke a swing high? Likely continues higher. Broke a swing low? Likely continues lower.</Pr>
  <ST>The OTE Zone: 62% to 79%</ST>
  <Pr>ICT's <B>Optimal Trade Entry</B> sits between <Go>62% and 79%</Go> retracement. The 70.5% level is ICT's "sweet spot." Don't enter at equilibrium — wait for price to pull deeper.</Pr>
  <NB type="note">Fibonacci itself has no magic — it's a measuring tool. Combined with premium/discount and institutional order flow, it identifies where smart money engages. Never use Fib in isolation.</NB>
</>;}

function L4(){return<>
  <VR title="ICT Core Content — Month 1: Fair Valuation" desc="Two types of fair value and why the market returns to fill gaps."/>
  <Pr>Fair valuation has two forms: <B>equilibrium fair value</B> (the 50% midpoint) and <B>market maker fair value</B> — where <Go>Fair Value Gaps</Go> and <Go>Liquidity Voids</Go> originate.</Pr>
  <ST>Liquidity Voids</ST>
  <Pr>When price moves suddenly — large candles, tiny wicks, rapid speed — it creates a <B>liquidity void</B>. Very little trading occurred there. <Go>The market will return to these levels later</Go> to establish fair value.</Pr>
  <ST>Fair Value Gaps (Introduction)</ST>
  <Pr>Within a void, <B>Fair Value Gaps</B> are three-candle patterns where Candle 1's wick and Candle 3's wick don't overlap. Only one side participated. The market is algorithmically designed to return to these inefficiencies. Full FVG breakdown comes in Week 4.</Pr>
  <NB type="key"><B>Two types of fair value:</B> (1) <Go>Equilibrium</Go> — 50% midpoint. (2) <Go>Market Maker Fair Value</Go> — gaps/voids from rapid movement. Both act as magnets. Both provide entries when aligned with your bias.</NB>
</>;}

function L5(){return<>
  <VR title="ICT Core Content — Month 1: Impulse Price Swings & Market Protraction" desc="General impulse swings vs. time-sensitive protractionary moves."/>
  <Pr>Every chart is composed of <B>impulse price swings</B>. Inside each is detail revealing institutional intent.</Pr>
  <Pr><B>Displacement</B> is a specific impulse: someone with far more capital enters with strong conviction. It shows as <Go>large-bodied candles moving aggressively with very little overlap</Go>. This is the institutional footprint.</Pr>
  <Pr>Displacement powers every concept ahead:</Pr>
  <BL items={[<>Displacement creates <B>Fair Value Gaps</B></>,<>The last candle before displacement is an <B>Order Block</B></>,<>Displacement confirms <B>Break of Structure</B></>,<>Without displacement = no institutional activity = nothing</>]}/>
  <NB type="warn"><B>Critical:</B> If there's no displacement after a potential order block — no large, aggressive candles — it is NOT valid. Slow drift = retail noise. Displacement is the institutional signature. Without it, you have nothing.</NB>
</>;}

function L6(){return<>
  <VR title="ICT Core Content — Month 1: Liquidity Runs" desc="The definitive lesson on BSL, SSL, and why the market targets stops."/>
  <Pr>ICT defines liquidity practically: <B>clusters of stop-loss orders at predictable levels.</B> When a swing high forms and price moves lower, shorts have buy stops above it. The algorithm knows those stops exist.</Pr>
  <CB title="Liquidity Sweep — Equal Highs & BSL" caption="Equal highs build a massive BSL pool. The market sweeps them, fills institutional sells, then reverses."><DiagLiqSweep/></CB>
  <Pr><Go>"There's going to be liquidity above old highs and below old lows. The market WILL target them."</Go> Banks can't place 500-lot sells at market — they need willing buyers. Where? At the buy stops above swing highs.</Pr>
  <ST>Reading Liquidity on Charts</ST>
  <BL items={[<><B>Above swing highs:</B> Buy stops (short SLs + breakout entries) = BSL</>,<><B>Below swing lows:</B> Sell stops (long SLs + breakdown entries) = SSL</>,<><B>Equal highs/lows:</B> Massive pools. NOT support/resistance. WILL be swept.</>,<><B>Key levels:</B> PDH/PDL, PWH/PWL, round numbers — all magnets.</>]}/>
  <NB type="key"><B>Before any trade:</B> "Where are the stops?" Going long? BSL must exist above as your target. No clear BSL = question the trade.</NB>
</>;}

function L7(){return<>
  <VR title="ICT Core Content — Month 1: Liquidity Runs (continued)" desc="The critical filter for high vs. low probability setups."/>
  <Pr>Not all liquidity runs are equal. ICT distinguishes <Rd>high resistance</Rd> from <Gr>low resistance</Gr> runs. This separates easy trades from fighting the market.</Pr>
  <CB title="High vs. Low Resistance Liquidity Runs" caption="Always trade the low resistance direction. Avoid fighting through heavy price action."><DiagResistance/></CB>
  <ST>High Resistance Liquidity Run</ST>
  <Pr>Many peaks and troughs between price and target. <Go>"This is the least probable trading condition."</Go> Without FOMC/NFP/black swan, price generally can't cut through all those levels.</Pr>
  <ST>Low Resistance Liquidity Run</ST>
  <Pr>Clean one-way move with minimal retracement. <Go>"Like a hot knife through butter."</Go> Every retrace is an easy entry for the next leg.</Pr>
  <NB type="tip"><B>Filter:</B> Before any trade, check the path between entry and target. Many obstacles = high resistance = avoid. Clean path = low resistance = take it.</NB>
</>;}

function L8(){return<>
  <VR title="ICT Core Content — Month 1: Impulse Price Swings & Market Protraction" desc="Time-sensitive manipulation at London and New York open."/>
  <Pr>Market protraction introduces <B>time-sensitive manipulation</B>. These moves happen at <Go>predictable times</Go> to trap traders on the wrong side.</Pr>
  <CB title="Market Protraction — The Judas Swing" caption="At session opens, the algorithm creates a false move before delivering the real one."><DiagJudas/></CB>
  <Pr>Three protractionary windows every 24 hours:</Pr>
  <BL items={[<><B>Asian (Midnight EST):</B> Small initial move. Least influential session.</>,<><B>London (after 2 AM EST):</B> Initial rally after midnight is often a fake — a trap before the real sell-off.</>,<><B>New York (after 7 AM EST):</B> ICT's key window. Almost always a small impulse in the WRONG direction — the "Judas Swing."</>]}/>
  <Pr><Go>"If it moves higher after 7 AM and the market has been going lower — we think the opposite. If it goes lower, we think the opposite."</Go> The protraction seeks liquidity to fuel the real move.</Pr>
  <NB type="key"><B>The Judas Swing</B> becomes central to everything you trade. The market lies at every session open. It creates a false move to draw in wrong-side traders and sweep stops. ICT traders wait for it, then enter opposite. Full models in Month 2.</NB>
</>;}

function L9(){return<>
  <Pr>ICT is adamant: <Go>"Screen time is non-negotiable."</Go> Spend 30–60 minutes daily. Use a demo account. Work on daily and 1-hour charts. Save screenshots.</Pr>
  <ST>Daily Exercises (Do All Week)</ST>
  <BL items={[
    <><B>Exercise 1 — Market Structure:</B> Open EUR/USD or NQ daily. Identify current structure. Mark every swing high/low for 3 months. Label HH, HL, LL, LH. Find the most recent BOS and any CHoCH.</>,
    <><B>Exercise 2 — Premium/Discount:</B> Take the most significant recent swing. Apply Fibonacci. Mark 50% equilibrium. Is current price in premium or discount?</>,
    <><B>Exercise 3 — Liquidity Mapping:</B> Mark ALL swing highs/lows as liquidity targets. Draw lines at equal highs/lows. Write "BSL" above, "SSL" below. Note PDH/PDL for the last 5 days.</>,
    <><B>Exercise 4 — Resistance Check:</B> From current price, identify the path to nearest BSL above and SSL below. High resistance or low resistance?</>,
    <><B>Exercise 5 — Displacement Spotting:</B> On 1H, find 5+ instances of displacement in the past 2 weeks. Mark the large candles. Note what formed: OBs? FVGs?</>,
  ]}/>
  <ST>End-of-Week Assignment</ST>
  <Pr>Write a one-page summary in your own words of the Market Efficiency Paradigm. Answer: Who are the two groups? Who drives price? What is the IPDA? Why do indicators fail? What is displacement? What is high vs. low resistance? If you can answer clearly, you're ready for Week 2.</Pr>
  <NB type="ref" title="WEEK 1 VIDEO REFERENCES">
    Watch these ICT videos for the deepest understanding:<br/><br/>
    <B>1.</B> Month 1: Elements Of A Trade Setup<br/>
    <B>2.</B> Month 1: How Market Makers Condition The Market<br/>
    <B>3.</B> Month 1: What To Focus On Right Now<br/>
    <B>4.</B> Month 1: Equilibrium Vs. Discount<br/>
    <B>5.</B> Month 1: Equilibrium Vs. Premium<br/>
    <B>6.</B> Month 1: Fair Valuation<br/>
    <B>7.</B> Month 1: Liquidity Runs<br/>
    <B>8.</B> Month 1: Impulse Price Swings & Market Protraction<br/>
    <B>9.</B> Essentials To ICT Market Structure
  </NB>
</>;}

const LCOMPS = [L0,L1,L2,L3,L4,L5,L6,L7,L8,L9];

// ═══ MAIN APP ═══

export default function ICTPlaybook(){
  useCopyProtect();
  const [page, setPage] = useState("toc"); // "toc" or lesson index
  const [done, setDone] = useState({});
  const [menuOpen, setMenuOpen] = useState(false);

  const goLesson = (id) => { setPage(id); setMenuOpen(false); window.scrollTo(0,0); };
  const goTOC = () => { setPage("toc"); setMenuOpen(false); window.scrollTo(0,0); };
  const markDone = (id) => setDone(p=>({...p,[id]:true}));
  const doneCount = Object.values(done).filter(Boolean).length;
  const isLesson = page !== "toc";
  const lessonIdx = isLesson ? page : null;
  const LessonComp = isLesson ? LCOMPS[lessonIdx] : null;

  return(
    <div style={{background:C.bg,minHeight:"100vh",color:C.text,fontFamily:F.b}}>
      <link href="https://fonts.googleapis.com/css2?family=EB+Garamond:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet"/>

      {/* ── Top Bar ── */}
      <div style={{position:"fixed",top:0,left:0,right:0,height:52,background:"rgba(6,9,15,0.94)",backdropFilter:"blur(12px)",borderBottom:`1px solid ${C.border}`,zIndex:100,display:"flex",alignItems:"center",padding:"0 16px",gap:12}}>
        <button onClick={()=>setMenuOpen(!menuOpen)} style={{background:"none",border:`1px solid ${C.border}`,color:C.text,borderRadius:6,padding:"5px 10px",cursor:"pointer",fontFamily:F.m,fontSize:11}}>{menuOpen?"✕":"☰"}</button>
        <div onClick={goTOC} style={{cursor:"pointer",display:"flex",alignItems:"baseline",gap:8,flex:1}}>
          <span style={{fontFamily:F.d,fontSize:18,color:C.gold,fontWeight:700,letterSpacing:0.5}}>ICT Playbook</span>
          {isLesson && <span style={{fontFamily:F.m,fontSize:10.5,color:C.muted}}>› Week 1 › {LESSONS[lessonIdx].num}</span>}
        </div>
        <div style={{fontFamily:F.m,fontSize:10,color:C.muted}}>{doneCount}/{LESSONS.length}</div>
        <div style={{width:60,height:4,background:C.border,borderRadius:2}}><div style={{height:4,background:C.gold,borderRadius:2,width:`${(doneCount/LESSONS.length)*100}%`,transition:"width 0.3s"}}/></div>
      </div>

      {/* ── Sidebar ── */}
      {menuOpen && <div onClick={()=>setMenuOpen(false)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",zIndex:200}}/>}
      <nav style={{position:"fixed",top:0,left:0,width:280,height:"100vh",background:C.bgCard,borderRight:`1px solid ${C.border}`,zIndex:300,padding:"56px 0 20px",overflowY:"auto",transform:menuOpen?"translateX(0)":"translateX(-100%)",transition:"transform 0.25s ease"}}>
        <div style={{padding:"12px 16px 16px",borderBottom:`1px solid ${C.border}`}}>
          <div style={{fontFamily:F.d,fontSize:15,color:C.gold,fontWeight:600}}>Week 1 — Foundations</div>
          <div style={{fontFamily:F.m,fontSize:10,color:C.muted,marginTop:4}}>10 Lessons • ~3-4 hours study</div>
        </div>
        <button onClick={goTOC} style={{display:"block",width:"100%",textAlign:"left",background:page==="toc"?C.goldBg:"transparent",border:"none",color:page==="toc"?C.gold:C.dim,padding:"10px 16px",cursor:"pointer",fontFamily:F.b,fontSize:13,borderLeft:page==="toc"?`2px solid ${C.gold}`:"2px solid transparent"}}>
          📋 Table of Contents
        </button>
        {LESSONS.map((l,i)=>(
          <button key={l.id} onClick={()=>goLesson(l.id)} style={{display:"flex",alignItems:"center",gap:10,width:"100%",textAlign:"left",background:page===l.id?C.goldBg:"transparent",border:"none",color:page===l.id?C.gold:C.dim,padding:"10px 16px",cursor:"pointer",fontFamily:F.b,fontSize:13,borderLeft:page===l.id?`2px solid ${C.gold}`:"2px solid transparent"}}>
            <span style={{fontFamily:F.m,fontSize:10,color:done[l.id]?C.green:C.muted,flexShrink:0}}>{done[l.id]?"✓":`${i+1}.`}</span>
            <span>{l.title}</span>
          </button>
        ))}
      </nav>

      {/* ── Content ── */}
      <main style={{maxWidth:800,margin:"0 auto",padding:"72px 24px 80px"}}>

        {/* TABLE OF CONTENTS */}
        {page === "toc" && <>
          <div style={{textAlign:"center",marginBottom:44}}>
            <div style={{fontFamily:F.m,fontSize:11,color:C.gold,letterSpacing:4,marginBottom:8}}>MONTH 1 — FOUNDATIONS</div>
            <h1 style={{fontFamily:F.d,fontSize:34,fontWeight:700,lineHeight:1.25,marginBottom:10,background:`linear-gradient(135deg,${C.text},${C.gold})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Week 1: The Market Efficiency Paradigm</h1>
            <p style={{fontFamily:F.b,fontSize:15,color:C.muted,maxWidth:560,margin:"0 auto",lineHeight:1.6}}>Before you learn any tool or technique, you must understand WHO moves price and WHY. This week rewires how you see every chart you'll ever look at.</p>
          </div>

          <div style={{display:"flex",flexDirection:"column",gap:6,maxWidth:640,margin:"0 auto"}}>
            {LESSONS.map((l,i)=>(
              <button key={l.id} onClick={()=>goLesson(l.id)} style={{display:"flex",alignItems:"center",gap:14,background:C.bgCard,border:`1px solid ${C.border}`,borderRadius:10,padding:"14px 18px",cursor:"pointer",transition:"all 0.15s",textAlign:"left"}}
                onMouseEnter={e=>{e.currentTarget.style.background=C.bgHover;e.currentTarget.style.borderColor=C.borderL}}
                onMouseLeave={e=>{e.currentTarget.style.background=C.bgCard;e.currentTarget.style.borderColor=C.border}}>
                <div style={{width:36,height:36,borderRadius:8,background:done[l.id]?C.greenBg:C.goldBg,border:`1px solid ${done[l.id]?C.green:C.gold}33`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:F.m,fontSize:11,color:done[l.id]?C.green:C.gold,fontWeight:700,flexShrink:0}}>
                  {done[l.id] ? "✓" : l.num}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontFamily:F.b,fontSize:14.5,color:C.text,fontWeight:600}}>{l.title}</div>
                </div>
                <span style={{color:C.muted,fontSize:16}}>›</span>
              </button>
            ))}
          </div>

          <div style={{marginTop:36,padding:20,background:C.goldBg,border:`1px solid ${C.gold}33`,borderRadius:12,maxWidth:640,margin:"36px auto 0",textAlign:"center"}}>
            <div style={{fontFamily:F.d,fontSize:18,color:C.gold,fontWeight:600,marginBottom:6}}>Week 1 Progress</div>
            <div style={{fontFamily:F.m,fontSize:12,color:C.dim}}>{doneCount} of {LESSONS.length} lessons completed</div>
            <div style={{marginTop:10,height:5,background:C.border,borderRadius:3,maxWidth:300,margin:"0 auto"}}><div style={{height:5,background:C.gold,borderRadius:3,width:`${(doneCount/LESSONS.length)*100}%`,transition:"width 0.3s"}}/></div>
          </div>
        </>}

        {/* LESSON PAGE */}
        {isLesson && <>
          {/* Lesson header */}
          <div style={{marginBottom:32}}>
            <button onClick={goTOC} style={{background:"none",border:"none",color:C.muted,fontFamily:F.m,fontSize:11,cursor:"pointer",padding:0,marginBottom:14,display:"flex",alignItems:"center",gap:4}}>
              ← Back to Table of Contents
            </button>
            <div style={{fontFamily:F.m,fontSize:10.5,color:C.gold,letterSpacing:3,marginBottom:6}}>LESSON {LESSONS[lessonIdx].num}</div>
            <h2 style={{fontFamily:F.d,fontSize:28,fontWeight:700,color:C.text,lineHeight:1.3,marginBottom:4}}>{LESSONS[lessonIdx].title}</h2>
            <div style={{width:50,height:2,background:`linear-gradient(90deg,${C.gold},transparent)`,borderRadius:1,marginTop:10}}/>
          </div>

          {/* Lesson content */}
          <LessonComp />

          {/* Bottom nav */}
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:40,paddingTop:24,borderTop:`1px solid ${C.border}`,maxWidth:720,gap:12,flexWrap:"wrap"}}>
            {lessonIdx > 0 ? (
              <button onClick={()=>goLesson(lessonIdx-1)} style={{background:"none",border:`1px solid ${C.border}`,color:C.dim,borderRadius:8,padding:"8px 16px",cursor:"pointer",fontFamily:F.m,fontSize:11}}>
                ← {LESSONS[lessonIdx-1].num}
              </button>
            ) : <div/>}

            <button onClick={()=>{markDone(lessonIdx);if(lessonIdx<LESSONS.length-1)goLesson(lessonIdx+1);else goTOC();}} style={{background:done[lessonIdx]?C.greenBg:C.goldBg,border:`1px solid ${done[lessonIdx]?C.green:C.gold}`,color:done[lessonIdx]?C.green:C.gold,borderRadius:8,padding:"10px 24px",cursor:"pointer",fontFamily:F.m,fontSize:12,fontWeight:600}}>
              {done[lessonIdx] ? "✓ Complete — Next →" : lessonIdx < LESSONS.length-1 ? "Complete & Continue →" : "Complete Week 1 ✓"}
            </button>

            {lessonIdx < LESSONS.length-1 ? (
              <button onClick={()=>goLesson(lessonIdx+1)} style={{background:"none",border:`1px solid ${C.border}`,color:C.dim,borderRadius:8,padding:"8px 16px",cursor:"pointer",fontFamily:F.m,fontSize:11}}>
                {LESSONS[lessonIdx+1].num} →
              </button>
            ) : <div/>}
          </div>
        </>}
      </main>

      {/* Footer */}
      <div style={{textAlign:"center",padding:"20px 0 30px",borderTop:`1px solid ${C.border}`,marginTop:20}}>
        <span style={{fontFamily:F.d,fontSize:14,color:C.muted}}>ICT Playbook</span>
        <span style={{fontFamily:F.m,fontSize:10,color:C.muted,marginLeft:8}}>© 2026 — All rights reserved</span>
      </div>
    </div>
  );
}
