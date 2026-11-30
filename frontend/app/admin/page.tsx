'use client'

import { useEffect, useState } from 'react'
import { Container } from '@/components/container'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { FileText, Users, Eye, Heart, Plus, Pencil, Trash2 } from 'lucide-react'
import Link from 'next/link'
import { formatDate } from '@/components/templates/utils'

interface Stats {
  totalExamples: number
  totalCoverLetters: number
  totalUsers: number
  totalViews: number
  totalLikes: number
}

interface RecentExample {
  id: string
  title: string
  industry: string
  views: number
  likes: number
  createdAt: string
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [recentExamples, setRecentExamples] = useState<RecentExample[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch('/api/admin')
        const data = await res.json()
        setStats(data.stats)
        setRecentExamples(data.recentExamples)
      } catch (error) {
        console.error('Failed to fetch stats:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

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
          <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="mt-2 text-muted-foreground">
            Manage your cover letter examples
          </p>
        </div>
        <Link href="/admin/examples/new">
          <Button className="gap-2">
            <Plus className="size-4" />
            Add Example
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Examples
            </CardTitle>
            <FileText className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalExamples || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Cover Letters
            </CardTitle>
            <FileText className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalCoverLetters || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Users
            </CardTitle>
            <Users className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalUsers || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Views
            </CardTitle>
            <Eye className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalViews?.toLocaleString() || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Likes
            </CardTitle>
            <Heart className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalLikes?.toLocaleString() || 0}</div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Examples */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Examples</CardTitle>
          <Link href="/admin/examples">
            <Button variant="outline" size="sm">
              View All
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentExamples.map((example) => (
              <div
                key={example.id}
                className="flex items-center justify-between rounded-lg border border-border p-4"
              >
                <div className="flex-1">
                  <h3 className="font-medium text-foreground">{example.title}</h3>
                  <div className="mt-1 flex items-center gap-4 text-sm text-muted-foreground">
                    <Badge variant="secondary">{example.industry}</Badge>
                    <span>{example.views.toLocaleString()} views</span>
                    <span>{example.likes.toLocaleString()} likes</span>
                    <span>{formatDate(example.createdAt)}</span>
                  </div>
                </div>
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
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </div>
            ))}

            {recentExamples.length === 0 && (
              <p className="text-center text-muted-foreground py-8">
                No examples yet. Create your first example!
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </Container>
  )
}
