/* Spending to Survive: single-page site.
   Sections: 01 Dashboard (Tableau, React) · 02 Flagship vs peers (teammate charts, static HTML + d3)
             03 Runway simulator (React) · 04 Market context (teammate charts, static HTML + d3) */

const RUNWAY_HELP="R&D runway = cash on hand ÷ R&D spending. How long the cash could keep paying for research at today's pace.";
const TERMS=[
  ["R&D runway",RUNWAY_HELP],
  ["Typical company","The median company: half have more, half have less."],
  ["Cash on hand","Cash and cash equivalents. Excludes restricted cash and short-term investments."],
  ["Company size","Value of publicly traded shares. Small: under $250M. Mid: $250M–$2B. Large: $2B+."],
  ["Flagship","Public companies founded by Flagship Pioneering (17 in our data)."]
];
const SECTIONS=[["dashboard","Dashboard"],["flagship","Flagship vs peers"],["simulator","Runway simulator"],["market","Market context"],["explore","Company explorer"]];

/* decorative molecule network (biotech motif) */
function Molecule({className}){
  const N=[[40,60],[120,30],[200,70],[160,150],[80,140],[250,150],[300,90],[230,230],[130,230],[330,200]];
  const E=[[0,1],[1,2],[2,3],[3,4],[4,0],[2,6],[6,5],[5,3],[5,7],[7,8],[8,3],[5,9],[9,7]];
  return (<svg className={className} viewBox="0 0 360 260" aria-hidden="true">
    {E.map(([a,b],i)=>(<line key={i} x1={N[a][0]} y1={N[a][1]} x2={N[b][0]} y2={N[b][1]} />))}
    {N.map(([x,y],i)=>(<circle key={i} cx={x} cy={y} r={i%3===0?9:6} style={{animationDelay:(i*0.35)+"s"}} />))}
  </svg>);
}

function initReveal(){
  const els=[...document.querySelectorAll(".rv-in")];
  if(!("IntersectionObserver" in window)){els.forEach(e=>e.classList.add("in"));return;}
  const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");o.unobserve(e.target);}}),{threshold:.12});
  els.forEach(e=>o.observe(e));
}
function Helix(){
  const W=1200,H=40,n=48;
  const a=Array.from({length:n+1},(_,i)=>[i*W/n,H/2+14*Math.sin(i/n*Math.PI*6)]);
  const b=a.map(([x,y])=>[x,H-y]);
  const d=pts=>"M"+pts.map(p=>p.map(v=>v.toFixed(1)).join(",")).join("L");
  return (<svg className="helix" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
    {a.filter((_,i)=>i%2===0).map(([x,y],i)=>(<line key={i} x1={x} y1={y} x2={x} y2={H-y} />))}
    <path d={d(a)} className="h1" /><path d={d(b)} className="h2" />
  </svg>);
}
function Eyebrow({n,children}){return (<p className="eyebrow"><span>{n}</span>{children}</p>);}

function useScrollSpy(ids){
  const [active,setActive]=useState(ids[0]);
  useEffect(()=>{
    const obs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting) setActive(e.target.id);});},{rootMargin:"-45% 0px -50% 0px"});
    ids.forEach(id=>{const el=document.getElementById(id); if(el) obs.observe(el);});
    return ()=>obs.disconnect();
  },[]);
  return active;
}
const go=id=>e=>{e.preventDefault(); const el=document.getElementById(id); if(el) el.scrollIntoView({behavior:"smooth"}); try{history.replaceState(null,"","#"+id);}catch(_){}};

/* ---------- 1. Dashboard ---------- */
function Dashboard(){
  const url=(window.TABLEAU_URL||"").trim();
  const src=url? url.split("?")[0]+"?:embed=y&:showVizHome=no&:toolbar=bottom&:tabs=y" : "";
  return (<>
    <div className="hero">
      <div className="heroText">
        <Eyebrow n="01">Dashboard</Eyebrow>
        <h1>How long can Massachusetts biotechs sustain their R&D?</h1>
        <p className="lede">And how do Flagship Pioneering companies compare with their peers? Use the tabs in the dashboard below to switch between the market overview and the Flagship benchmark.</p>
        <p className="kicker">BA777 · Team B03 · Boston University Questrom</p>
      </div>
      <Molecule className="mol" />
    </div>
    <div className="tframe rv-in">
      {url ? (<iframe src={src} title="Spending to Survive Tableau dashboard" loading="lazy" allowFullScreen></iframe>)
      : (<div className="tempty"><Molecule className="mol small" /><h3>Interactive Tableau dashboard</h3><p>The dashboard will appear here once it is published.</p></div>)}
    </div>
    <div className="terms"><span className="tl">Terms used</span>{TERMS.map(([t,d])=>(<span key={t} className="term">{t}<Info t={d} /></span>))}</div>
  </>);
}

/* ---------- 3. Simulator ---------- */
const SCEN=[["Cut R&D 30%",-30],["Hold steady",0],["New trial +50%",50]];
const PRESETS={flag:{l:"Flagship",cash:81.8,rd:18.1},non:{l:"Others",cash:63.9,rd:9.7},custom:{l:"Custom",cash:150,rd:30}};
function Field({id,label,value,set,min,max,step,unit}){
  return (<div className="field"><div className="row"><label htmlFor={id}>{label}</label>
    <span className="num"><input type="number" id={id} value={value} min={min} max={max} step={step}
      onChange={e=>{const v=parseFloat(e.target.value);if(!isNaN(v))set(Math.max(min,Math.min(max,v)));}} /><span>{unit}</span></span></div>
    <input type="range" aria-label={label} min={min} max={max} step={step} value={value} onChange={e=>set(parseFloat(e.target.value))} /></div>);
}
function Simulator(){
  const [preset,setPreset]=useState("flag");
  const [cash,setCash]=useState(81.8), [rd,setRd]=useState(18.1), [chg,setChg]=useState(0), [hz,setHz]=useState(8);
  const apply=k=>{setPreset(k); if(k!=="custom"){setCash(PRESETS[k].cash);setRd(PRESETS[k].rd);}};
  const edit=f=>v=>{f(v);setPreset("custom");};
  const reset=()=>{apply("flag");setChg(0);setHz(8);};
  const q1=rd*(1+chg/100), runQ=q1>0?cash/q1:null, need=q1*hz, gap=Math.max(0,need-cash);
  const cover=runQ==null?100:Math.min(100,runQ/hz*100);
  const horizon=Math.min(40,Math.max(hz,runQ!=null?Math.ceil(runQ)+2:8,8));
  const mood=runQ==null?["good","No R&D spending entered"]:runQ>=hz?["good","Cash covers the whole goal"]:runQ>=hz*0.6?["mid","Close: a little extra funding needed"]:["low","Runs short well before the goal"];
  const path=Array.from({length:horizon+1},(_,t)=>cash-q1*t);
  return (<>
    <Eyebrow n="03">Try it</Eyebrow>
    <h2>How long would the cash last?</h2>
    <p className="note top">An estimate of R&D funding capacity only, not overall company survival. It ignores other costs, revenue and new funding.</p>
    <div className="sim">
      <div className="inputs">
        <div className="ctl"><span className="lab">Start from<Info t="Typical (median) cash and Small-company quarterly R&D from our results. Illustrative, not a real company." /></span>
          <Seg full={true} label="Starting point" value={preset} onChange={apply} options={Object.entries(PRESETS).map(([k,p])=>({v:k,l:p.l}))} /></div>
        <Field id="cash" label="Cash on hand" value={cash} set={edit(setCash)} min={0} max={1000} step={0.1} unit="$M" />
        <Field id="rd" label="R&D spending per quarter" value={rd} set={edit(setRd)} min={0} max={200} step={0.1} unit="$M" />
        <Field id="chg" label="Change in R&D spending" value={chg} set={setChg} min={-75} max={150} step={5} unit="%" />
        <div className="chips" role="group" aria-label="Quick scenarios">{SCEN.map(([l,v])=>(<button key={l} className={"chip"+(chg===v?" on":"")} onClick={()=>setChg(v)}>{l}</button>))}</div>
        <Field id="hz" label="Keep R&D going for" value={hz} set={setHz} min={1} max={24} step={1} unit="quarters" />
        <button className="btn ghost sm" onClick={reset}>Reset</button>
      </div>
      <div className="results">
        <div className="big3">
          <div><div className="rl">Runway</div><div className="rv">{runQ==null?"No spend":(<Count value={runQ} fmt={v=>v.toFixed(1)} />)}<small>{runQ==null?"":" quarters"}</small></div><div className="ru">{runQ!=null?"≈ "+(runQ/4).toFixed(1)+" years":""}</div></div>
          <div><div className="rl">Extra funding needed</div><div className={"rv "+(gap>0?"warn":"ok")}>{gap>0?(<Count value={gap} fmt={fM} />):"None"}</div><div className="ru">to fund {hz} quarters</div></div>
        </div>
        <div className={"mood "+mood[0]}><span className="dot"></span>{mood[1]}</div>
        <div className="strip" role="img" aria-label={`Cash covers ${Math.round(cover)}% of the ${hz}-quarter goal`}>
          <div className="stop"><span>Now</span><span>R&D goal: {hz} quarters</span></div>
          <div className="lane"><div className={"fuel "+(gap>0?"short":"ok")} style={{width:cover+"%"}}></div>
            {Array.from({length:hz-1},(_,k)=>(<i key={k} style={{left:((k+1)/hz*100)+"%"}}></i>))}
            <span className="bub b1"></span><span className="bub b2"></span><span className="bub b3"></span>
            <svg className="pill" style={{left:cover+"%"}} viewBox="0 0 40 20" aria-hidden="true"><rect x="1" y="1" width="38" height="18" rx="9" className="pa" /><path d="M20 1h10a9 9 0 010 18H20z" className="pb" /><line x1="20" y1="2" x2="20" y2="18" /></svg>
            <svg className="flask" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 2h6M10 2v6l-5.5 9.5A2.5 2.5 0 006.7 21h10.6a2.5 2.5 0 002.2-3.5L14 8V2" /><path d="M7.5 15h9" /></svg>
          </div>
          <div className="stop"><span>{Math.round(cover)}% of the R&D goal funded</span><span></span></div>
        </div>
        <Legend items={[{l:"Cash left ($M)",c:C.cash,cls:"ln"},{l:"Cash runs out",c:"",cls:"dash"}]} />
        <LineChart h={240} xs={path.map((_,t)=>t===0?"Now":"Q"+t)} series={[{name:"Cash left",color:C.cash,values:path}]}
          refLines={[{y:0,l:"",c:"#8C0010"}]} tickFmt={t=>(t<0?"−$":"$")+Math.abs(t).toFixed(0)} valFmt={v=>v<0?fM(Math.abs(v))+" short":fM(v)} />
        <p className="note">For reference, the typical runway in our data is 4.1 quarters for Flagship companies and 4.8 for others.</p>
      </div>
    </div>
  </>);
}

function Nav(){
  const active=useScrollSpy(SECTIONS.map(s=>s[0]));
  return (<>{SECTIONS.map(([id,l])=>(<a key={id} href={"#"+id} onClick={go(id)} aria-current={active===id?"true":null}>{l}</a>))}</>);
}
function Brand(){return (<a className="brand" href="#dashboard" onClick={go("dashboard")}><Molecule className="logo" /><b>Spending to Survive</b></a>);}
// Each React part mounts into its own spot in the page; the teammate sections are plain HTML drawn by teammate.js (d3).
[["brand-root",<Brand />],["nav-root",<Nav />],["dashboard-root",<Dashboard />],["simulator-root",<Simulator />]]
  .forEach(([id,el])=>{const n=document.getElementById(id); if(n) ReactDOM.createRoot(n).render(el);});
setTimeout(initReveal,120);
