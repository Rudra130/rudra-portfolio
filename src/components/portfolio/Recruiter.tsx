import { useState } from 'react'
import { Download, X } from 'lucide-react'
import { identity, profileData as p } from '@/data/profile'
import { projectNames, projectsData } from '@/data/projects'
import './recruiter.css'

const tech = new Set([...p.skills.flatMap(group=>group.skills),...projectsData.flatMap(project=>project.technologies),
  'OAuth 2.0','SSO','Authentication','REST APIs','Distributed Tracing'])
const terms = (value:string) => ' '+value.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()+' '
const alternatives: Record<string,string[]>={'OAuth 2.0':['oauth','oauth2'],'React 19':['react'],'REST APIs':['rest','rest api'],'Three.js / R3F':['three.js','r3f'],'Chroma / FAISS':['chroma','faiss']}

export function Recruiter({exit}:{exit:()=>void}) {
  const [description,setDescription]=useState('')
  const text=terms(description)
  const found=[...tech].filter(name=>[name,...(alternatives[name]??[])].some(term=>text.includes(terms(term))))
  const matches=projectsData.map(project=>({project,skills:project.technologies.filter(t=>found.includes(t))}))
    .filter(row=>row.skills.length).sort((a,b)=>b.skills.length-a.skills.length)
  return <section className="wrap recruiter" id="recruiter">
    <div data-assemble className="resume-top"><span className="eyebrow">Recruiter mode</span><button onClick={exit}><X size={16}/>Exit mode</button></div>
    <div className="resume-columns">
      <div data-assemble>
        <h1>{p.name}</h1><h2>{identity.role}</h2>
        <p>{p.summary}</p>
        <a href={p.resumePath} className="btn primary" download><Download size={16}/>Download resume</a>
        <a href={'mailto:'+p.email}>{p.email}</a>
      </div>
      <div data-assemble>
        <label htmlFor="job">Compare a job description</label>
        <p>Find matching terms in Rudra’s skills and projects. This check runs on your device.</p>
        <textarea maxLength={15000} id="job" placeholder="Paste the job description here…" value={description} onChange={e=>setDescription(e.target.value)}/>
        {description.trim() && <div aria-live="polite" className="matches">
          <strong>{found.length?'Documented skills':'No exact skill names found'}</strong>
          <p>{found.filter(t=>!(t==='React 19'&&found.includes('React'))).join(' · ')}</p>
          {matches.map(({project,skills})=><p key={project.id}><b>{projectNames[project.id]??project.title}</b> — {skills.join(', ')}</p>)}
        </div>}
      </div>
    </div>
  </section>
}
