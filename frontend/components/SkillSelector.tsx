'use client'

import { useState } from 'react'
import { X, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'

interface SkillSelectorProps {
  skills: { id: string; name: string; level: SkillLevel }[]
  onAdd: () => void
  onUpdate: (id: string, data: { name?: string; level?: SkillLevel }) => void
  onRemove: (id: string) => void
}

const skillLevels = ['Beginner', 'Intermediate', 'Advanced', 'Expert'] as const

export function SkillSelector({ skills, onAdd, onUpdate, onRemove }: SkillSelectorProps) {
  const [inputValue, setInputValue] = useState('')

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      e.preventDefault()
      onAdd()
      setInputValue('')
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <div
            key={skill.id}
            className={cn(
              'group flex items-center gap-2 rounded-xl border border-slate-200 bg-white',
              'px-3 py-1.5 text-sm transition-all duration-200',
              'hover:border-blue-200 hover:shadow-sm'
            )}
          >
            <input
              type="text"
              value={skill.name}
              onChange={(e) => onUpdate(skill.id, { name: e.target.value })}
              className="w-20 bg-transparent text-sm font-medium text-slate-900 outline-none placeholder:text-slate-400"
              placeholder="Skill"
            />
            <select
              value={skill.level}
              onChange={(e) => onUpdate(skill.id, { level: e.target.value as SkillLevel })}
              className="appearance-none bg-transparent text-xs text-slate-500 outline-none cursor-pointer"
            >
              {skillLevels.map((level) => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
            <button
              onClick={() => onRemove(skill.id)}
              className="ml-1 text-slate-300 hover:text-red-500 transition-colors"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}
      </div>
      <button
        onClick={onAdd}
        className={cn(
          'flex items-center gap-2 rounded-xl border-2 border-dashed border-slate-200',
          'px-4 py-2.5 text-sm font-medium text-slate-500',
          'transition-all duration-200',
          'hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50/50'
        )}
      >
        <Plus className="h-4 w-4" />
        Add Skill
      </button>
    </div>
  )
}
