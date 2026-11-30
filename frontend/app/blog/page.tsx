'use client'

import { useState, useMemo } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Container } from '@/components/container'
import { BlogHero } from '@/components/blog-page/BlogHero'
import { FeaturedArticle } from '@/components/blog-page/FeaturedArticle'
import { SearchBar } from '@/components/blog-page/SearchBar'
import { CategoryTabs } from '@/components/blog-page/CategoryTabs'
import { TrendingGrid } from '@/components/blog-page/TrendingGrid'
import { ArticleCard } from '@/components/blog-page/ArticleCard'
import { PopularTopics } from '@/components/blog-page/PopularTopics'
import { Newsletter } from '@/components/blog-page/Newsletter'
import { FAQ } from '@/components/blog-page/FAQ'
import { FinalCTA } from '@/components/final-cta'
import { Pagination } from '@/components/blog-page/Pagination'
import { articles, filterArticles } from '@/components/blog-page/data'

const ARTICLES_PER_PAGE = 9

export default function BlogPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [currentPage, setCurrentPage] = useState(1)

  const featuredArticle = articles.find((a) => a.featured)
  const trendingArticles = [...articles]
    .sort((a, b) => b.views - a.views)
    .slice(0, 6)

  const filteredArticles = useMemo(() => {
    return filterArticles(articles, search, category).filter((a) => !a.featured)
  }, [search, category])

  const totalPages = Math.ceil(filteredArticles.length / ARTICLES_PER_PAGE)
  const paginatedArticles = filteredArticles.slice(
    (currentPage - 1) * ARTICLES_PER_PAGE,
    currentPage * ARTICLES_PER_PAGE
  )

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        <BlogHero />

        {featuredArticle && <FeaturedArticle article={featuredArticle} />}

        {/* Ad placeholder */}
        <div className="py-4">
          <Container>
            <div className="rounded-2xl border border-dashed border-border bg-secondary/30 p-8 text-center">
              <p className="text-sm text-muted-foreground">Advertisement</p>
            </div>
          </Container>
        </div>

        <TrendingGrid articles={trendingArticles} />

        {/* Search & Categories */}
        <section className="py-8 lg:py-12">
          <Container>
            <div className="mb-6">
              <SearchBar value={search} onChange={setSearch} />
            </div>
            <CategoryTabs
              selected={category}
              onSelect={(cat) => {
                setCategory(cat)
                setCurrentPage(1)
              }}
            />
          </Container>
        </section>

        {/* All Articles Grid */}
        <section className="pb-12 lg:pb-16">
          <Container>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">{filteredArticles.length}</span>{' '}
                articles found
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {paginatedArticles.map((article, index) => (
                <ArticleCard key={article.id} article={article} index={index} />
              ))}
            </div>

            {filteredArticles.length === 0 && (
              <div className="py-20 text-center">
                <p className="text-lg font-semibold text-foreground">No articles found</p>
                <p className="mt-2 text-muted-foreground">
                  Try adjusting your search or category filter
                </p>
              </div>
            )}

            {totalPages > 1 && (
              <div className="mt-12">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>
            )}
          </Container>
        </section>

        {/* Ad placeholder */}
        <div className="py-4">
          <Container>
            <div className="rounded-2xl border border-dashed border-border bg-secondary/30 p-8 text-center">
              <p className="text-sm text-muted-foreground">Advertisement</p>
            </div>
          </Container>
        </div>

        <PopularTopics />

        {/* Ad placeholder */}
        <div className="py-4">
          <Container>
            <div className="rounded-2xl border border-dashed border-border bg-secondary/30 p-8 text-center">
              <p className="text-sm text-muted-foreground">Advertisement</p>
            </div>
          </Container>
        </div>

        <Newsletter />

        {/* Ad placeholder */}
        <div className="py-4">
          <Container>
            <div className="rounded-2xl border border-dashed border-border bg-secondary/30 p-8 text-center">
              <p className="text-sm text-muted-foreground">Advertisement</p>
            </div>
          </Container>
        </div>

        <FAQ />

        <FinalCTA />
      </main>

      <Footer />
    </div>
  )
}
