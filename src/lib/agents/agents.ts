export const agents = {
  architect: ['Architect', '#22D3EE','layout'],
  writer: ['Content Writer', '#FB923C','copy'],
  designer: ['Visual Designer', '#A855F7','visuals'],
  engineer: ['Project Engineer', '#22C55E','projects'],
  interaction: ['Interaction Engineer', '#EC4899','controls'],
  qa: ['QA Engineer', '#FACC15','validation'],
} as const
export type Agent = keyof typeof agents
type State = 'entering'|'moving'|'selecting'|'drawing'|'dragging'|'typing'|'building'|'reviewing'|'completed'|'exiting'|'idle'
export type Cue = [time:number,target:string,x:number,y:number,state:State,task?:string]
export type Track = [Agent,...Cue[]]
const first = '[data-project="log-investigation"]'
const second = '[data-project="barternow"]'
const third = '[data-project="nl-2-db"]'
export const tracks:Track[]=[
  ['architect',
    [.12,'screen',-.1,.24,'entering'],
    [.82,'screen',.46,.48,'selecting','Planning layout...'],
    [1.13,'.intro',0,.12,'drawing','Creating grid...'],
    [1.85,'.intro',.97,.87,'dragging'],
    [2.24,'.destinations',.65,.99,'selecting','Defining breakpoints...'],
    [2.6,'.destinations',1,.9,'completed','Layout ready.'],
    [2.99,'screen',.78,-.15,'exiting']],
  ['writer',
    [.28,'screen',1.1,.31,'entering'],
    [.94,'screen',.54,.52,'idle'],
    [1.72,'.live',.9,.83,'selecting'],
    [2.08,'h1',0,.9,'typing','Writing introduction...'],
    [3.04,'h1',.96,.88,'typing'],
    [3.29,'.job',.94,.91,'typing'],
    [3.75,'.summary',.72,.93,'completed','Content ready.'],
    [4.1,'screen',-.24,.5,'exiting']],
  ['engineer',
    [2.74,'screen',.26,1.15,'entering'],
    [3.24,'.work-heading',.16,.58,'building','Loading projects...'],
    [3.72,first,.28,.22,'dragging'],
    [4.26,second,.45,.26,'building','Building case studies...'],
    [4.82,third,.61,.29,'selecting'],
    [5.2,third,.75,.75,'completed','Projects connected.'],
    [5.55,'screen',1.12,.86,'exiting']],
  ['designer',
    [3,'screen',1.07,.3,'entering'],
    [3.37,'.solar-stage',.51,.48,'drawing','Rendering universe...'],
    [3.91,'.solar-stage',.38,.38,'building'],
    [4.35,'.solar-stage',.62,.42,'dragging'],
    [4.81,'.solar-stage',.62,.65,'building','Adding lighting...'],
    [5.36,'.solar-stage',.28,.74,'completed','Visuals ready.'],
    [5.85,'screen',1.2,.29,'exiting']],
  ['interaction',
    [4.13,'screen',-.18,.58,'entering'],
    [4.57,'.primary',.59,.7,'selecting','Connecting interactions...'],
    [4.96,'.hero-actions a',.8,.74,'selecting'],
    [5.47,'.utilities',.19,.8,'building','Initializing assistant...'],
    [5.86,'.utilities',.88,.73,'completed','Interactions ready.'],
    [6.18,'screen',1.15,.1,'exiting']],
  ['qa',
    [5.9,'screen',-.12,.28,'entering'],
    [6.25,'h1',.97,.76,'reviewing','Checking layout...'],
    [6.56,'.hero-actions a',.8,.7,'dragging'],
    [6.94,'.work-heading',.22,.86,'reviewing','Reviewing components...'],
    [7.23,'.work-heading',.54,.46,'completed','All systems ready.'],
    [7.64,'screen',.48,1.18,'exiting']],
]

export function openingTracks(mobile:boolean, cardsVisible:boolean):Track[] {
  return tracks.flatMap(([role,...steps]):Track[]=>{
    if (role==='engineer' && !cardsVisible) return []
    const cues = steps.map((cue):Cue=>{
      const [t,selector,x,y,s,task]=cue
      if (selector==='.work-heading' && !cardsVisible) return [t,'.solar-stage',x,.48,s,task]
      if (mobile && selector==='.destinations') return [t,'.wordmark',x,y,s,task]
      return cue
    })
    return [[role,...cues]]
  })
}
