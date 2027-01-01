'use client'

import dynamic from 'next/dynamic'
import '../../index.css'

const Classic = dynamic(() => import('../../App'), { ssr: false })

export default function ClassicView() {
  return <Classic />
}
