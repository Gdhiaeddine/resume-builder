'use client'

import { useState } from 'react'
import { ResumeProvider } from '@/lib/resume-context'
import { TopNavbar } from '@/components/TopNavbar'
import { Sidebar } from '@/components/editor/Sidebar'
import { Editor } from '@/components/editor/Editor'
import { ResumePreview } from '@/components/ResumePreview'
import { TemplateModal } from '@/components/TemplateModal'
import { CustomizationPanel } from '@/components/CustomizationPanel'

export default function CreateResumePage() {
  const [templateModalOpen, setTemplateModalOpen] = useState(false)
  const [customizationOpen, setCustomizationOpen] = useState(false)

  return (
    <ResumeProvider>
      <div className="flex flex-col h-screen bg-secondary">
        <TopNavbar onOpenCustomization={() => setCustomizationOpen(true)} />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <Editor />
          <ResumePreview />
        </div>
      </div>

      <TemplateModal isOpen={templateModalOpen} onClose={() => setTemplateModalOpen(false)} />
      <CustomizationPanel isOpen={customizationOpen} onClose={() => setCustomizationOpen(false)} />
    </ResumeProvider>
  )
}
