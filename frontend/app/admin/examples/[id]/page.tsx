'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { Container } from '@/components/container'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/button'
import { ArrowLeft, Save } from 'lucide-react'
import Link from 'next/link'

const industries = [
  'Software Engineering',
  'Information Technology',
  'Marketing',
  'Sales',
  'Finance',
  'Healthcare',
  'Nursing',
  'Education',
  'Graphic Design',
  'Customer Service',
  'Legal',
  'Human Resources',
  'Engineering',
  'Business',
  'Accounting',
  'Project Management',
  'Student',
  'Graduate',
  'Hospitality',
  'Construction',
]

const experienceLevels = ['Entry Level', 'Mid Level', 'Senior', 'Internship']

export default function EditExamplePage() {
  const router = useRouter()
  const params = useParams()
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({
    title: '',
    slug: '',
    description: '',
    coverLetter: '',
    industry: '',
    experienceLevel: '',
    keywords: '',
    tips: ['', '', '', ''],
    icon: '',
    atsScore: 95,
    featured: false,
    readingTime: 5,
  })

  useEffect(() => {
    async function fetchExample() {
      try {
        const res = await fetch(`/api/examples/${params.id}`)
        if (!res.ok) throw new Error('Not found')
        const data = await res.json()
        setForm({
          title: data.title,
          slug: data.slug,
          description: data.description,
          coverLetter: data.coverLetter,
          industry: data.industry,
          experienceLevel: data.experienceLevel,
          keywords: data.keywords.join(', '),
          tips: [...data.tips, '', '', '', ''].slice(0, 4),
          icon: data.icon,
          atsScore: data.atsScore,
          featured: data.featured,
          readingTime: data.readingTime,
        })
      } catch (error) {
        console.error('Failed to fetch example:', error)
        router.push('/admin/examples')
      } finally {
        setLoading(false)
      }
    }

    fetchExample()
  }, [params.id, router])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleTipChange = (index: number, value: string) => {
    const newTips = [...form.tips]
    newTips[index] = value
    setForm((prev) => ({ ...prev, tips: newTips }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    try {
      const res = await fetch(`/api/examples/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          keywords: form.keywords.split(',').map((k) => k.trim()).filter(Boolean),
          tips: form.tips.filter(Boolean),
        }),
      })

      if (res.ok) {
        router.push('/admin/examples')
      }
    } catch (error) {
      console.error('Failed to update example:', error)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <Container className="py-12">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-muted-foreground">Loading...</div>
        </div>
      </Container>
    )
  }

  return (
    <Container className="py-12">
      <div className="mb-8">
        <Link
          href="/admin/examples"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="size-4" />
          Back to Examples
        </Link>
        <h1 className="mt-4 text-3xl font-bold text-foreground">Edit Cover Letter Example</h1>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Content</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Slug *
                  </label>
                  <input
                    type="text"
                    name="slug"
                    value={form.slug}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Description *
                  </label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    required
                    rows={3}
                    className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Cover Letter Content *
                  </label>
                  <textarea
                    name="coverLetter"
                    value={form.coverLetter}
                    onChange={handleChange}
                    required
                    rows={15}
                    className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none font-mono text-sm"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tips (up to 4)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {form.tips.map((tip, index) => (
                  <div key={index}>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Tip {index + 1}
                    </label>
                    <input
                      type="text"
                      value={tip}
                      onChange={(e) => handleTipChange(index, e.target.value)}
                      className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Industry *
                  </label>
                  <select
                    name="industry"
                    value={form.industry}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  >
                    {industries.map((ind) => (
                      <option key={ind} value={ind}>
                        {ind}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Experience Level *
                  </label>
                  <select
                    name="experienceLevel"
                    value={form.experienceLevel}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  >
                    {experienceLevels.map((level) => (
                      <option key={level} value={level}>
                        {level}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Icon (emoji)
                  </label>
                  <input
                    type="text"
                    name="icon"
                    value={form.icon}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    ATS Score (%)
                  </label>
                  <input
                    type="number"
                    name="atsScore"
                    value={form.atsScore}
                    onChange={handleChange}
                    min={0}
                    max={100}
                    className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Reading Time (minutes)
                  </label>
                  <input
                    type="number"
                    name="readingTime"
                    value={form.readingTime}
                    onChange={handleChange}
                    min={1}
                    className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Keywords (comma separated)
                  </label>
                  <input
                    type="text"
                    name="keywords"
                    value={form.keywords}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={form.featured}
                    onChange={handleChange}
                    className="size-4 rounded border-border text-primary focus:ring-primary/20"
                  />
                  <label className="text-sm font-medium text-foreground">
                    Featured Example
                  </label>
                </div>
              </CardContent>
            </Card>

            <Button type="submit" className="w-full gap-2" disabled={saving}>
              <Save className="size-4" />
              {saving ? 'Saving...' : 'Update Example'}
            </Button>
          </div>
        </div>
      </form>
    </Container>
  )
}
