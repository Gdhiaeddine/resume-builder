'use client'

import { useState } from 'react'
import { useResume } from '@/lib/resume-context'
import { Toolbar } from '@/components/Toolbar'
import { ModernTemplate } from '@/components/templates/ModernTemplate'
import { MinimalTemplate } from '@/components/templates/MinimalTemplate'
import { ExecutiveTemplate } from '@/components/templates/ExecutiveTemplate'
import { CreativeTemplate } from '@/components/templates/CreativeTemplate'
import { ClassicTemplate } from '@/components/templates/ClassicTemplate'
import { TechnicalTemplate } from '@/components/templates/TechnicalTemplate'

const A4_WIDTH_MM = 210
const A4_HEIGHT_MM = 297
const MM_TO_PX = 3.7795275591

export function ResumePreview() {
  const { resumeData } = useResume()
  const [zoom, setZoom] = useState(60)

  const scale = zoom / 100

  const renderTemplate = () => {
    switch (resumeData.template) {
      case 'minimal':
        return <MinimalTemplate data={resumeData} />
      case 'executive':
        return <ExecutiveTemplate data={resumeData} />
      case 'creative':
        return <CreativeTemplate data={resumeData} />
      case 'classic':
        return <ClassicTemplate data={resumeData} />
      case 'technical':
        return <TechnicalTemplate data={resumeData} />
      default:
        return <ModernTemplate data={resumeData} />
    }
  }

  return (
    <div className="w-[520px] shrink-0 h-full border-l border-border bg-secondary flex flex-col preview-wrapper-print">
      <div className="no-print">
        <Toolbar zoom={zoom} onZoomChange={setZoom} />
      </div>
      <div className="flex-1 overflow-auto p-8 flex justify-center items-start no-print-scroll scrollbar-thin">
        <div
          className="bg-white origin-top preview-sheet-print shrink-0"
          style={{
            width: `${A4_WIDTH_MM * MM_TO_PX}px`,
            height: `${A4_HEIGHT_MM * MM_TO_PX}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top center',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(0, 0, 0, 0.05)',
          }}
        >
          {renderTemplate()}
        </div>
      </div>
    </div>
  )
}
