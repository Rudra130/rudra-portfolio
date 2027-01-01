import { Portfolio } from '@/components/portfolio/Portfolio'

// Before first paint, restore theme preference and reserve the actual page layout
// for the intro on every load/refresh. Without JS, the SSR content is readable immediately.
const prepare = `try{var t=localStorage.getItem('rudra:theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t;if(!location.hash && !matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.prepare='true';setTimeout(()=>delete document.documentElement.dataset.prepare,12000)}}catch{}`

export default function Page() {
  return <>
    <script dangerouslySetInnerHTML={{ __html: prepare }} />
    <Portfolio />
  </>
}
