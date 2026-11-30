'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Container } from '@/components/container'
import { Button } from '@/components/button'
import { Mail, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isFocused, setIsFocused] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail('')
    }
  }

  return (
    <section className="py-16 lg:py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-blue-600 to-primary px-8 py-12 text-center sm:px-16"
        >
          {/* Background decorations */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute -top-24 -right-24 size-96 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-24 -left-24 size-96 rounded-full bg-white/10 blur-3xl" />
          </div>

          <div className="mx-auto max-w-xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-sm">
              <Mail className="size-4" />
              Weekly Newsletter
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Get Weekly Career Tips
            </h2>

            <p className="mt-4 text-white/80">
              Receive resume tips, career advice, interview strategies, and job search
              resources delivered to your inbox every week.
            </p>

            {isSubscribed ? (
              <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-white/20 px-6 py-3 text-white font-medium">
                <Check className="size-5" />
                Thanks for subscribing!
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row">
                <div
                  className={cn(
                    'relative flex-1 rounded-xl border bg-white/10 backdrop-blur-sm transition-all',
                    isFocused ? 'border-white/40' : 'border-white/20'
                  )}
                >
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    required
                    className="w-full bg-transparent px-4 py-3 text-white placeholder:text-white/60 focus:outline-none"
                    aria-label="Email address"
                  />
                </div>
                <Button
                  type="submit"
                  variant="secondary"
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90 border-0 shrink-0"
                >
                  Subscribe
                </Button>
              </form>
            )}

            <p className="mt-4 text-sm text-white/60">
              Join 25,000+ professionals. Unsubscribe anytime.
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
