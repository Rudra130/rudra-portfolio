export type Phase = 'INITIALIZING'|'PLANNING'|'LAYOUT'|'CONTENT'|'VISUALS'|'INTERACTIONS'|'VALIDATION'|'COMPLETE'
export const phases: Record<Phase, number> = {
  INITIALIZING:0, PLANNING:.52, LAYOUT:1, CONTENT:2, VISUALS:3, INTERACTIONS:4.5, VALIDATION:6, COMPLETE:7.45
}

type Job = {
  name: string
  at: number
  after?: string[]
  duration: number
  schedule: (timeline: gsap.core.Timeline, start: number, duration: number) => void
  onComplete?: () => void
}

// Resolve a directed acyclic graph. The start time is a lower bound, so
// independent jobs run in parallel and successors wait for their dependencies.
export function schedule(jobs: Job[], timeline: gsap.core.Timeline) {
  const remaining = new Set(jobs)
  const ends = new Map<string, number>()
  while (remaining.size) {
    const before = remaining.size
    for (const job of remaining) {
      if (job.after?.some(key=>!ends.has(key))) continue
      if (ends.has(job.name)) throw new Error('Duplicate job: '+job.name)
      const at = Math.max(job.at,...(job.after??[]).map(key=>ends.get(key)!))
      const end = at+job.duration
      timeline.addLabel(job.name, at)
      job.schedule(timeline,at,job.duration)
      if (job.onComplete) timeline.call(job.onComplete,[],end)
      ends.set(job.name,end)
      remaining.delete(job)
    }
    if (remaining.size===before) throw new Error('Missing or circular animation dependency')
  }
  return ends
}
