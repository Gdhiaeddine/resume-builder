'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Container } from '@/components/container'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    question: 'What is an ATS resume?',
    answer:
      'An ATS (Applicant Tracking System) resume is formatted to be easily read by automated systems used by employers. These systems scan resumes for keywords, formatting, and structure. Our templates are designed to pass ATS filters with a 98% success rate.',
  },
  {
    question: 'Is ResumePro free to use?',
    answer:
      'Yes! ResumePro offers a generous free plan that includes access to all basic templates, unlimited resume creation, and PDF download. Premium features like AI writing assistance and advanced templates are available with our Pro plan.',
  },
  {
    question: 'Can I download my resume as a PDF?',
    answer:
      'Absolutely! You can download your resume as a high-quality PDF with one click. Our PDF export preserves all formatting, fonts, and layout perfectly. The files are optimized for both digital submission and printing.',
  },
  {
    question: 'Can I edit my resume after creating it?',
    answer:
      'Yes, you can edit your resume anytime. Your progress is automatically saved to the cloud, so you can make changes from any device. We keep a version history so you can revert to previous versions if needed.',
  },
  {
    question: 'Which resume template is best for my industry?',
    answer:
      'We recommend templates based on your target job and industry. For tech roles, try our Technical template. For corporate positions, the Executive or Corporate templates work well. Creative industries benefit from our Creative template. You can also take our quiz to find the perfect match.',
  },
  {
    question: 'Can I create multiple resumes?',
    answer:
      'Yes! You can create unlimited resumes with different templates and content. This is perfect for applying to different types of jobs or tailoring your resume for specific positions.',
  },
  {
    question: 'Does ResumePro work on mobile devices?',
    answer:
      'Yes, ResumePro is fully responsive and works beautifully on smartphones, tablets, and desktops. You can create and edit your resume from any device with a web browser.',
  },
  {
    question: 'Can recruiters read resumes created with ResumePro?',
    answer:
      'Absolutely! Our resumes are designed to be easily readable by both ATS systems and human recruiters. The clean formatting and professional layouts ensure your resume makes a great impression.',
  },
  {
    question: 'How does the AI resume writer help?',
    answer:
      'Our AI writing assistant helps you craft powerful bullet points, professional summaries, and job descriptions. It analyzes your experience and suggests improvements that highlight your achievements and quantify your impact.',
  },
  {
    question: 'Can I build a resume without work experience?',
    answer:
      'Yes! Our templates work great for entry-level candidates and recent graduates. You can highlight education, projects, internships, volunteer work, and skills. The AI assistant can help you craft compelling content even without extensive experience.',
  },
  {
    question: 'Is my data secure?',
    answer:
      'We take data security seriously. All data is encrypted in transit and at rest. We never share your personal information with third parties. You can delete your account and all data at any time.',
  },
  {
    question: 'How long does it take to create a resume?',
    answer:
      'Most users create their first resume in under 5 minutes. Our smart forms guide you through each section, and the AI assistant helps you write content quickly. You can always come back later to refine your resume.',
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
    <section className="py-20 lg:py-28" id="faq">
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
            Everything you need to know about ResumePro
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
