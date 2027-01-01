import { gsap } from 'gsap'
import type { Cue, Track } from './agents'

const clamp = gsap.utils.clamp
function bounds(selector:string) {
  const box = selector==='screen'?null:document.querySelector(selector)?.getBoundingClientRect()
  return box?.width? box : {left:0,top:0,width:innerWidth,height:innerHeight}
}

export function point([,selector,x,y]:Cue) {
  const r=bounds(selector)
  const px = r.left+x*r.width, py=r.top+y*r.height
  if (selector==='screen') return [px,py]
  return [clamp(18,innerWidth-23,px),clamp(38,innerHeight-38,py)]
}

// Re-measure both ends during each active segment, including while scrolling.
// A short dwell at each waypoint makes selections legible before the next drag.
export function animateCursors(tl:gsap.core.Timeline, tracks:Track[]) {
  const movements = tracks.map(([id,...cues],index)=>{
    const el=document.querySelector<HTMLElement>('[data-agent="'+id+'"]')!
    const message=el.querySelector<HTMLElement>('.message')!
    const ripple=el.querySelector<HTMLElement>('.ripple')!
    const ease=gsap.parseEase(index%2?'power2.inOut':'power1.inOut')
    return (time:number,canSpeak:boolean)=>{
      const end=cues[cues.length-1][0]
      if(time<cues[0][0]||time>=end) {
        el.style.opacity='0'
        return false
      }
      const i=cues.findIndex(cue=>cue[0]>time)
      const a=cues[i-1],b=cues[i]
      const delta=time-a[0]
      const dwell=a[4]==='entering'||a[4]==='typing'?0:Math.min(.115,(b[0]-a[0])*.3)
      const t=ease(clamp(0,1,(delta-dwell)/(b[0]-a[0]-dwell)))
      const [x0,y0]=point(a),[x1,y1]=point(b)
      const curvature= a[4]==='typing'?0:((i+index)%2?1:-1)*.17
      // Quadratic Bezier, with a control point perpendicular to the chord.
      const bend=2*t*(1-t)*curvature
      const snap=t>.76?.014*Math.sin((t-.76)/.24*Math.PI):0
      const x=x0+(x1-x0)*(t+snap)+(y1-y0)*bend+Math.sin(time*12)*1.2
      const y=y0+(y1-y0)*(t+snap)-(x1-x0)*bend+Math.cos(time*10)
      el.style.opacity=String(clamp(0,1,Math.min(time-cues[0][0],end-time)*8))
      el.style.transform=`translate3d(${x}px,${y}px,0)`
      el.classList.toggle('flip-x',x>Math.min(innerWidth-195,innerWidth*.6) && x>innerWidth*.45)
      el.classList.toggle('flip-y',y>innerHeight-103)
      if (el.dataset.state!==a[4]) el.dataset.state=a[4]
      const click=['selecting','building','completed','reviewing','dragging'].includes(a[4])
      ripple.style.transform='scale('+(.08+delta*3.5)+')'
      ripple.style.opacity=click?String(Math.max(0,1-delta*3.4)):'0'
      const text=canSpeak && delta<.77 && (b[4]!=='exiting'||t<.4) ? a[5]??'' : ''
      if(message.textContent!==text) message.textContent=text
      return !!text
    }
  })
  const clock={time:0}
  const duration=Math.max(...tracks.map(track=>(track.at(-1) as Cue)[0]))
  tl.to(clock,{time:duration,duration,ease:'none',onUpdate(){
    let speaking=false
    for(const move of movements) if(move(clock.time,!speaking)) speaking=true
  }},0)
}

export function hideCursors(){
  document.querySelectorAll<HTMLElement>('.agent').forEach(el=>{el.style.opacity='0'})
}
