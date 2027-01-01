import { Portfolio } from '@/components/portfolio/Portfolio'

// Before first paint, reserve the actual page layout for the intro. Without JS,
// the same server-rendered content is immediately readable.
const prepare = `try{if(!location.hash && !localStorage.getItem('rudra:built') && !matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.prepare='true';setTimeout(()=>delete document.documentElement.dataset.prepare,12000)}}catch{}`

export default function Page() {
  return <>
    <script dangerouslySetInnerHTML={{ __html: prepare }} />
    <Portfolio />
  </>
}
