'use client'

import { Template } from './data'
import { TemplateCard } from './TemplateCard'

interface TemplateGridProps {
  templates: Template[]
  onPreview: (template: Template) => void
}

export function TemplateGrid({ templates, onPreview }: TemplateGridProps) {
  if (templates.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="size-16 rounded-full bg-secondary flex items-center justify-center mb-4">
          <svg className="size-8 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-foreground">No templates found</h3>
        <p className="mt-2 text-sm text-muted-foreground max-w-sm">
          Try adjusting your filters or search terms to find what you&apos;re looking for.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {templates.map((template, index) => (
        <TemplateCard
          key={template.id}
          template={template}
          index={index}
          onPreview={onPreview}
        />
      ))}
    </div>
  )
}
