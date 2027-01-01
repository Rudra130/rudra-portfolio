import { useId, type CSSProperties } from 'react'
import { Atom, Binary, Boxes, Braces, BriefcaseBusiness, Orbit, ScanFace, Workflow } from 'lucide-react'

const colors = ['#54a1ff','#ff975c','#ac86ff','#61debc','#739aff']
const series = (n:number)=>Array.from({length:n},(_,i)=>i)

function Graph() {
  return <g fill="none">
    {series(53).map(i=>{
      const x=24+i*6
      const y=16+Math.abs(Math.sin(i*2.7)*Math.cos(i*.44))*50
      return <path key={i} d={`M${x},${98-y}v${y}`} opacity={0.11+0.03*(i%5)} stroke="currentColor" strokeWidth="3" strokeDasharray="2 2"/>
    })}
    {series(4).map(i=><path key={i} opacity={i===3?1:.2+i*.13} stroke={i===3?'#c6e7ff':'currentColor'} strokeWidth={i===3?1.6:1.1}
      d={`M0 72 L50 72 L66 65 L74 78 L84 68 L99 73 L115 70 L124 49 L134 83 L142 65 L152 69 L162 58 L171 ${17+i*2} L181 ${92-i} L191 46 L201 72 L216 69 L226 76 L234 54 L243 73 L257 70 L266 69 L274 61 L282 76 L292 72 H360`} transform={`translate(0,${(3-i)*3})`}/>)}
    {[ [124,49],[171,23],[234,54],[282,76] ].map(([x,y])=><circle key={x} cx={x} cy={y} fill="#e1f5ff" r={2.6} stroke="currentColor"/>)}
  </g>
}

function Links() {
  return <g transform="translate(180 60) rotate(-30)" fill="none">
    {[-1,1].map(i=><g key={i} transform={`scale(${i} ${i})`}>
      {series(14).map(j=><path key={j} d="M-15 -23 H10 A23 23 0 0 1 10 23 H-19 A23 23 0 0 1 -19 -23"
        transform={`translate(${31+j*.18} ${j*.62-4})`} stroke={j===0?'#ffe3c4':j===13?'#ffb476':'currentColor'}
        strokeWidth={j===0?1.6:1} opacity={1-j*.035}/>)}
    </g>)}
    <path d="M-24 0h48" stroke="#ffe1bb" strokeWidth="2" strokeLinecap="round"/>
    <path d="M-24 3h48" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </g>
}

function Database() {
  return <g fill="none" stroke="currentColor">
    {[-1,1].map(i=><g key={i} transform={`translate(180 62) scale(${i},1)`}>
      {series(5).map(j=><path key={j} opacity=".6" d={`M34 ${-20+j*10}h30l30 ${(j-2)*12}h75`} strokeDasharray={j%2?'3 3':'none'}/>)}
      <circle cx="94" cy="-22" r="2.3" fill="white"/><circle cx="137" cy="44" r="2.2" fill="white"/>
    </g>)}
    {[86,66,46].map(y=><g key={y}>
      <path d={`M143 ${y-10}v10a37 11 0 0 0 74 0v-10`} fill="#402576"/>
      {series(5).map(i=><ellipse key={i} cx="180" cy={y-i*2.8} rx="37" ry="11" stroke={i===4?'#eedfff':'currentColor'} opacity={i===4?1:.5} fill={i===4?'#57349c':'none'}/>)}
      <circle cx="159" cy={y+2} r="1.4" fill="#fff"/>
    </g>)}
  </g>
}

export function ProjectArt({id}:{id:string}) {
  const uid=useId()
  const index=['log-investigation','barternow','nl-2-db','vitpose','rudraos'].indexOf(id)
  const Icon = id==='vitpose'?ScanFace:id==='rudraos'?Orbit:id==='jobsforgeeks'?BriefcaseBusiness:[Atom, Binary, Boxes, Braces, Workflow][id.length%5]
  return <span aria-hidden className="art" style={{'--tint':colors[index]??colors[id.length%5]} as CSSProperties}>
    <svg viewBox="0 0 360 116" width="100%" height="100%">
      <defs><pattern id={uid} width="12" height="12" patternUnits="userSpaceOnUse">
        <circle r=".8" fill="currentColor" opacity=".5" cx="2" cy="2"/>
      </pattern></defs>
      <rect width="360" height="116" fill={`url(#${uid})`}/>
      <g className="illustration">{index===0?<Graph/>:index===1?<Links/>:index===2?<Database/>:<Icon x={148} y={26} size={64} strokeWidth={1}/>}</g>
    </svg>
  </span>
}
