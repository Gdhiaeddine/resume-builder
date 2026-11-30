'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Container } from '@/components/container'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    question: 'What is a resume example?',
    answer: 'A resume example is a professionally written sample resume that shows you how to structure, format, and write your own resume. It provides a template with industry-specific content, skills, and achievements that you can customize for your own job application.',
  },
  {
    question: 'Can I copy a resume example?',
    answer: 'You can use our examples as inspiration and templates, but we recommend personalizing the content with your own information, skills, and achievements. Simply copying an example word-for-word may result in a generic resume that does not stand out to employers.',
  },
  {
    question: 'Which resume example is best for me?',
    answer: 'The best resume example depends on your industry, experience level, and career goals. Browse our examples by industry or experience level to find one that matches your background. You can also use multiple examples as inspiration to create your own unique resume.',
  },
  {
    question: 'Are these resume examples ATS friendly?',
    answer: 'Yes! All our resume examples are designed to be ATS (Applicant Tracking System) friendly. They use clean formatting, standard sections, and relevant keywords to ensure your resume passes through automated screening systems used by most employers.',
  },
  {
    question: 'How long should a resume be?',
    answer: 'For most professionals, a one-page resume is ideal. If you have 10+ years of experience or specialized expertise, a two-page resume is acceptable. Our examples are designed to be concise while highlighting your most relevant qualifications.',
  },
  {
    question: 'Can students use these examples?',
    answer: 'Absolutely! We have specific resume examples for students, graduates, and entry-level candidates. These examples focus on education, projects, volunteer work, and transferable skills when you have limited work experience.',
  },
  {
    question: 'Should every resume be different?',
    answer: 'Yes, you should tailor your resume for each job application. Customize your resume to match the job description, highlighting the most relevant skills and experience. Our examples provide a strong foundation that you can adapt for different positions.',
  },
  {
    question: 'What format is best for a resume?',
    answer: 'For most job seekers, a reverse-chronological format is best, as it highlights your most recent and relevant experience. However, functional or combination formats may be better for career changers or those with employment gaps. Our examples use the most appropriate format for each situation.',
  },
  {
    question: 'How do I make my resume stand out?',
    answer: 'To make your resume stand out, quantify your achievements with specific metrics, use action verbs, tailor content to the job description, include relevant keywords, and use a clean professional design. Our examples demonstrate all of these best practices.',
  },
  {
    question: 'What skills should I include on my resume?',
    answer: 'Include a mix of hard skills (technical abilities specific to your field) and soft skills (interpersonal and professional qualities). Look at our examples for your industry to see which skills are most valued by employers in your field.',
  },
  {
    question: 'How often should I update my resume?',
    answer: 'Update your resume whenever you gain new skills, complete major projects, change jobs, or achieve significant accomplishments. Even if you are not actively job searching, keeping your resume current ensures you are always ready for new opportunities.',
  },
  {
    question: 'Can I use these examples for LinkedIn profiles?',
    answer: 'Yes! Our resume examples can provide great inspiration for your LinkedIn profile. Use similar language, achievements, and keywords to maintain consistency between your resume and online professional presence.',
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }

  return (
    <section className="py-20 lg:py-28 bg-secondary/50" id="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Container>
        <div className="mx-auto max-w-2xl text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-muted-foreground"
          >
            Common questions about resume examples
          </motion.p>
        </div>

        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.03 }}
              className="rounded-2xl border border-border bg-card overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
                aria-expanded={openIndex === index}
              >
                <span className="font-semibold text-foreground pr-4">{faq.question}</span>
                <ChevronDown
                  className={cn(
                    'size-5 shrink-0 text-muted-foreground transition-transform duration-200',
                    openIndex === index && 'rotate-180'
                  )}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="px-6 pb-5 text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
