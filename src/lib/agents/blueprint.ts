import { point } from './cursors'

export function drawBlueprint(tl:gsap.core.Timeline, cards:boolean) {
  const $= (selector:string)=>document.querySelector<HTMLElement>(selector)!
  const seed=$('.seed-particle')
  const move={p:0}
  tl.from(seed,{opacity:0,scale:0,duration:.55},.08)
    .to(seed,{scale:1.7,repeat:2,yoyo:true,duration:.36},.64)
    .to(seed,{opacity:0,duration:.23},3.05)
    .to(move,{p:1,duration:1.32,ease:'power2.inOut'},1.48)
  const gx=$('.guide-x'),gy=$('.guide-y')
  tl.fromTo([gx,gy],{opacity:0},{opacity:.7,duration:.18},1)
    .to([gx,gy],{opacity:0,duration:.22},2.56)
    .to([gx,gy],{opacity:.55,duration:.22},6.05)
    .to([gx,gy],{opacity:0,duration:.18},6.94)

  const frames:{box:HTMLElement,target:HTMLElement,start:number,end:number,progress:{v:number}}[]=[]
  function outline(name:string,start:number,end:number,duration:number) {
    const box=$('[data-box="'+name+'"]')
    const progress={v:0}
    frames.push({box,target:$('.'+name),start,end,progress})
    tl.set(box,{opacity:0},0).to(box,{opacity:1,duration:.1},start)
      .fromTo(box.querySelector('rect'),{strokeDashoffset:1},{strokeDashoffset:0,duration,ease:'power1.out'},start)
      .to(progress,{v:1,duration,ease:'power2.out'},start)
      .to(box,{opacity:0,duration:.21},end-.21)
  }
  outline('intro',1.06,3.15,.8)
  outline('destinations',1.72,2.84,.54)
  if(cards) outline('projects',1.87,4.64,.79)
  else tl.set($('[data-box="projects"]'),{opacity:0},0)
  outline('hero-actions',4.35,5.37,.44)
  outline('summary',6.02,6.63,.32)
  tl.to('.skeleton',{opacity:0,duration:.3},1.91)
  tl.to('.blanks',{opacity:0,duration:.38},3.47)
  const checks = [...document.querySelectorAll<HTMLElement>('.qa-check')]
  const scan = $('.scan')
  const verify=['h1','.hero-actions',cards?'.work-heading':'.solar-stage']
  tl.fromTo(checks,{opacity:0,scale:0},{opacity:1,scale:1,duration:.2,stagger:.34,ease:'back.out(2)'},6.23)
    .to(checks,{opacity:0,duration:.2},7.33)
    .fromTo(scan,{opacity:0},{opacity:1,duration:.12},6)
    .to(scan,{opacity:0,duration:.12},7)
  const timer={t:0}
  tl.to(timer,{t:7.6,duration:7.6,ease:'none',onUpdate(){
    const {t}=timer
    if(t<3.4){
      const r=$('.solar-stage').getBoundingClientRect()
      seed.style.transformOrigin='center'
      seed.style.left=(innerWidth*.5+(r.left+r.width/2-innerWidth/2)*move.p-4)+'px'
      seed.style.top=(innerHeight*.5+(r.top+r.height/2-innerHeight/2)*move.p-4)+'px'
    }
    for(const {target,box,start,end,progress} of frames){
      if(t<start||t>end)continue
      const r=target.getBoundingClientRect()
      box.style.transform=`translate3d(${r.left}px,${r.top}px,0)`
      box.style.width=r.width*(.36+.64*progress.v)+'px'
      box.style.height=r.height*(.35+.65*progress.v)+'px'
    }
    const rect=$('.intro').getBoundingClientRect()
    gx.style.transform='translateY('+(t<5?rect.bottom-60:$('.hero-actions').getBoundingClientRect().top)+'px)'
    gy.style.transform='translateX('+rect.left+'px)'
    if(t<5.95)return
    const [x,y]=point([0,'.intro',0,.12,'idle'])
    const bottom=point([0,verify[2],0,.75,'idle'])[1]
    scan.style.width=(innerWidth-x*2)+'px'
    scan.style.transform=`translate(${x}px,${y+(bottom-y)*(t-6)}px)`
    checks.forEach((el,i)=>{
      const [cx,cy]=point([0,verify[i],i===2?.32:1,.15,'idle'])
      el.style.left=cx+'px';el.style.top=cy+'px'
    })
  }},0)
}
