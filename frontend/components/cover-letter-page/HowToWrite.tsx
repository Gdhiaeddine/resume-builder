'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/container'
import { Search, PenTool, Zap, Send } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Research the Company',
    description:
      'Understand the company culture, values, and requirements. This helps you tailor your cover letter to their specific needs.',
    icon: Search,
    color: 'bg-blue-50 text-blue-600',
  },
  {
    number: '02',
    title: 'Write a Strong Introduction',
    description:
      'Start with a compelling opening that grabs attention. Mention the position you are applying for and why you are excited about it.',
    icon: PenTool,
    color: 'bg-purple-50 text-purple-600',
  },
  {
    number: '03',
    title: 'Highlight Relevant Skills',
    description:
      'Showcase your most relevant skills and achievements. Use specific examples and quantify your accomplishments whenever possible.',
    icon: Zap,
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    number: '04',
    title: 'End with a Call to Action',
    description:
      'Close professionally by expressing your enthusiasm and requesting an interview. Make it easy for them to contact you.',
    icon: Send,
    color: 'bg-orange-50 text-orange-600',
  },
]

export function HowToWrite() {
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
            How to Write a Cover Letter
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-muted-foreground"
          >
            Follow these four steps to create a compelling cover letter
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative text-center"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="absolute top-12 left-[60%] hidden h-px w-[80%] bg-border lg:block" />
              )}

              <div className="relative mx-auto mb-6">
                <div
                  className={`mx-auto flex size-24 items-center justify-center rounded-3xl ${step.color}`}
                >
                  <step.icon className="size-10" />
                </div>
                <div className="absolute -top-2 -right-2 flex size-8 items-center justify-center rounded-full bg-foreground text-sm font-bold text-background">
                  {step.number}
                </div>
              </div>

              <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
