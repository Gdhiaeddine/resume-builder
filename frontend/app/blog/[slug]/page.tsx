'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Container } from '@/components/container'
import { Breadcrumb } from '@/components/article/Breadcrumb'
import { ArticleHero } from '@/components/article/ArticleHero'
import { ReadingProgress } from '@/components/article/ReadingProgress'
import { TableOfContents } from '@/components/article/TableOfContents'
import { ShareSidebar } from '@/components/article/ShareSidebar'
import { ArticleContent } from '@/components/article/ArticleContent'
import { AuthorCard } from '@/components/article/AuthorCard'
import { RelatedArticles } from '@/components/article/RelatedArticles'
import { Comments } from '@/components/article/Comments'
import { ArticleAds } from '@/components/article/ArticleAds'
import { Newsletter } from '@/components/blog-page/Newsletter'
import { FAQ } from '@/components/blog-page/FAQ'
import { FinalCTA } from '@/components/final-cta'
import {
  sampleArticle,
  tableOfContents,
  getRelatedArticles,
} from '@/components/article/data'
import { Search, TrendingUp, Clock, ArrowRight, FileText } from 'lucide-react'
import Link from 'next/link'

export default function ArticlePage() {
  const params = useParams()
  const slug = params?.slug as string
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const article = sampleArticle
  const relatedArticles = getRelatedArticles(slug)

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog' },
    { label: article.category, href: `/blog?category=${article.category}` },
    { label: article.title },
  ]

  return (
    <div className="min-h-screen bg-background">
      <ReadingProgress />
      <Navbar />

      <main className="pt-20">
        {/* Breadcrumb */}
        <Container>
          <Breadcrumb items={breadcrumbItems} />
        </Container>

        {/* Article Hero */}
        <Container>
          <div className="max-w-4xl mx-auto">
            <ArticleHero article={article} />
          </div>
        </Container>

        {/* Article Layout */}
        <Container className="py-12">
          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr_220px] gap-12">
            {/* Left Sidebar */}
            <aside className="hidden lg:block">
              <ShareSidebar
                title={article.title}
                url={`https://www.resumepro.com/blog/${slug}`}
              />
            </aside>

            {/* Main Article */}
            <div className="max-w-[760px]">
              <ArticleContent />

              {/* Author Card */}
              <div className="mt-12">
                <AuthorCard author={article.author} />
              </div>

              {/* Article Ads */}
              <ArticleAds position="bottom" />

              {/* Related Articles */}
              <RelatedArticles articles={relatedArticles} />

              {/* Article Ads */}
              <ArticleAds position="below-related" />

              {/* Comments */}
              <Comments />
            </div>

            {/* Right Sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-24 space-y-8">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full rounded-xl border border-border bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>

                {/* Popular Articles */}
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                    <TrendingUp className="size-4 text-primary" />
                    Popular Articles
                  </h3>
                  <div className="space-y-4">
                    {relatedArticles.slice(0, 3).map((a) => (
                      <Link
                        key={a.id}
                        href={`/blog/${a.slug}`}
                        className="block group"
                      >
                        <h4 className="text-sm font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2">
                          {a.title}
                        </h4>
                        <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                          <Clock className="size-3" />
                          {a.readingTime} min read
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Categories */}
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-4">Categories</h3>
                  <div className="space-y-2">
                    {['Resume Writing', 'ATS', 'Career Advice', 'Interview Tips', 'Cover Letters'].map(
                      (cat) => (
                        <Link
                          key={cat}
                          href={`/blog?category=${cat}`}
                          className="flex items-center justify-between text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {cat}
                          <span className="text-xs bg-secondary px-2 py-0.5 rounded-full">
                            {Math.floor(Math.random() * 20) + 5}
                          </span>
                        </Link>
                      )
                    )}
                  </div>
                </div>

                {/* Newsletter */}
                <div className="rounded-2xl bg-gradient-to-br from-primary to-blue-600 p-5">
                  <h3 className="text-sm font-semibold text-white mb-2">Stay Updated</h3>
                  <p className="text-xs text-white/80 mb-3">
                    Get weekly resume tips and career advice.
                  </p>
                  <input
                    type="email"
                    placeholder="Your email"
                    className="w-full rounded-lg bg-white/20 px-3 py-2 text-xs text-white placeholder:text-white/60 focus:outline-none mb-2"
                  />
                  <button className="w-full rounded-lg bg-white px-3 py-2 text-xs font-semibold text-primary hover:bg-white/90 transition-colors">
                    Subscribe
                  </button>
                </div>

                {/* CTA */}
                <div className="rounded-2xl border border-border bg-card p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <FileText className="size-4 text-primary" />
                    <h3 className="text-sm font-semibold text-foreground">Build Your Resume</h3>
                  </div>
                  <p className="text-xs text-muted-foreground mb-4">
                    Create a professional resume in minutes with our free builder.
                  </p>
                  <Link
                    href="/create"
                    className="flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
                  >
                    Start Building
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>

                {/* Ad placeholder */}
                <div className="rounded-2xl border border-dashed border-border bg-secondary/30 p-6 text-center">
                  <p className="text-xs text-muted-foreground/60">Advertisement</p>
                </div>
              </div>
            </aside>
          </div>
        </Container>

        <Newsletter />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  )
}
