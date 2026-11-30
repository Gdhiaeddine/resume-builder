'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/container'
import { Palette, PenTool, Eye, Download } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Choose Template',
    description:
      'Browse our collection of ATS-friendly resume templates. Pick one that matches your industry and career level.',
    icon: Palette,
    color: 'bg-blue-50 text-blue-600',
  },
  {
    number: '02',
    title: 'Fill Information',
    description:
      'Add your work experience, education, skills, and achievements. Our smart forms guide you through each section.',
    icon: PenTool,
    color: 'bg-purple-50 text-purple-600',
  },
  {
    number: '03',
    title: 'Customize Resume',
    description:
      'Personalize your resume with colors, fonts, and layout adjustments. Use AI to enhance your content.',
    icon: Eye,
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    number: '04',
    title: 'Download PDF',
    description:
      'Export your resume as a high-quality PDF with one click. Ready to send to employers.',
    icon: Download,
    color: 'bg-orange-50 text-orange-600',
  },
]

export function HowItWorks() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <div className="mx-auto max-w-2xl text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            How It Works
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-muted-foreground"
          >
            Create your professional resume in four simple steps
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
