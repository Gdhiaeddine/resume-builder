import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Container } from '@/components/container'
import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { ArrowLeft, ArrowRight, Copy, Download, Share2, Bookmark, Printer } from 'lucide-react'
import Link from 'next/link'
import { examples } from '@/components/cover-letter-page/data'
import { formatDate } from '@/components/templates/utils'
import { RelatedExamples } from '@/components/cover-letter-page/RelatedExamples'
import { FinalCTA } from '@/components/final-cta'

interface ExamplePageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  return examples.map((example) => ({
    slug: example.slug,
  }))
}

export async function generateMetadata({ params }: ExamplePageProps): Promise<Metadata> {
  const example = examples.find((e) => e.slug === params.slug)
  if (!example) return {}

  return {
    title: `${example.title} | Cover Letter Example`,
    description: example.metaDescription,
    keywords: example.keywords,
    openGraph: {
      title: example.title,
      description: example.metaDescription,
      type: 'article',
    },
  }
}

export default function ExamplePage({ params }: ExamplePageProps) {
  const example = examples.find((e) => e.slug === params.slug)

  if (!example) {
    notFound()
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: example.title,
    description: example.metaDescription,
    author: {
      '@type': 'Organization',
      name: 'Resume Builder',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Resume Builder',
    },
    datePublished: example.publishedAt,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Breadcrumb */}
      <div className="border-b border-border bg-secondary/50">
        <Container>
          <nav className="flex items-center gap-2 py-4 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/cover-letter-examples"
              className="hover:text-foreground transition-colors"
            >
              Examples
            </Link>
            <span>/</span>
            <span className="text-foreground font-medium">{example.title}</span>
          </nav>
        </Container>
      </div>

      {/* Hero */}
      <section className="py-12 lg:py-16">
        <Container>
          <div className="mx-auto max-w-4xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-4xl">{example.icon}</span>
              <Badge variant="secondary">{example.industry}</Badge>
              <Badge variant="secondary">{example.experienceLevel}</Badge>
              {example.featured && <Badge className="bg-primary text-white">Featured</Badge>}
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {example.title}
            </h1>

            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              {example.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span>Published {formatDate(example.publishedAt)}</span>
              <span>|</span>
              <span>{example.readingTime} min read</span>
              <span>|</span>
              <span>{example.views.toLocaleString()} views</span>
            </div>

            {/* Action buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" className="gap-2">
                <Download className="size-4" />
                Download Template
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Copy className="size-4" />
                Copy Text
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Bookmark className="size-4" />
                Save
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Share2 className="size-4" />
                Share
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Printer className="size-4" />
                Print
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Cover Letter Content */}
      <section className="pb-12 lg:pb-16">
        <Container>
          <div className="mx-auto max-w-4xl">
            <div className="rounded-3xl border border-border bg-card p-8 sm:p-12 shadow-sm">
              <div className="prose prose-lg max-w-none text-foreground">
                {example.coverLetter.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="mb-6 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="mt-8 flex flex-wrap gap-2">
              {example.keywords.map((keyword) => (
                <span
                  key={keyword}
                  className="rounded-full bg-secondary px-3 py-1.5 text-xs font-medium text-muted-foreground"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Tips Section */}
      <section className="py-12 bg-secondary/50">
        <Container>
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold text-foreground mb-6">Writing Tips for This Example</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {example.tips.map((tip, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 rounded-2xl bg-card border border-border p-4"
                >
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold">
                    {index + 1}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <RelatedExamples currentSlug={example.slug} industry={example.industry} />

      {/* Navigation */}
      <section className="py-8 border-t border-border">
        <Container>
          <div className="flex items-center justify-between">
            <Link
              href="/cover-letter-examples"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="size-4" />
              Back to All Examples
            </Link>
            <Link
              href="/create"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
            >
              Create Your Own
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </Container>
      </section>

      <FinalCTA />
    </>
  )
}
