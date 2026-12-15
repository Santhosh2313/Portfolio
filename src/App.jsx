import { useState } from 'react'
import { ArrowDown, ArrowUpRight, ArrowUp, Menu, X, MapPin, Mail, Copy, Check } from 'lucide-react'
import Knot from './Knot'
import { projects } from './Projects'
import { experiences } from './Experience'
import { certifications } from './Certifications'
import { skillsData } from './Skills'

const github = 'https://github.com/Santhosh2313'
const email = '7sandy4444@gmail.com'
const sections = ['Projects','About','Experience','Skills','Certifications']

function Header() {
  const [open,setOpen] = useState(false)
  return <header onKeyDown={e=>{if(e.key==='Escape') setOpen(false)}}>
    <div className="wrap bar" onClick={e=>{if(e.target.closest('a')) setOpen(false)}}>
      <a className="logo" href="#home">SB<span>.</span></a>
      <nav className={open?'open':''}>{sections.map(s=><a href={'#'+s.toLowerCase()} key={s}>{s}</a>)}</nav>
      <a className="pill" href="#contact">Let’s talk <ArrowUpRight/></a>
      <button className="menu" aria-expanded={open} aria-label="Toggle navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div>
  </header>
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
  return <>
    <Header/>
    <main className="wrap">
      <section id="home">
        <div>
          <div className="status"><i/>Open to work</div>
          <h1>Santhosh B<span>.</span></h1>
          <strong>AI Engineering Student</strong>
          <p>I build AI agents and full-stack web apps with Python, from climate analysis tools to conversational assistants.</p>
          <div className="actions"><a className="pill" href="#projects">View projects <ArrowDown/></a><Socials/></div>
          <small><MapPin/> Chennai, India</small>
        </div>
        <Knot/>
      </section>
      <Work/>
      <section id="about"><h2>About me</h2>
        <p>I’m studying for a B.Tech in Computer Science and Business Systems at Panimalar Engineering College in Chennai (CGPA 8.12). During my applied AI internship, I built a chatbot with IBM watsonx Assistant. I’m looking for AI engineering roles where I can keep working on conversational tools and multi-agent systems.</p>
        <a href={github+'?tab=repositories'}>Explore 26+ GitHub repositories <ArrowUpRight/></a>
      </section>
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
  </>
}
