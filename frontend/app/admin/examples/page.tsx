'use client'

import { useEffect, useState } from 'react'
import { Container } from '@/components/container'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Plus, Pencil, Trash2, Eye, Heart } from 'lucide-react'
import Link from 'next/link'
import { formatDate } from '@/components/templates/utils'

interface Example {
  id: string
  title: string
  slug: string
  industry: string
  experienceLevel: string
  views: number
  likes: number
  featured: boolean
  createdAt: string
}

export default function ExamplesListPage() {
  const [examples, setExamples] = useState<Example[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchExamples() {
      try {
        const res = await fetch('/api/examples?limit=100')
        const data = await res.json()
        setExamples(data.examples)
      } catch (error) {
        console.error('Failed to fetch examples:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchExamples()
  }, [])

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this example?')) return

    try {
      await fetch(`/api/examples/${id}`, { method: 'DELETE' })
      setExamples(examples.filter((e) => e.id !== id))
    } catch (error) {
      console.error('Failed to delete example:', error)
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
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Cover Letter Examples</h1>
          <p className="mt-2 text-muted-foreground">
            Manage your cover letter examples ({examples.length} total)
          </p>
        </div>
        <Link href="/admin/examples/new">
          <Button className="gap-2">
            <Plus className="size-4" />
            Add Example
          </Button>
        </Link>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                    Title
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                    Industry
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                    Level
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                    Views
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                    Likes
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                    Created
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {examples.map((example) => (
                  <tr key={example.id} className="border-b border-border last:border-0">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground">{example.title}</span>
                        {example.featured && (
                          <Badge className="bg-primary text-white text-xs">Featured</Badge>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <Badge variant="secondary">{example.industry}</Badge>
                    </td>
                    <td className="px-4 py-4 text-sm text-muted-foreground">
                      {example.experienceLevel}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Eye className="size-3.5" />
                        {example.views.toLocaleString()}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Heart className="size-3.5" />
                        {example.likes.toLocaleString()}
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-muted-foreground">
                      {formatDate(example.createdAt)}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <Link href={`/admin/examples/${example.id}`}>
                          <Button variant="outline" size="icon" className="size-8">
                            <Pencil className="size-4" />
                          </Button>
                        </Link>
                        <Button
                          variant="outline"
                          size="icon"
                          className="size-8 text-destructive hover:text-destructive"
                          onClick={() => handleDelete(example.id)}
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {examples.length === 0 && (
              <div className="py-12 text-center">
                <p className="text-muted-foreground">No examples found</p>
                <Link href="/admin/examples/new" className="mt-4 inline-block">
                  <Button>Create your first example</Button>
                </Link>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </Container>
  )
}
