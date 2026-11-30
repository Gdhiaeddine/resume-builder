'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/container'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'Software Engineer at Google',
    rating: 5,
    text: 'ResumePro helped me land my dream job at Google. The ATS optimization feature gave me confidence that my resume would be seen by recruiters.',
  },
  {
    id: '2',
    name: 'Michael Rodriguez',
    role: 'Marketing Director at Netflix',
    rating: 5,
    text: 'The AI writing assistant is incredible. It helped me articulate my achievements in ways I never thought of. Got 3 interview calls within a week.',
  },
  {
    id: '3',
    name: 'Emily Watson',
    role: 'Data Scientist at Meta',
    rating: 5,
    text: 'As a data scientist, I appreciate the clean, technical templates. The skill matrix feature is perfect for showcasing my tech stack.',
  },
  {
    id: '4',
    name: 'James Park',
    role: 'VP of Sales at Salesforce',
    rating: 5,
    text: 'Upgraded my resume with the Executive template. The professional design made all the difference. Highly recommend for senior roles.',
  },
  {
    id: '5',
    name: 'Priya Sharma',
    role: 'UX Designer at Airbnb',
    rating: 5,
    text: 'The design quality is outstanding. As a designer, I appreciate the attention to detail. The Creative template is a work of art.',
  },
  {
    id: '6',
    name: 'David Kim',
    role: 'Cloud Architect at AWS',
    rating: 5,
    text: 'The cloud saving feature is a lifesaver. I can access my resume from anywhere and make quick updates before interviews.',
  },
]

export function Testimonials() {
  return (
    <section className="py-20 lg:py-28 bg-secondary/50">
      <Container>
        <div className="mx-auto max-w-2xl text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Success Stories
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-muted-foreground"
          >
            See how ResumePro helped professionals land their dream jobs
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative rounded-3xl border border-border bg-card p-6 hover:shadow-lg transition-shadow"
            >
              <Quote className="absolute top-6 right-6 size-8 text-primary/10" />

              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="size-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center text-primary font-semibold text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
