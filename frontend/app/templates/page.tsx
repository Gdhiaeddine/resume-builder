'use client'

import { useState, useMemo } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Container } from '@/components/container'
import { TemplatesHero } from '@/components/templates-page/TemplatesHero'
import { SearchBar } from '@/components/templates-page/SearchBar'
import { FilterSidebar } from '@/components/templates-page/FilterSidebar'
import { CategoryTabs } from '@/components/templates-page/CategoryTabs'
import { TemplateGrid } from '@/components/templates-page/TemplateGrid'
import { TemplatePreviewModal } from '@/components/templates-page/TemplatePreviewModal'
import { ComparisonSection } from '@/components/templates-page/ComparisonSection'
import { HowToChoose } from '@/components/templates-page/HowToChoose'
import { Testimonials } from '@/components/templates-page/Testimonials'
import { FinalCTA } from '@/components/final-cta'
import { templates, filterTemplates, FilterState, Template } from '@/components/templates-page/data'

export default function TemplatesPage() {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: '',
    industry: '',
    style: '',
    experienceLevel: '',
    atsRating: '',
    hasPhoto: '',
  })
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  const filteredTemplates = useMemo(() => filterTemplates(templates, filters), [filters])

  const handlePreview = (template: Template) => {
    setPreviewTemplate(template)
    setIsPreviewOpen(true)
  }

  const handleNextPreview = () => {
    if (!previewTemplate) return
    const currentIndex = filteredTemplates.findIndex((t) => t.id === previewTemplate.id)
    const nextIndex = (currentIndex + 1) % filteredTemplates.length
    setPreviewTemplate(filteredTemplates[nextIndex])
  }

  const handlePreviousPreview = () => {
    if (!previewTemplate) return
    const currentIndex = filteredTemplates.findIndex((t) => t.id === previewTemplate.id)
    const previousIndex = (currentIndex - 1 + filteredTemplates.length) % filteredTemplates.length
    setPreviewTemplate(filteredTemplates[previousIndex])
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <TemplatesHero />

      {/* Templates section */}
      <section className="py-12 lg:py-16">
        <Container>
          <div className="mb-8">
            <SearchBar
              filters={filters}
              onFilterChange={setFilters}
              onOpenFilters={() => setMobileFiltersOpen(true)}
            />
          </div>

          <div className="mb-8">
            <CategoryTabs
              selected={filters.category || 'All'}
              onSelect={(category) => setFilters({ ...filters, category: category === 'All' ? '' : category })}
            />
          </div>

          <div className="flex gap-8">
            <FilterSidebar
              filters={filters}
              onFilterChange={setFilters}
              isOpen={mobileFiltersOpen}
              onClose={() => setMobileFiltersOpen(false)}
            />

            <main className="flex-1">
              <div className="mb-6 flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">{filteredTemplates.length}</span> templates found
                </p>
              </div>
              <TemplateGrid
                templates={filteredTemplates}
                onPreview={handlePreview}
              />
            </main>
          </div>
        </Container>
      </section>

      <ComparisonSection />
      <HowToChoose />
      <Testimonials />
      <FinalCTA />
      <Footer />

      <TemplatePreviewModal
        template={previewTemplate}
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        onNext={handleNextPreview}
        onPrevious={handlePreviousPreview}
      />
    </div>
  )
}
