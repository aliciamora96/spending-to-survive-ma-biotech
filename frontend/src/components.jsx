const {useState,useRef,useLayoutEffect,useEffect,useMemo} = React;

const D = window.DATA || {};
const C = {rd:"#1C1918", cash:"#FF2D00", F:"#FF2D00", N:"#1C1918", sage:"#F2B8AD", gray:"#C9C2BF", gray2:"#E6E1DE", ink3:"#6E6866"};

/* ---------- formatting ---------- */
const fM = v => v==null ? "–" : Math.abs(v)>=1000 ? `$${(v/1000).toFixed(1)}B` : `$${v.toFixed(1)}M`;
const fB = v => `$${(v/1000).toFixed(1)}B`;
const pct = (v,d=1) => `${v.toFixed(d)}%`;
const sgn = v => (v>0?"+":v<0?"−":"") + Math.abs(v).toFixed(1) + "%";
const growth = (a,b) => (a/b - 1)*100;

/* ---------- hooks ---------- */
function useSize(){
  const ref = useRef(null); const [w,setW] = useState(0);
  useLayoutEffect(()=>{ const el=ref.current; if(!el) return;
    const ro = new ResizeObserver(e=>setW(Math.floor(e[0].contentRect.width)));
    ro.observe(el); setW(el.clientWidth); return ()=>ro.disconnect(); },[]);
  return [ref,w];
}
function ticks(lo,hi,n=4){
  if(hi===lo) hi = lo+1;
  const raw=(hi-lo)/n, p=10**Math.floor(Math.log10(raw));
  const s=[1,2,2.5,5,10].map(m=>m*p).find(x=>x>=raw-1e-12);
  const a=Math.floor(lo/s)*s, b=Math.ceil(hi/s)*s, out=[];
  for(let v=a; v<=b+s*1e-6; v+=s) out.push(+v.toFixed(8));
  return out;
}

/* ---------- shared UI ---------- */
function Seg({value,options,onChange,label,full}){
  return (<div className={"seg"+(full?" full":"")} role="group" aria-label={label}>
    {options.map(o=>{const v=typeof o==="object"?o.v:o, l=typeof o==="object"?o.l:o;
      return (<button key={v} aria-pressed={value===v} onClick={()=>onChange(v)}>{l}</button>);})}
  </div>);
}
function Legend({items}){
  return (<div className="legend">{items.map(i=>(<span key={i.l}><i className={i.cls||""} style={{background:i.c}}></i>{i.l}</span>))}</div>);
}
function Tip({x,w,children}){
  const left = Math.max(0, Math.min(x+12, w-230));
  return (<div className="tip" style={{left:left+"px",top:"6px"}}>{children}</div>);
}

/* ---------- Line chart (single y-axis) ---------- */
function LineChart({xs, series, tickFmt, valFmt, hl, h=290, refLines=[], onPick, area, dark, endLabels}){
  const [ref,w] = useSize(); const [hov,setHov] = useState(null);
  const W=Math.max(w,260), H=h, narrow=W<520;
  const showEL=endLabels && W>=380;
  const refLab=refLines.some(r=>r.l);
  const m={l:narrow?48:60,r:showEL?92:(refLab?52:14),t:12,b:28};
  const vals = series.flatMap(s=>s.values.filter(v=>v!=null)).concat(refLines.map(r=>r.y));
  const tk = ticks(Math.min(0,...vals), Math.max(...vals));
  const y0=tk[0], y1=tk[tk.length-1];
  const iw=W-m.l-m.r, step=iw/Math.max(1,xs.length-1);
  const X=i=>m.l+i*step, Y=v=>m.t+(1-(v-y0)/(y1-y0))*(H-m.t-m.b);
  const path = vs => vs.reduce((d,v,i)=> v==null? d : d + (d && vs[i-1]!=null ? "L":"M") + X(i).toFixed(1)+","+Y(v).toFixed(1), "");
  const hi = hov ?? null;
  return (<div className={"chart"+(dark?" dark":"")} ref={ref} style={{height:H+"px"}} onMouseLeave={()=>setHov(null)}>
    {w>0 && (<svg width={W} height={H}>
      {tk.map(t=>(<g key={"t"+t}><line className={t===0?"axis":"grid"} x1={m.l} x2={W-m.r} y1={Y(t)} y2={Y(t)} />
        <text className="tick" x={m.l-8} y={Y(t)+4} textAnchor="end">{tickFmt(t)}</text></g>))}
      {hl!=null && hl>=0 && (()=>{const x0=Math.max(m.l,X(hl)-step/2), x1=Math.min(W-m.r,X(hl)+step/2); return (<rect x={x0} width={x1-x0} y={m.t} height={H-m.t-m.b} fill="var(--hl)" />);})()}
      {xs.map((x,i)=> (!narrow || (xs.length-1-i)%2===0) && (<text key={"x"+i} className="tick" x={X(i)} y={H-8} textAnchor="middle" style={{fontWeight:i===hl?700:400}}>{narrow&&typeof x==="number"?String(x).slice(-2).padStart(3,"’"):x}</text>))}
      {refLines.map((r,ri)=>(<g key={"ref"+ri}><line x1={m.l} x2={W-m.r} y1={Y(r.y)} y2={Y(r.y)} stroke={r.c||C.ink3} strokeDasharray="5 4" strokeWidth="1.5" />
        {r.l&&(<text className="tick reflab" x={W-m.r+6} y={Y(r.y)+4} textAnchor="start">{r.l}</text>)}</g>))}
      {area && series.map(s=>(<path key={"a"+s.name} d={path(s.values)+`L${X(s.values.length-1)},${Y(0)}L${X(0)},${Y(0)}Z`} fill={s.color} opacity=".08" />))}
      {series.map(s=>(<path key={s.name} className="draw" pathLength="1" d={path(s.values)} fill="none" stroke={s.color} strokeWidth="2.5" strokeDasharray={s.dash||null} strokeLinejoin="round" />))}
      {series.flatMap(s=>s.values.map((v,i)=> v!=null && (i===hi || i===hl) && (<circle key={s.name+i} cx={X(i)} cy={Y(v)} r="4.5" fill={s.color} stroke={dark?"#0f2238":"#fff"} strokeWidth="2" />)))}
      {showEL && (()=>{const ls=series.map(s=>{let k=s.values.length-1;while(k>0&&s.values[k]==null)k--;return {s,k,y:Y(s.values[k])};}).sort((a,b)=>a.y-b.y);
          for(let j=1;j<ls.length;j++) if(ls[j].y-ls[j-1].y<32) ls[j].y=ls[j-1].y+32;
          return ls.map(l=>(<g key={"el"+l.s.name}><circle cx={X(l.k)+9} cy={l.y-6} r="3.5" fill={l.s.color} /><text className="elab" x={X(l.k)+17} y={l.y-2}>{l.s.short||l.s.name}</text><text className="elab v" x={X(l.k)+9} y={l.y+13}>{valFmt(l.s.values[l.k],l.s)}</text></g>));})()}
      {hi!=null && (<line x1={X(hi)} x2={X(hi)} y1={m.t} y2={H-m.b} stroke="#9aa5b1" strokeWidth="1" />)}
      {xs.map((x,i)=>(<rect key={"h"+i} x={X(i)-step/2} y={m.t} width={step} height={H-m.t-m.b} fill="transparent" style={{cursor:onPick?"pointer":"default"}} onMouseEnter={()=>setHov(i)} onClick={()=>onPick&&onPick(i)} />))}
    </svg>)}
    {hi!=null && (<Tip x={X(hi)} w={W}><b>{xs[hi]}</b>
      {series.map(s=>(<div className="row" key={s.name}><span><i style={{background:s.color}}></i>{s.name}</span><span>{s.values[hi]==null?"n/a":valFmt(s.values[hi],s)}</span></div>))}
    </Tip>)}
  </div>);
}

/* ---------- Grouped vertical bars ---------- */
function Bars({cats, series, tickFmt, valFmt, h=260, extra}){
  const [ref,w] = useSize(); const [hov,setHov] = useState(null);
  const W=Math.max(w,260), H=h, m={l:52,r:10,t:14,b:30};
  const vals = series.flatMap(s=>s.values);
  const tk = ticks(Math.min(0,...vals), Math.max(...vals)); const y0=tk[0], y1=tk[tk.length-1];
  const gw=(W-m.l-m.r)/cats.length, bw=Math.min(46,(gw*0.66)/series.length);
  const Y=v=>m.t+(1-(v-y0)/(y1-y0))*(H-m.t-m.b);
  const bx=(ci,si)=>m.l+ci*gw+gw/2-(series.length*bw+(series.length-1)*2)/2+si*(bw+2);
  return (<div className="chart" ref={ref} style={{height:H+"px"}} onMouseLeave={()=>setHov(null)}>
    {w>0 && (<svg width={W} height={H}>
      {tk.map(t=>(<g key={t}><line className={t===0?"axis":"grid"} x1={m.l} x2={W-m.r} y1={Y(t)} y2={Y(t)} /><text className="tick" x={m.l-8} y={Y(t)+4} textAnchor="end">{tickFmt(t)}</text></g>))}
      {cats.map((c,ci)=>(<g key={c}>
        {hov===ci && (<rect x={m.l+ci*gw+2} width={gw-4} y={m.t} height={H-m.t-m.b} fill="var(--hl)" />)}
        {series.map((s,si)=>{const v=s.values[ci], y=Y(Math.max(v,0)), hh=Math.abs(Y(v)-Y(0));
          return (<path key={si} d={`M${bx(ci,si)},${Y(0)}V${y+Math.min(3,hh)}q0,-3 3,-3h${bw-6}q3,0 3,3V${Y(0)}Z`} fill={s.color} className="grow" />);})}
        <text className="tick" x={m.l+ci*gw+gw/2} y={H-9} textAnchor="middle">{gw<48&&typeof c==="number"?"’"+String(c).slice(-2):c}</text>
        <rect x={m.l+ci*gw} width={gw} y={m.t} height={H-m.t-m.b} fill="transparent" onMouseEnter={()=>setHov(ci)} />
      </g>))}
    </svg>)}
    {hov!=null && (<Tip x={m.l+hov*gw+gw/2} w={W}><b>{cats[hov]}</b>
      {series.map(s=>(<div className="row" key={s.name}><span><i style={{background:s.color}}></i>{s.name}</span><span>{valFmt(s.values[hov])}</span></div>))}
      {extra && extra(hov)}
    </Tip>)}
  </div>);
}

/* ---------- 100% stacked columns ---------- */
function Stack100({cols, segs, labelFmt, h=280}){
  const [ref,w] = useSize(); const [hov,setHov] = useState(null);
  const W=Math.max(w,260), H=h, m={l:44,r:8,t:10,b:44};
  const gw=(W-m.l-m.r)/cols.length, bw=Math.min(48,gw-6);
  const Y=v=>m.t+(1-v/100)*(H-m.t-m.b);
  return (<div className="chart" ref={ref} style={{height:H+"px"}} onMouseLeave={()=>setHov(null)}>
    {w>0 && (<svg width={W} height={H}>
      {[0,25,50,75,100].map(t=>(<g key={t}><line className="grid" x1={m.l} x2={W-m.r} y1={Y(t)} y2={Y(t)} /><text className="tick" x={m.l-6} y={Y(t)+4} textAnchor="end">{t}%</text></g>))}
      {cols.map((c,ci)=>{let acc=0; const x=m.l+ci*gw+(gw-bw)/2;
        return (<g key={ci} opacity={hov==null||hov===ci?1:.55}>
          {segs.map(s=>{const v=c[s.k]; const y=Y(acc+v); const hh=Y(acc)-y; acc+=v;
            return v>0 && (<rect key={s.k} x={x} y={y+1} width={bw} height={Math.max(0,hh-2)} fill={s.c} />);})}
          <text className="tick" x={x+bw/2} y={H-24} textAnchor="middle">{gw>=44?labelFmt(c):c.t}</text>
          {gw>=44 && (<text className="tick" x={x+bw/2} y={H-8} textAnchor="middle">{c.n}</text>)}
          <rect x={m.l+ci*gw} width={gw} y={m.t} height={H-m.t-m.b} fill="transparent" onMouseEnter={()=>setHov(ci)} />
        </g>);})}
    </svg>)}
    {hov!=null && (<Tip x={m.l+hov*gw+gw/2} w={W}><b>Year {cols[hov].t} in our data · {cols[hov].n} companies</b>
      {segs.slice().reverse().map(s=>(<div className="row" key={s.k}><span><i style={{background:s.c}}></i>{s.l}</span><span>{pct(cols[hov][s.k])}</span></div>))}
    </Tip>)}
  </div>);
}

function HBar({label,value,max,color,text,sub}){
  return (<div className="hbar"><div className="top"><span className="lbl">{label}{sub&&(<span className="tag">{sub}</span>)}</span><b>{text}</b></div>
    <div className="track"><div className="fill" style={{width:Math.max(0,Math.min(100,value/max*100))+"%",background:color}}></div></div></div>);
}

/* ==================== PAGES ==================== */
const YEARS = (D.annual||[]).map(a=>a.y);

/* ---------- guidance components ---------- */
function Info({t,r}){
  return (<span className={"tipi"+(r?" r":"")} tabIndex="0" role="note" aria-label={t}>i<span className="pop">{t}</span></span>);
}
function Take({title="Key takeaway",children}){
  return (<div className="take"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18h6M10 22h4M12 2a7 7 0 00-4 12.7V17h8v-2.3A7 7 0 0012 2z" /></svg>
    <div><b className="t">{title}</b>{children}</div></div>);
}
function Spark({values,hl,color}){
  const [ref,w]=useSize(); const H=30;
  const lo=Math.min(...values), hi=Math.max(...values);
  const X=i=>3+i*(w-6)/(values.length-1), Y=v=>3+(1-(v-lo)/((hi-lo)||1))*(H-6);
  return (<div className="spark" ref={ref}>{w>0 && (<svg width={w} height={H} aria-hidden="true">
    <path d={values.map((v,i)=>(i?"L":"M")+X(i).toFixed(1)+","+Y(v).toFixed(1)).join("")} fill="none" stroke={color} strokeWidth="1.75" strokeLinejoin="round" opacity=".85" />
    {hl!=null && (<circle cx={X(hl)} cy={Y(values[hl])} r="3.5" fill={color} stroke="#fff" strokeWidth="1.5" />)}</svg>)}</div>);
}
function YearPicker({year,setYear}){
  const i=YEARS.indexOf(year);
  const [playing,setPlaying]=useState(false);
  useEffect(()=>{ if(!playing) return;
    const t=setInterval(()=>setYear(y=>{const k=YEARS.indexOf(y); if(k>=YEARS.length-1){setPlaying(false);return y;} return YEARS[k+1];}),800);
    return ()=>clearInterval(t); },[playing]);
  const play=()=>{ if(!playing && i===YEARS.length-1) setYear(YEARS[0]); setPlaying(!playing); };
  return (<div className="ypick">
    <button className={"playbtn"+(playing?" on":"")} onClick={play} aria-label={playing?"Pause":"Play through the years"}>
      {playing?(<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="2" y="1" width="3.5" height="12" rx="1" fill="currentColor"/><rect x="8.5" y="1" width="3.5" height="12" rx="1" fill="currentColor"/></svg>)
              :(<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5v11l9.5-5.5z" fill="currentColor"/></svg>)}
      {playing?"Pause":"Play"}</button>
    <div className="stepper">
      <button aria-label="Previous year" disabled={i===0} onClick={()=>{setPlaying(false);setYear(YEARS[i-1]);}}>‹</button>
      <div className="yr" aria-live="polite">{year}</div>
      <button aria-label="Next year" disabled={i===YEARS.length-1} onClick={()=>{setPlaying(false);setYear(YEARS[i+1]);}}>›</button>
    </div>
    <div className="yslide">
      <input type="range" min="0" max={YEARS.length-1} step="1" value={i} aria-label="Year" onChange={e=>{setPlaying(false);setYear(YEARS[+e.target.value]);}} />
      <div className="yticks">{YEARS.map(y=>(<span key={y} style={{fontWeight:y===year?700:400,color:y===year?"var(--ink)":null}}>’{String(y).slice(2)}</span>))}</div>
    </div>
  </div>);
}
/* number that eases to its new value */
function useCountUp(target,ms=600){
  const [v,setV]=useState(target); const from=useRef(target);
  useEffect(()=>{ const start=performance.now(), a=from.current, b=target;
    if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches){setV(b);from.current=b;return;}
    let raf; const step=t=>{const k=Math.min(1,(t-start)/ms), e=1-Math.pow(1-k,3); const x=a+(b-a)*e; setV(x); from.current=x; if(k<1) raf=requestAnimationFrame(step);};
    raf=requestAnimationFrame(step); return ()=>cancelAnimationFrame(raf); },[target]);
  return v;
}
function Count({value,fmt}){ return (<>{fmt(useCountUp(value))}</>); }
