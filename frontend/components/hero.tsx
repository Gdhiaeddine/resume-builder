'use client'

import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { ResumePreview } from '@/components/resume-preview'
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowRight, Sparkles, Star } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, target, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (v) => setValue(Math.floor(v)),
    })
    return () => controls.stop()
  }, [inView, target])

  return (
    <span ref={ref}>
      {value.toLocaleString()}
      {suffix}
    </span>
  )
}

const avatars = [
  'from-blue-400 to-blue-600',
  'from-emerald-400 to-emerald-600',
  'from-amber-400 to-orange-500',
  'from-rose-400 to-rose-600',
]

export function Hero() {
  const reduceMotion = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)

  // Parallax
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 120, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 120, damping: 20 })
  const rotateY = useTransform(springX, [-0.5, 0.5], [8, -8])
  const rotateX = useTransform(springY, [-0.5, 0.5], [-6, 6])
  const translateX = useTransform(springX, [-0.5, 0.5], [-14, 14])
  const translateY = useTransform(springY, [-0.5, 0.5], [-10, 10])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section
      className="relative overflow-hidden pt-20"
      aria-labelledby="hero-heading"
    >
      {/* Background layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-pattern [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,black,transparent)]" />
        <div className="absolute left-1/2 top-[-10%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.14),transparent_70%)] blur-2xl" />
        <div className="absolute right-[-6%] top-[18%] size-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-4%] size-72 rounded-full bg-[radial-gradient(circle,rgba(34,197,94,0.1),transparent_70%)] blur-3xl" />
      </div>

      <Container className="relative flex min-h-[calc(100vh-5rem)] items-center py-16 lg:py-0">
        <div className="grid w-full items-center gap-14 lg:grid-cols-[45fr_55fr] lg:gap-10">
          {/* Left column */}
          <div className="flex flex-col items-start text-left">
            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}>
              <Badge>
                <span className="flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Sparkles className="size-3" />
                </span>
                AI-Powered Resume Builder
              </Badge>
            </motion.div>

            <motion.h1
              id="hero-heading"
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="mt-6 text-balance text-[2.75rem] font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-[4.5rem]"
            >
              Build a Professional Resume in Less Than{' '}
              <span className="text-primary">5 Minutes</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="mt-8 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground"
            >
              Create ATS-friendly resumes with beautiful templates, AI assistance, and
              one-click PDF export.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
            >
              <Link href="/create">
                <Button variant="primary" size="lg" className="group w-full sm:w-auto">
                  Create Resume Free
                  <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                Browse Templates
              </Button>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={4}
              className="mt-9 flex items-center gap-4"
            >
              <div className="flex -space-x-3">
                {avatars.map((gradient, i) => (
                  <span
                    key={i}
                    className={`inline-flex size-10 items-center justify-center rounded-full bg-gradient-to-br ${gradient} ring-3 ring-background`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="size-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">4.9/5</span> from{' '}
                  <span className="font-semibold text-foreground">
                    <Counter target={25000} suffix="+" />
                  </span>{' '}
                  users
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right column — floating preview */}
          <motion.div
            ref={containerRef}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative [perspective:1600px]"
          >
            <motion.div
              style={
                reduceMotion
                  ? undefined
                  : { rotateX, rotateY, x: translateX, y: translateY }
              }
              className="relative animate-[float-slow_7s_ease-in-out_infinite] [transform-style:preserve-3d]"
            >
              <ResumePreview />
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
