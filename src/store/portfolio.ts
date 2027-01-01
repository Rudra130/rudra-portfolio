import { create } from 'zustand'
import type { ProjectMode } from '@/components/portfolio/Projects'

interface PortfolioState {
  recruiter:boolean
  expanded:boolean
  mode:ProjectMode
  open:boolean
  paused:boolean
}
export const defaults:PortfolioState={recruiter:false,expanded:false,mode:'featured',open:false,paused:false}
export const usePortfolio=create<PortfolioState>(()=>defaults)
export const update=usePortfolio.setState
