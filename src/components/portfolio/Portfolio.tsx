'use client'

import { useCallback, useLayoutEffect, useRef, useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'
import { MotionConfig } from 'motion/react'
import { AgentOverlay } from '../agents/AgentOverlay'
import { createBuild } from '@/lib/agents/master'
import { sectionDirector } from '@/lib/agents/sections'
import { defaults, update, usePortfolio } from '@/store/portfolio'
import type { PortfolioAction } from '@/lib/ai/actions'
import { profileData } from '@/data/profile'
import { getRevealOrigin, runCircularThemeTransition } from '@/utils/themeTransition'
import CommandBar from '../ai/CommandBar'
import { Hero, Navbar } from './Hero'
import { Projects, type ProjectMode } from './Projects'
import { Recruiter } from './Recruiter'
import { Contact, Experience, Research, Skills } from './Sections'

const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const toggleChat=(open:boolean)=>update({open})
const readTheme=():'dark'|'light'=>document.documentElement.dataset.theme==='light'?'light':'dark'
const subscribeTheme=(onChange:()=>void)=>{
  const observer=new MutationObserver(onChange)
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})
  return ()=>observer.disconnect()
}

export function Portfolio() {
  const root=useRef<HTMLDivElement>(null)
  const intro=useRef<ReturnType<typeof createBuild>|null>(null)
  const sections=useRef<ReturnType<typeof sectionDirector>|null>(null)
  const {recruiter,expanded,mode,open,paused}=usePortfolio()
  const theme=useSyncExternalStore(subscribeTheme,readTheme,()=>'dark' as const)

  const toggleTheme = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    const origin = getRevealOrigin(event)
    runCircularThemeTransition(origin, () => {
      const next = readTheme() === 'dark' ? 'light' : 'dark'
      document.documentElement.dataset.theme = next
      try {
        localStorage.setItem('rudra:theme', next)
      } catch {}
    })
  }, [])

  const finish=useCallback(()=> {
    intro.current?.cancel()
    intro.current=null
    update({paused:false})
    sections.current?.watch(innerWidth>760 && document.querySelector('#projects')!.getBoundingClientRect().top<innerHeight-90)
  },[])
  const start=useCallback((replay:boolean)=> {
    if(!root.current)return
    sections.current?.stop()
    try { intro.current=createBuild(root.current,replay,finish) }
    catch {
      delete root.current.dataset.building
      root.current.querySelectorAll<HTMLElement>('[data-enter],.command-dock').forEach(el=>el.removeAttribute('style'))
      finish()
    }
  },[finish])
  const skip=useCallback(()=>{ if(intro.current)finish() },[finish])
  useLayoutEffect(()=>{
    sections.current=sectionDirector()
    const prepare=document.documentElement.dataset.prepare
    if(prepare && !reduced() && window.scrollY<50)start(false)
    else sections.current.watch(false)
    delete document.documentElement.dataset.prepare
    const media=matchMedia('(prefers-reduced-motion: reduce)')
    const onReduce=()=>{if(media.matches){skip();sections.current?.cancel()}}
    const key=(e:KeyboardEvent)=>{
      if(document.querySelector('dialog[open]'))return
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
        e.preventDefault()
        skip()
        toggleChat(!usePortfolio.getState().open)
      } else if (e.key==='Escape') {
        skip()
        toggleChat(false)
      }
    }
    const scroll=()=>{if(scrollY>85)skip()}
    window.addEventListener('keydown',key)
    window.addEventListener('scroll',scroll,{passive:true})
    media.addEventListener('change',onReduce)
    return ()=>{
      window.removeEventListener('keydown',key)
      window.removeEventListener('scroll',scroll)
      media.removeEventListener('change',onReduce)
      sections.current?.stop()
      if(intro.current) {
        intro.current.cancel()
        intro.current=null
        document.documentElement.dataset.prepare='true'
      }
    }
  },[start,skip])
  function navigate(id:string,animate=false) {
    skip()
    if(id==='home'||id==='about')window.scrollTo({top:0,behavior:reduced()?'instant':'smooth'})
    else document.getElementById(id)?.scrollIntoView({behavior:reduced()?'instant':'smooth'})
    if(animate)sections.current?.build(id,true)
  }
  function setMode(next:ProjectMode){
    flushSync(()=>update({mode:next}))
    navigate('projects',true)
  }
  function replay() {
    skip()
    flushSync(()=>update(defaults))
    window.scrollTo({top:0,behavior:'instant'})
    if(!reduced())start(true)
  }
  function changeRecruiter(value:boolean) {
    skip()
    flushSync(()=>update({recruiter:value,expanded:value,mode:value?'compare':'featured'}))
    window.scrollTo({top:0,behavior:'instant'})
    sections.current?.build('recruiter',true)
  }
  function action(name:PortfolioAction){
    switch(name){
      case 'resume':{
        const link=document.createElement('a')
        link.href=profileData.resumePath
        link.download='Rudra_Tiwari_Resume.pdf'
        link.click()
        return
      }
      case 'rebuild':return replay()
      case 'recruiter':return changeRecruiter(true)
      case 'barternow':case 'ai':case 'compare':case 'backend':return setMode(name)
      case 'projects':return setMode('all')
      case 'experience':flushSync(()=>update({expanded:true}));break
    }
    navigate(name,true)
  }
  const ask=()=>{skip();toggleChat(true)}
  return <MotionConfig reducedMotion="user">
    <div id="home" className={'os'+(recruiter?' resume-mode':'')} ref={root}>
      <div className="dot-field" aria-hidden/>
      <Navbar {...{ask,navigate,replay,recruiter,theme,toggleTheme}} toggleRecruiter={()=>changeRecruiter(!recruiter)}/>
      <main>
        <Hero {...{ask,navigate}}/>
        {recruiter&&<Recruiter exit={()=>changeRecruiter(false)}/>}
        <Projects mode={mode} change={setMode}/>
        <Experience expanded={expanded} onToggle={()=>update({expanded:!expanded})}/>
        <Skills/>
        <Research/>
        <Contact/>
      </main>
      <CommandBar open={open} onOpenChange={toggleChat} onAction={action}/>
      <AgentOverlay paused={paused} skip={skip} pause={()=>{
        intro.current?.pause(!paused)
        update({paused:!paused})
      }}/>
    </div>
  </MotionConfig>
}
