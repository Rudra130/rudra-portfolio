import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, ArrowUp, Layers3, X } from 'lucide-react'
import { motion } from 'motion/react'
import { projectsData, projectNames, featured } from '@/data/projects'
import { profileData } from '@/data/profile'
import type { ProjectRecord } from '@/types/content'
import { ProjectArt } from './ProjectArt'

export type ProjectMode = 'featured' | 'all' | 'backend' | 'ai' | 'compare' | 'barternow'
const ordered = [...featured.map(id=>projectsData.find(p=>p.id===id)!),...projectsData.filter(p=>!featured.includes(p.id))]
const modes = {
  featured: ordered.slice(0,3),
  all: ordered,
  backend: ordered.filter(p=>p.technologies.some(t=>['FastAPI','Spring Boot','Express.js'].includes(t))),
  ai: ordered.filter(p=>p.category==='AI / ML'||['log-investigation','barternow','rudraos'].includes(p.id)),
  compare: ordered.slice(0,5),
  barternow: ordered.filter(p=>p.id==='barternow'),
}
const labels = {featured:'Featured projects', all:'All projects',backend:'Backend projects',ai:'AI projects',compare:'Compare projects',barternow:'BarterNow architecture'}
const title = (p:ProjectRecord) => projectNames[p.id] || p.title

function Details({project:p,close}:{project:ProjectRecord,close:()=>void}) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(()=>{
    const el = dialog.current!
    el.showModal()
    return ()=>el.close()
  },[])
  return <dialog ref={dialog} onCancel={close} onClick={e=>{if(e.target===e.currentTarget)close()}} aria-labelledby="project-title" className="project-dialog">
    <motion.article initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}>
      <button onClick={close} className="dismiss" aria-label="Close project"><X/></button>
      <div className="eyebrow">{p.category}</div>
      <h2 id="project-title">{title(p)}</h2>
      <p>{p.description}</p>
      <ul>{p.keyFeatures.map(item=><li key={item}>{item}</li>)}</ul>
      <div className="stack">{p.technologies.map(t=><span key={t}>{t}</span>)}</div>
      {p.liveUrl && (
        <a href={p.liveUrl} target="_blank" rel="noreferrer" className="btn">
          {p.liveUrl.includes('github.com') ? 'Frontend repo' : 'Visit live site'} <ArrowUpRight size={15}/>
        </a>
      )}
      {p.githubUrl && p.githubUrl!==profileData.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" className="btn">Source on GitHub <ArrowUpRight size={15}/></a>}
      {p.id==='vitpose' && <a className="btn" href="#research" onClick={close}>Read research <ArrowRight size={15}/></a>}
    </motion.article>
  </dialog>
}

export function Projects({mode, change}:{mode:ProjectMode,change:(m:ProjectMode)=>void}) {
  const [selected, select] = useState<ProjectRecord|null>(null)
  return <section id="projects" className="wrap projects" aria-labelledby="work-heading">
    <div className="work-heading" data-enter><h2 id="work-heading"><Layers3/>{labels[mode]}</h2>
      <button onClick={()=>change(mode==='featured'?'all':'featured')}>{mode==='featured'?<>View all projects <ArrowRight size={15}/></>:<>Featured <ArrowUp size={15}/></>}</button>
    </div>
    {mode!=='featured' && <div className="filters">{(['all','backend','ai','compare'] as const).map(f=>
      <button key={f} onClick={()=>change(f)} aria-pressed={f===mode}>{labels[f]}</button>
    )}</div>}
    <div className={'work-grid '+mode}>
      {modes[mode].map(p=><motion.button key={p.id} type="button" className="work-card" data-enter data-project={p.id}
        whileTap={{scale:0.99}} onClick={()=>select(p)} aria-haspopup="dialog">
        <ProjectArt id={p.id}/>
        <ArrowUpRight className="card-link" size={18}/>
        <span className="card-title">{title(p)}</span>
        <span className="card-caption">{mode==='barternow'?p.description:p.tagline}</span>
        <span className="stack">{p.technologies.slice(0,mode==='featured'?3:8).map(t=><span key={t}>{t}</span>)}</span>
      </motion.button>)}
    </div>
    {selected && <Details project={selected} close={()=>select(null)}/>}
  </section>
}
