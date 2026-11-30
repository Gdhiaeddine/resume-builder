'use client'

import { useResume } from '@/lib/resume-context'
import { cn } from '@/lib/utils'

interface ProgressCardProps {
  className?: string
}

export function ProgressCard({ className }: ProgressCardProps) {
  const { resumeData, completionPercentage } = useResume()

  const suggestions: string[] = []
  if (!resumeData.summary) suggestions.push('Add a professional summary')
  if (resumeData.skills.length === 0) suggestions.push('Add your skills')
  if (resumeData.projects.length === 0) suggestions.push('Add projects')
  if (resumeData.workExperience.length === 0) suggestions.push('Add work experience')
  if (resumeData.education.length === 0) suggestions.push('Add education')
  if (!resumeData.personalInfo.photo) suggestions.push('Add a profile photo')

  if (suggestions.length === 0) return null

  return (
    <div className={cn(
      'rounded-2xl border border-slate-200 bg-white p-4 shadow-sm',
      className
    )}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-slate-900">Resume Strength</h3>
        <span className="text-xs font-bold text-blue-600">{completionPercentage}%</span>
      </div>
      <div className="h-2 rounded-full bg-slate-100 overflow-hidden mb-3">
        <div
          className={cn(
            'h-full rounded-full transition-all duration-500',
            completionPercentage >= 80 ? 'bg-emerald-500' :
            completionPercentage >= 50 ? 'bg-blue-500' :
            completionPercentage >= 25 ? 'bg-amber-500' : 'bg-red-500'
          )}
          style={{ width: `${completionPercentage}%` }}
        />
      </div>
      <div className="space-y-2">
        {suggestions.slice(0, 3).map((suggestion, i) => (
          <div key={i} className="flex items-center gap-2 text-xs text-slate-500">
            <div className="h-1.5 w-1.5 rounded-full bg-amber-400 shrink-0" />
            {suggestion}
          </div>
        ))}
      </div>
    </div>
  )
}
