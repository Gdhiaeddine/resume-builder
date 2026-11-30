import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Container } from '@/components/container'
import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { ArrowLeft, ArrowRight, Copy, Download, Share2, Bookmark, Shield, Eye, Clock } from 'lucide-react'
import Link from 'next/link'
import { getExampleBySlug, getRelatedExamples, resumeExamples } from '@/components/examples-page/data'
import { FinalCTA } from '@/components/final-cta'

interface ExamplePageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  return resumeExamples.map((example) => ({
    slug: example.slug,
  }))
}

export async function generateMetadata({ params }: ExamplePageProps): Promise<Metadata> {
  const example = getExampleBySlug(params.slug)
  if (!example) return {}

  return {
    title: `${example.title} | ResumePro`,
    description: example.metaDescription,
    keywords: example.keywords,
    openGraph: {
      title: `${example.title} | ResumePro`,
      description: example.metaDescription,
      type: 'article',
    },
  }
}

export default function ExamplePage({ params }: ExamplePageProps) {
  const example = getExampleBySlug(params.slug)

  if (!example) {
    notFound()
  }

  const related = getRelatedExamples(example.slug, example.industry)

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: example.title,
    description: example.metaDescription,
    author: {
      '@type': 'Organization',
      name: 'ResumePro',
    },
    publisher: {
      '@type': 'Organization',
      name: 'ResumePro',
    },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://resumepro.app' },
      { '@type': 'ListItem', position: 2, name: 'Examples', item: 'https://resumepro.app/examples' },
      { '@type': 'ListItem', position: 3, name: example.title, item: `https://resumepro.app/examples/${example.slug}` },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Breadcrumb */}
      <div className="border-b border-border bg-secondary/50">
        <Container>
          <nav className="flex items-center gap-2 py-4 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
            <span>/</span>
            <Link href="/examples" className="hover:text-foreground transition-colors">Examples</Link>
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
              <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
                <Shield className="size-3" />
                ATS {example.atsScore}%
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {example.title}
            </h1>

            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              {example.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Eye className="size-4" />
                {example.views.toLocaleString()} views
              </div>
              <div className="flex items-center gap-1">
                <Download className="size-4" />
                {example.downloads.toLocaleString()} downloads
              </div>
              <div className="flex items-center gap-1">
                <Clock className="size-4" />
                {example.readingTime} min read
              </div>
            </div>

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
            </div>
          </div>
        </Container>
      </section>

      {/* Resume Content */}
      <section className="pb-12 lg:pb-16">
        <Container>
          <div className="mx-auto max-w-4xl">
            <div className="rounded-3xl border border-border bg-card p-8 sm:p-12 shadow-sm">
              <div className="prose prose-lg max-w-none text-foreground">
                {example.resumeContent.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="mb-6 leading-relaxed whitespace-pre-line">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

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
            <h2 className="text-2xl font-bold text-foreground mb-6">Writing Tips for This Resume</h2>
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

      {/* Related Examples */}
      {related.length > 0 && (
        <section className="py-12 lg:py-16 border-t border-border">
          <Container>
            <div className="mx-auto max-w-4xl">
              <h2 className="text-2xl font-bold text-foreground mb-6">Related Examples</h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/examples/${rel.slug}`}
                    className="group rounded-2xl border border-border bg-card p-5 transition-all hover:shadow-lg hover:-translate-y-1"
                  >
                    <span className="text-3xl mb-3 block">{rel.icon}</span>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{rel.description}</p>
                  </Link>
                ))}
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* Navigation */}
      <section className="py-8 border-t border-border">
        <Container>
          <div className="flex items-center justify-between">
            <Link
              href="/examples"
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
