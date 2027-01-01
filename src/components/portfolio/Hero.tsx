import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight, BriefcaseBusiness, Menu, Moon, RotateCcw, Sparkles, Sun, X } from 'lucide-react'
import { motion } from 'motion/react'
import { GithubIcon } from '../ui/icons/BrandIcons'
import SolarSystem from '../three/SolarSystem'
import { identity, profileData } from '@/data/profile'

type Controls = { navigate: (id: string) => void, ask: () => void }
const links = ['Home', 'Experience', 'Projects', 'Skills', 'Research']

export function Navbar({ navigate, ask, replay, recruiter, toggleRecruiter, theme, toggleTheme }: Controls & {
  replay: () => void
  recruiter: boolean
  toggleRecruiter: () => void
  theme: 'dark' | 'light'
  toggleTheme: (event: React.MouseEvent<HTMLButtonElement>) => void
}) {
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    function update() {
      const current = ['projects','experience','skills','research','contact']
        .find(id => {
          const box = document.getElementById(id)?.getBoundingClientRect()
          return box && box.top <= 170 && box.bottom > 170
        })
      setActive(current ?? 'home')
    }
    function escape(e: KeyboardEvent) { if (e.key === 'Escape') setMenu(false) }
    window.addEventListener('scroll', update, {passive:true})
    window.addEventListener('keydown', escape)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('keydown', escape)
    }
  }, [])
  const jump = (id:string) => { setMenu(false); navigate(id) }
  const nav = links.map(link => {
    const id = link.toLowerCase()
    return <a key={id} href={'#'+id} aria-current={active===id ? 'location' : undefined}
      onClick={e => {e.preventDefault(); jump(id)}}>{link}</a>
  })
  const resume = <a href={profileData.resumePath} download>Resume <ArrowUpRight size={15}/></a>
  const github = <a href={profileData.githubUrl} aria-label="GitHub" target="_blank" rel="noreferrer"><GithubIcon className="size-[19px]" /></a>
  return <header className="mast">
    <div className="wrap nav-inner">
      <a className="wordmark" href="#home" onClick={e => {e.preventDefault(); jump('home')}}>
        <span className="brand-icon"/>{identity.brand}
      </a>
      <nav className="destinations" aria-label="Sections" data-enter>{nav}</nav>
      <div className="utilities" data-enter>
        <button
          onClick={toggleRecruiter}
          className={recruiter ? 'recruiter-btn active' : 'recruiter-btn'}
          aria-pressed={recruiter}
          aria-label={recruiter ? 'Exit recruiter mode' : 'Recruiter mode'}
          title={recruiter ? 'Exit recruiter mode' : 'Recruiter mode'}
        >
          <BriefcaseBusiness size={15}/><span>{recruiter ? 'Exit recruiter' : 'Recruiter mode'}</span>
        </button>
        <button onClick={ask}><Sparkles size={16} className="text-blue-400"/>Ask AI</button>
        {resume}
        {github}
        <button className="replay" aria-label="Replay Build" title="Replay Build" onClick={replay}>
          <RotateCcw size={14}/><span>Replay Build</span>
        </button>
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        >
          {theme === 'light' ? <Moon size={16}/> : <Sun size={16}/>}
        </button>
        <button className="hamburger" aria-label="Menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
      </div>
      {menu && <nav className="mobile-menu" aria-label="Mobile navigation" onClick={()=>setMenu(false)}>
        {nav}<button onClick={toggleRecruiter}>{recruiter?'Exit recruiter mode':'Recruiter mode'}</button>
        <button type="button" onClick={toggleTheme}>
          {theme === 'light' ? <><Moon size={15}/>Dark mode</> : <><Sun size={15}/>Light mode</>}
        </button>
        {resume}<a href={profileData.githubUrl} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a>
      </nav>}
    </div>
  </header>
}

export function Hero({navigate,ask}: Controls) {
  return <section id="about" aria-label="About" className="hero wrap">
    <div className="intro">
      <div className="live" data-enter><i/><b className="font-medium">LIVE</b><span>/</span><span>{identity.site}</span></div>
      <h1 aria-label={profileData.name} data-enter><span className="letters" aria-hidden="true">{Array.from(profileData.name).map((c,i) =>
        <span key={i}>{c}</span>)}</span><span className="full-stop">.</span></h1>
      <p className="job" data-enter>{identity.role}</p>
      <p className="summary" data-enter>{identity.introduction}</p>
      <div className="hero-actions">
        <motion.button whileTap={{scale:0.96}} className="btn primary" data-enter onClick={ask}><Sparkles size={18}/>Ask my AI</motion.button>
        <motion.a whileTap={{scale:0.96}} className="btn" data-enter href="#projects" onClick={e=>{e.preventDefault(); navigate('projects')}}>Explore projects <ArrowDown size={16}/></motion.a>
      </div>
    </div>
    <div className="solar-stage" data-enter><SolarSystem onNavigate={navigate}/></div>
  </section>
}
