import { Check, Pause, Play, SkipForward } from 'lucide-react'
import { agents, type Agent } from '@/lib/agents/agents'
import type { CSSProperties } from 'react'
import './overlay.css'

function AgentCursor({ id }: {id:Agent}) {
  const [name,color,role] = agents[id]
  return <div className="agent" data-agent={id} data-role={role} style={{'--ink':color} as CSSProperties}>
    <span className="ripple" />
    <svg className="tip" viewBox="0 0 28 30" fill={color} stroke="white" strokeWidth="1.45" strokeLinejoin="round">
      <path d="M2 2 24 16.4 13.7 17.8 9.1 27Z"/>
    </svg>
    <span className="agent-tag">{name}<Check size={13} strokeWidth={3}/></span>
    <span className="message"/>
  </div>
}

export function AgentOverlay({skip,pause,paused}:{skip:()=>void,pause:()=>void,paused:boolean}) {
  return <>
    <div className="blueprint" aria-hidden>
      <div className="seed-particle"/>
      <div className="guide-x"/><div className="guide-y"/>
      {['intro','destinations','projects','hero-actions','summary'].map(cls=>
        <div key={cls} className="frame" data-box={cls}>
          <svg width="100%" height="100%"><rect width="100%" height="100%" fill="none" stroke="currentColor" pathLength="1" strokeDasharray="1"/></svg>
          <i/><i/><i/><i/>
          {cls==='intro'&&<div className="skeleton"><b/><b/><b/><b/></div>}
          {cls==='projects'&&<div className="blanks"><b/><b/><b/></div>}
        </div>
      )}
      <div className="scan"/>
      {[0,1,2].map(i=><span className="qa-check" key={i}><Check size={15} strokeWidth={3}/></span>)}
    </div>
    <div className="cursors" aria-hidden>{(Object.keys(agents) as Agent[]).map(id=><AgentCursor id={id} key={id}/>)}</div>
    <div className="build-info">
      <span><i/><span data-phase>Initializing</span></span>
      <button onClick={pause} aria-label={paused?'Resume animation':'Pause animation'}>{paused?<Play size={15}/>:<Pause size={15}/>}</button>
      <button onClick={skip}>Skip intro <SkipForward size={14}/></button>
    </div>
  </>
}
