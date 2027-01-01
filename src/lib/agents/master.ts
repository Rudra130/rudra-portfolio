import { gsap } from 'gsap'
import { solarClock } from '@/components/three/clock'
import { phases, schedule, type Phase } from './scheduler'
import { openingTracks } from './agents'
import { animateCursors, hideCursors } from './cursors'
import { drawBlueprint } from './blueprint'

export function createBuild(root:HTMLElement,replay:boolean,finished:()=>void) {
  const mobile=matchMedia('(max-width:760px)').matches
  const cards=root.querySelector('#projects')!.getBoundingClientRect().top<innerHeight-90 && !mobile
  const mast=root.querySelector<HTMLElement>('[data-phase]')!
  const title=root.querySelector('h1')!
  const letters=title.querySelectorAll<HTMLElement>('.letters span')
  const caret=document.createElement('span')
  caret.className='typing-caret'
  title.appendChild(caret)
  const draw=gsap.timeline({paused:true,onComplete:finished})
  const old=gsap.timeline({paused:true})
  const start=()=>{
    root.dataset.building='true'
    solarClock.progress=0
    solarClock.paused=true
    old.revert()
    draw.play(0)
  }
  const context=gsap.context(()=>{
    if(replay){
      old.to('[data-enter],.command-dock',{opacity:0,y:-14,scale:.97,duration:.32,stagger:{amount:.17,from:'end'}})
        .call(start)
    }
    draw.set('[data-enter],.command-dock',{autoAlpha:0},0)
      .set([caret,...letters],{opacity:0},0)
      .fromTo('.dot-field',{opacity:0},{opacity:.65,duration:.9,immediateRender:false},0)
      .to('.dot-field',{opacity:.19,duration:.84},6.91)
    for(const key of Object.keys(phases) as Phase[]){
      draw.addLabel(key,phases[key]).call(()=>{
        root.dataset.phase=key
        mast.textContent=key==='COMPLETE'?'All systems ready.':key.charAt(0)+key.slice(1).toLowerCase()
      },[],phases[key])
    }
    const appear=(selector:string,at:number,duration=.4,dy=10)=>{
      const nodes=root.querySelectorAll(selector)
      if(nodes.length)draw.fromTo(nodes,{y:dy,autoAlpha:0},{y:0,autoAlpha:1,duration,ease:'power2.out',immediateRender:false},at)
    }
    appear('.destinations',2.12)
    appear('.utilities',5.36)
    appear('.live',1.66)
    appear('.job',3.08)
    appear('.summary',3.38)
    appear('.work-heading',3.06)
    appear('.solar-stage',2.87,.25,0)
    appear('.command-dock',7.51,.55,17)
    draw.set('h1',{autoAlpha:1},2.04).set('.full-stop',{opacity:0},2.04)
      .set(caret,{autoAlpha:1},2.04)
    letters.forEach((letter,i)=>{
      draw.set(letter,{opacity:1},2.1+i*.084)
        .call(()=>{caret.style.left=(letter.offsetLeft+letter.offsetWidth)+'px'},[],2.1+i*.084)
    })
    draw.set(caret,{autoAlpha:0},3.16).set('.full-stop',{opacity:1},3.12)
    const buttons=root.querySelectorAll('.hero-actions>*')
    const projectCards=root.querySelectorAll<HTMLElement>('.work-card')
    schedule([
      {name:'sun',at:3,duration:2.61,schedule:(tl,start,duration)=>{
        tl.to(solarClock,{progress:1,duration,ease:'none'},start)
      }},
      {name:'cards',at:3.49,duration:1.9,schedule:(tl,start)=>{
        projectCards.forEach((node,i)=>{
          const at=start+i*.48
          tl.fromTo(node,{autoAlpha:0,y:38,x:11,scale:.94},{autoAlpha:1,y:0,x:0,scale:1,duration:.46,ease:'back.out(1.5)',immediateRender:false},at)
          .fromTo(node.querySelectorAll('.art,.card-link,.card-title,.card-caption,.stack span'),{opacity:0,scale:.83},{opacity:1,scale:1,duration:.27,stagger:.074,immediateRender:false},at+.14)
        })
      }},
      {name:'buttons',at:4.33,duration:.86,schedule:(tl,at)=>{
        tl.fromTo(buttons,{autoAlpha:0,scale:.86,y:16},{autoAlpha:1,scale:1,y:(i)=>i*7,stagger:.38,duration:.32,immediateRender:false,ease:'back.out(2)'},at)
          .fromTo('.hero-actions svg',{scale:0},{scale:1,duration:.26,stagger:.38,ease:'back.out(2)',immediateRender:false},at+.16)
      }},
      {name:'snap',at:6.54,after:['buttons','cards','sun'],duration:.24,schedule:(tl,start,duration)=>{
        tl.to(buttons[1],{y:0,duration,ease:'back.out(2)'},start)
      }},
    ],draw)
    animateCursors(draw,openingTracks(mobile,cards))
    drawBlueprint(draw,cards)
    draw.timeScale(mobile?1.75:1)
  },root)
  if(replay)old.play()
  else start()
  return {
    pause(value:boolean){(root.dataset.building ? draw : old).paused(value)},
    cancel(){
      context.revert()
      old.kill()
      draw.revert()
      caret.remove()
      hideCursors()
      delete root.dataset.building
      delete root.dataset.phase
      solarClock.progress=1
      solarClock.paused=false
    }
  }
}
