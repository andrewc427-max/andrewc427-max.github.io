const {useState,useEffect}=React;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const C=window.CONTENT;
const CAMPUS=PICS.campus||{src:'photos/illinois-logo.png',alt:'University of Illinois logo'};
// Top menu [section id, label]
const NAV=[['home','Home'],['about','About'],['work','Work'],['education','Education'],['certs','Skills']];
function Photos({label,imgs}){
 const track=React.useRef(null);
 // Pop-up: click a photo (or press Enter on it) to open it
 const box=React.useRef(null);const [big,setBig]=useState(null);
 useEffect(()=>{if(big)box.current.showModal()},[big]);
 const move=d=>{const t=track.current,end=t.scrollWidth-t.clientWidth,x=t.scrollLeft;
  t.scrollTo({left:d>0&&x>=end-4?0:d<0&&x<=4?end:x+d*(t.firstChild.offsetWidth+10)})};
 return <div className="strip">
  {(!imgs||imgs.length>3)&&<button type="button" aria-label={'Previous '+label+' photo'} onClick={()=>move(-1)}>‹</button>}
  <div className="track" ref={track}>{imgs?imgs.map((p,n)=><img className="shot" key={n} src={p.src} alt={p.alt} style={{objectPosition:p.position}} tabIndex="0" title="Click to enlarge" onClick={()=>setBig(p)} onKeyDown={e=>{if(e.key==='Enter')setBig(p)}}/>):[1,2,3,4,5].map(n=><div className="shot" key={n}>Photo {n}</div>)}</div>
  {(!imgs||imgs.length>3)&&<button type="button" aria-label={'Next '+label+' photo'} onClick={()=>move(1)}>›</button>}
  <dialog className="popup" ref={box} onClose={()=>setBig(null)} onClick={e=>{if(e.target===box.current)box.current.close()}}>
   {big&&<figure><button type="button" aria-label="Close photo" onClick={()=>box.current.close()}>✕</button><img src={big.src} alt={big.alt}/><figcaption>{big.alt}</figcaption></figure>}
  </dialog>
 </div>;
}
const Social=({href,name,icon})=>{
 const props={className:'btn social',href,target:'_blank',rel:'noopener','aria-label':name,title:name};
 // Medium uses its own icon picture; the others come from Font Awesome
 return icon==='medium'
  ?<a {...props}><img src={(PICS.medium||{src:'photos/medium.png'}).src} alt=""/></a>
  :<a {...props} dangerouslySetInnerHTML={{__html:`<i class="fa-brands fa-${icon}" aria-hidden="true"></i>`}}/>;
};

const Face=({p})=><img src={p.src} alt={p.alt} style={{objectPosition:p.position,transform:`scale(${p.zoom||1})`,transformOrigin:p.position}}/>;
function Flashcard(){
 const [i,setI]=useState(0);const [turn,setTurn]=useState(false);
 useEffect(()=>{if(still)return;const t=setTimeout(()=>setTurn(true),2800);return ()=>clearTimeout(t)},[i]);
 useEffect(()=>{if(!turn)return;const t=setTimeout(()=>{setI(n=>(n+1)%C.interests.length);setTurn(false)},250);return ()=>clearTimeout(t)},[turn]);
 const next=()=>still?setI((i+1)%C.interests.length):setTurn(true);
 return <button type="button" title="Next card" className={turn?'flash turn':'flash'} onClick={next}>{C.interests[i][1]} {C.interests[i][0]}</button>;
}
// Turns one phrase inside a sentence into a link
function linked(text,phrase,url){
 const i=phrase?text.indexOf(phrase):-1;
 if(i<0)return text;
 return <>{text.slice(0,i)}<a className="brand" href={url} target="_blank" rel="noopener">{phrase}</a>{text.slice(i+phrase.length)}</>;
}
function Tabs({label,items}){
 const [on,setOn]=useState(0);
 return <div className="tabs">
  <div role="tablist" aria-label={label}>{items.map((x,n)=><button key={n} role="tab" aria-selected={n===on} onClick={()=>setOn(n)}>{x.tab}{x.sub&&<small style={{color:'inherit'}}>{x.sub}</small>}</button>)}</div>
  <div>{items.map((x,n)=><div key={n} role="tabpanel" hidden={n!==on}>{x.roles.map((r,m)=><div className="role" key={m}><h3>{r.title}</h3><small>{r.type}</small><small>{r.date}</small>{r.bullets&&<ul className="points">{r.bullets.map((b,k)=><li key={k}>{linked(b,r.linkText,r.linkUrl)}</li>)}</ul>}</div>)}</div>)}</div>
 </div>;
}
// the About me paragraph: company names become bold links
function about(){
 const links=new Map(C.aboutLinks||[]);
 if(!links.size)return C.about;
 const find=new RegExp('('+[...links.keys()].map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')');
 return C.about.split(find).map((t,i)=>i%2===0?t:<a key={i} className="brand" href={links.get(t)} target="_blank" rel="noopener">{t}</a>);
}
const Section=({id,title,children})=><section id={id} className="fade"><h2>{title}</h2>{children}</section>;

// Black and white photo; color follows the cursor. Click or tap for full color.
function ColorPhoto({p}){
 const [full,setFull]=useState(false);
 const move=e=>{const r=e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x',(e.clientX-r.left)+'px');
  e.currentTarget.style.setProperty('--y',(e.clientY-r.top)+'px')};
 return <button type="button" className={full?'photo full':'photo'} aria-label="Show photo in color" aria-pressed={full} onPointerMove={move} onPointerDown={move} onClick={()=>setFull(!full)}>
  <span className="bw"><Face p={p}/></span><span className="color" aria-hidden="true"><Face p={p}/></span>
 </button>;
}
function App(){
 useEffect(()=>{
  const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}),{threshold:.1});
  document.querySelectorAll('.fade').forEach(e=>o.observe(e));
  const links=[...document.querySelectorAll('nav a[href^="#"]:not(.name)')];
  const onScroll=()=>{   let cur=links[0];links.forEach(a=>{if(document.querySelector(a.hash).getBoundingClientRect().top<innerHeight*.35)cur=a});
   if(innerHeight+scrollY>=document.documentElement.scrollHeight-2)cur=links[links.length-1];
   links.forEach(a=>a.classList.toggle('on',a===cur))};
  addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
  return ()=>{o.disconnect();removeEventListener('scroll',onScroll);removeEventListener('resize',onScroll)};
 },[]);
 return <>
 <nav aria-label="Sections"><a className="name" href="#home">{C.name}</a>{NAV.map(([id,t])=><a key={id} href={'#'+id}>{t}</a>)}
  <span className="icons"><Social href={C.linkedin} name="LinkedIn" icon="linkedin-in"/><Social href={C.medium} name="Medium" icon="medium"/></span></nav>
 <main>
  {/* Greeting */}
  <header id="home" className="fade">
   <div className="hero"><ColorPhoto p={PICS.profile}/><div className="bubble">
    <h1>{C.greeting}</h1>
    <svg className="wave" width="160" height="14" viewBox="0 0 160 14" aria-hidden="true"><path d="M2 7q13-9 26 0t26 0 26 0 26 0 26 0 26 0" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round"/></svg></div></div>
   <p>{C.intro} <span style={{whiteSpace:'nowrap'}}><Flashcard/>.</span></p>
   <p>{C.chat}</p>
   <a className="btn msg" href={C.linkedin} target="_blank" rel="noopener" aria-label="Message me on LinkedIn">Message me on <span className="li-logo" aria-hidden="true" dangerouslySetInnerHTML={{__html:'<i class="fa-brands fa-linkedin"></i>'}}/></a>
  </header>
  {/* About me */}
  <Section id="about" title="About Me"><div className="about"><div className="card"><p style={{margin:0}}>{about()}</p></div>
   <img className="about-photo" src={PICS.hover.src} alt={PICS.hover.alt} style={{objectPosition:PICS.hover.position}}/></div></Section>
  {/* Work experience */}
  <Section id="work" title="Experience"><Tabs label="Experience" items={C.work}/><Photos label="work" imgs={PICS.work.length?PICS.work:undefined}/></Section>
  {/* Education */}
  <Section id="education" title="Education"><div className="school"><div className="campus"><img src={CAMPUS.src} alt={CAMPUS.alt} style={{objectPosition:CAMPUS.position}}/></div><div className="card"><h3>{C.school}</h3><div>{C.degree}</div><div>{C.concentration}</div><small>{C.schoolDates}</small></div></div><Photos label="education" imgs={PICS.education.length?PICS.education:undefined}/></Section>
  {/* Skills and certificates */}
  <Section id="certs" title="Skills & Certificates"><div className="card"><h3>Skills</h3><ul className="skills">{C.skills.map((x,n)=><li key={n}>{x}</li>)}</ul>
   <h3>Certificates</h3>{C.certificates.length?C.certificates.map((x,n)=><div key={n}>{x}</div>):<small>Coming soon</small>}</div></Section>
  {/* Bottom links */}
  <Social href={C.linkedin} name="LinkedIn" icon="linkedin-in"/><Social href={C.medium} name="Medium" icon="medium"/>
  <p style={{color:'var(--mut)',fontSize:'.85rem',marginTop:'2rem'}}>Last updated {C.lastUpdated}</p>
 </main></>;
}
const root=document.getElementById('root');
if(C){document.documentElement.classList.add('js');ReactDOM.flushSync(()=>ReactDOM.createRoot(root).render(<App/>));}
else root.textContent='content.js did not load. Check it for a missing quote or comma.';
