import { useState, useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight, ArrowUp, Menu, X, MapPin, Mail, Copy, Check, ArrowRight, Grid3X3, Zap, Command, Pause, Play, ChevronDown, Orbit, Search } from 'lucide-react'
import Field from './Field'
import { projects } from './Projects'
import { experiences } from './Experience'
import { certifications } from './Certifications'
import { skillsData } from './Skills'

const github = 'https://github.com/Santhosh2313'
const email = '7sandy4444@gmail.com'
const sections = ['About','Projects','Experience','Skills','Certifications','Contact']
const views = [
  ['Curious Visitor','#91bce2','Constellation','I build AI agents and full-stack web apps.','Projects'],
  ['Recruiter','#85adff','Ambient','AI engineering student open to work.','Experience'],
  ['Engineer','#52dda2','Network','I build multi-agent systems with Python.','Skills'],
  ['Designer','#b29af9','Ribbon','I design interfaces for talking to AI.','Projects'],
  ['CTO / Manager','#efb568','Grid','I build AI tools for climate and health.','Experience'],
  ['Gamer','#ff8984','Orbit','Explore my projects and play with particles.','Projects']
]

function Header({view,setView}){
  const [open,setOpen]=useState(false)
  const [query,setQuery]=useState('')
  const dialog=useRef(null)
  const results=['Home',...sections].filter(s=>s.toLowerCase().includes(query.toLowerCase()))
  function show(){
    setQuery('')
    dialog.current.showModal()
  }
  useEffect(()=>{
    function shortcut(e){
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();show()}
      if(e.key==='Escape') setOpen(false)
    }
    window.addEventListener('keydown',shortcut)
    return ()=>window.removeEventListener('keydown',shortcut)
  },[])
  function links(items){
    return items.map(s=><a key={s} href={'#'+s.toLowerCase()} onClick={()=>{setOpen(false);dialog.current.close()}}>{s}</a>)
  }
  return <header>
    <div className="bar">
      <a className="logo" href="#home" onClick={()=>setOpen(false)}><b>SB</b> Santhosh B</a>
      <nav className={open?'open':''}>{links(sections)}</nav>
      <label><Orbit/><select aria-label="Perspective" value={view} onChange={e=>setView(Number(e.target.value))}>
        {views.map(([name],i)=><option key={name} value={i}>{name}</option>)}
      </select><ChevronDown/></label>
      <button className="key" aria-label="Jump to section" onClick={show}><Command/> K</button>
      <button className="menu" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div>
    <dialog ref={dialog} aria-label="Jump to section">
      <div className="links"><Search/><input autoFocus placeholder="Jump to section…" value={query} onChange={e=>setQuery(e.target.value)}
        onKeyDown={e=>{if(e.key==='Enter')dialog.current.querySelector('a')?.click()}}/>
        <button aria-label="Close search" onClick={()=>dialog.current.close()}><X/></button></div>
      {results.length?links(results):<p>No matching sections</p>}
    </dialog>
  </header>
}

function Hero({view}){
  const [name,color,mode,title,target]=views[view]
  const [paused,setPaused]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [snap,setSnap]=useState(false)
  const [pulse,setPulse]=useState(0)
  return <section id="home">
    <Field {...{mode,color,snap,pulse,paused}}/>
    <div className="intro">
      <div className="badges"><span><i/>Santhosh B <em>/</em> <s>{name}</s></span><span><i/>Available</span></div>
      <h1 key={name}>{title}</h1>
      <p>I’m Santhosh, an AI engineering student in Chennai. I use Python and generative AI to build tools for climate analysis, health tracking and career planning.</p>
      <div className="actions">
        <a href={'#'+target.toLowerCase()}>View {target} <ArrowRight/></a>
        <a href="#contact">Let’s talk <ArrowUpRight/></a>
      </div>
      <div className="controls">
        <small>Field</small>
        <button aria-pressed={snap} onClick={()=>setSnap(!snap)}><Grid3X3/>Voxel Snap: {snap?'ON':'OFF'}</button>
        <button disabled={paused} onClick={()=>setPulse(pulse+1)}><Zap/>Shockwave<span> Pulse</span></button>
        <button aria-label={paused?'Play animation':'Pause animation'} onClick={()=>setPaused(!paused)}>{paused?<Play/>:<Pause/>}</button>
      </div>
    </div>
    <aside>
      <div className="identity"><b>SB</b><div>Santhosh B<small><MapPin/> Chennai, India</small></div></div>
      <dl>
        <div><dt>Perspective</dt><dd>{name}</dd></div>
        <div><dt>Field Topology</dt><dd>{snap?'Voxel':mode}</dd></div>
        <div><dt>Motion</dt><dd>{paused?'Paused':'Active'}</dd></div>
        <div><dt>Projects</dt><dd>26+ on GitHub</dd></div>
      </dl>
      <Socials/>
    </aside>
  </section>
}

function Minimap(){
  const [active,setActive]=useState('home')
  useEffect(()=>{
    const items=[...document.querySelectorAll('main section')]
    function track(){
      const bottom=scrollY+innerHeight>=document.documentElement.scrollHeight-2
      setActive(bottom?'contact':items.filter(s=>s.getBoundingClientRect().top<innerHeight*.4).at(-1)?.id)
    }
    track()
    window.addEventListener('scroll',track)
    return ()=>window.removeEventListener('scroll',track)
  },[])
  return <div className="map">{['Home',...sections].map(s=><a key={s} aria-label={s} title={s} aria-current={active===s.toLowerCase()?'location':undefined} href={'#'+s.toLowerCase()}/>)}</div>
}

function Socials() {
  return <div className="links">
    <a href={github}>GitHub <ArrowUpRight/></a>
    <a href="https://www.linkedin.com/in/santhosh2313/">LinkedIn <ArrowUpRight/></a>
  </div>
}

function Work() {
  const [all,setAll] = useState(false)
  return <section id="projects">
    <div className="heading"><h2>Selected projects</h2>
      <button onClick={()=>setAll(!all)} aria-expanded={all}>{all?'Show featured':'View all projects'} {all?<ArrowUp/>:<ArrowDown/>}</button>
    </div>
    <div className="grid">{projects.slice(0,all?6:3).map(p=><article key={p.id}>
      <div className="cover">
        <svg viewBox="0 0 360 190" aria-hidden="true">
          {Array.from({length:28},(_,i)=>p.id%3===1?
            <path key={i} d={`M-5 ${135+i*4} Q80 ${160-i*6} 160 ${80+i*4} T365 ${5+i*7}`}/>:
            p.id%3===2?<ellipse key={i} cx="180" cy="95" rx="128" ry="30" transform={`rotate(${i*6.43} 180 95)`}/>:
            <rect key={i} x={70+i*3} y={-15+i*3} width={220-i*6} height={220-i*6} transform={`rotate(${i*3} 180 95)`}/>)}
        </svg>
      </div>
      <h3>{p.github==='#'?p.title:<a href={p.github}>{p.title} <ArrowUpRight/></a>}</h3>
      <p>{p.desc}</p><Tags items={p.stack}/>
    </article>)}</div>
  </section>
}

function Tags({items}) {
  return <div className="tags">{items.map(t=><span key={t}>{t}</span>)}</div>
}

function Contact() {
  const [status,setStatus] = useState('')
  async function copy() {
    try { await navigator.clipboard.writeText(email); setStatus('Copied') }
    catch { setStatus('Select the address to copy it manually') }
    setTimeout(()=>setStatus(''),3000)
  }
  return <section id="contact">
    <h2>Let’s talk.</h2>
    <div className="links"><a href={'mailto:'+email}><Mail/>{email}</a>
      <button onClick={copy} aria-label="Copy email address">{status==='Copied'?<Check/>:<Copy/>}</button>
      <span role="status">{status}</span>
    </div>
    <Socials/>
  </section>
}

export default function App() {
  const [view,setView]=useState(0)
  return <div style={{'--accent':views[view][1]}}>
    <Header view={view} setView={setView}/>
    <Minimap/>
    <main className="wrap">
      <Hero view={view}/>
      <section id="about"><h2>About me</h2>
        <p>I’m studying for a B.Tech in Computer Science and Business Systems at Panimalar Engineering College in Chennai (CGPA 8.12). During my applied AI internship, I built a chatbot with IBM watsonx Assistant. I’m looking for AI engineering roles where I can keep working on conversational tools and multi-agent systems.</p>
        <a href={github+'?tab=repositories'}>Explore 26+ GitHub repositories <ArrowUpRight/></a>
      </section>
      <Work/>
      <section id="experience"><h2>Experience</h2>
        {experiences.map(e=><div className="row" key={e.role}><div><h3>{e.role}</h3>{e.company} · {e.period}</div>
          <ul>{e.bullets.map(b=><li key={b}>{b}</li>)}</ul></div>)}
      </section>
      <section id="skills"><h2>Skills</h2>{skillsData.map(s=><div key={s.id} className="row"><h3>{s.title}</h3><Tags items={s.tags}/></div>)}</section>
      <section id="certifications"><h2>Certifications</h2>
        {[...new Set(certifications.map(c=>c.category))].map(name=>{
          const group=certifications.filter(c=>c.category===name)
          return <details key={name}><summary>{name} ({group.length})</summary>
            <ul>{group.map(c=><li key={c.id}>{c.title} · {c.issuer}</li>)}</ul></details>
        })}
      </section>
      <Contact/>
    </main>
    <footer className="wrap">© 2026 Santhosh B <a href="#home">Back to top <ArrowUp/></a></footer>
  </div>
}
