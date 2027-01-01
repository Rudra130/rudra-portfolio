import { gsap } from 'gsap'
import type { Agent, Track } from './agents'
import { animateCursors, hideCursors } from './cursors'

type Action = [Agent,string,Agent,string]
const teams: Record<string,Action>={
  projects:['engineer','Building case studies...','designer','Adding visuals...'],
  experience:['architect','Creating timeline...','writer','Adding experience...'],
  skills:['architect','Connecting skills...','interaction','Connecting interactions...'],
  research:['writer','Adding methodology...','designer','Drawing comparison...'],
  contact:['writer','Adding contact details...','interaction','Linking profiles...'],
  recruiter:['architect','Arranging résumé...','writer','Adding experience...'],
}

export function sectionDirector() {
  let current:gsap.core.Timeline | undefined
  const visited=new Set<string>()
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  function cancel(){
    current?.revert()
    current=undefined
    hideCursors()
  }
  function build(id:string,requested=false) {
    const el=document.getElementById(id)
    if (!el || !teams[id] || reduce.matches) return
    if(!requested && visited.has(id))return
    cancel()
    visited.add(id)
    const tl=gsap.timeline({onComplete:cancel})
    current=tl
    const [lead,task,helper,second]=requested&&id==='projects'?
      ['architect','Arranging projects...','engineer','Projects connected.'] as Action:teams[id]
    const target='#'+id
    const tracks:Track[]=[
      [lead,[0,'screen',-.07,.45,'entering'],[.38,target,.12,.14,'drawing',task],
        [.92,target,.24,.62,'dragging'],[1.34,'screen',-.12,.76,'exiting']],
      [helper,[.44,'screen',1.13,.74,'entering'],[.94,target,.64,.26,'building',second],
        [1.39,target,.7,.49,'completed'],[1.78,'screen',1.15,.84,'exiting']],
    ]
    if(id==='experience')tracks.push(['interaction',[1.06,'screen',-.09,.7,'entering'],[1.44,'.career-toggle',.79,.55,'selecting'],[1.89,'screen',-.09,.81,'exiting']])
    animateCursors(tl,tracks)
    const items=el.querySelectorAll(id==='projects'?'.work-card':'[data-assemble]')
    if(items.length)tl.from(items,{opacity:0,y:24,duration:.45,stagger:{amount:.61},ease:'power2.out'},.13)
    const lines=el.querySelectorAll('[data-connection]')
    if(lines.length)tl.fromTo(lines,{strokeDasharray:1,strokeDashoffset:1},{strokeDashoffset:0,duration:.75,stagger:.035},.62)
    const line=el.querySelector('[data-timeline]')
    if(line)tl.from(line,{scaleY:0,transformOrigin:'top',duration:.79},.21)
    if(id==='projects'){
      tl.from(el.querySelectorAll('.art,.stack span'),{opacity:0,scale:.84,stagger:{amount:.67},duration:.34},.6)
    }
    if(requested)tl.fromTo(el,{boxShadow:'inset 0 2px #438cff'},{boxShadow:'inset 0 2px transparent',duration:1.5},.22)
  }
  const observer=new IntersectionObserver(entries=>{
    if(document.querySelector('[data-building]'))return
    for(const entry of entries) {
      if(!entry.isIntersecting || entry.boundingClientRect.bottom<125)continue
      const id=entry.target.id
      try { if(sessionStorage.getItem('rudra:'+id))continue } catch {}
      build(id)
      try {sessionStorage.setItem('rudra:'+id,'1')} catch {}
    }
  },{rootMargin:'-74px 0px -15% 0px'})
  return {
    cancel,
    watch(inIntro:boolean){
      if(inIntro)visited.add('projects')
      document.querySelectorAll('.content-section,#projects').forEach(el=>observer.observe(el))
    },
    build,
    stop(){observer.disconnect();cancel()},
  }
}
