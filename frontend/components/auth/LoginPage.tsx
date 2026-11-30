'use client'

import { motion } from 'framer-motion'
import { FileText } from 'lucide-react'
import Link from 'next/link'
import { FloatingIllustration } from './FloatingIllustration'
import { LoginForm } from './LoginForm'

export function LoginPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      {/* Left side - illustration */}
      <div className="hidden lg:flex lg:w-[45%] relative overflow-hidden bg-gradient-to-br from-blue-50 via-[#F0F4FF] to-[#F8FAFC]">
        {/* Background decorations */}
        <div className="absolute inset-0">
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(to right, #2563EB 1px, transparent 1px), linear-gradient(to bottom, #2563EB 1px, transparent 1px)`,
              backgroundSize: '40px 40px',
            }}
          />
          {/* Blurred circles */}
          <div className="absolute top-20 left-20 w-[300px] h-[300px] bg-primary/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-32 right-16 w-[250px] h-[250px] bg-blue-300/15 rounded-full blur-[80px]" />
          <div className="absolute top-1/2 left-1/3 w-[200px] h-[200px] bg-indigo-200/20 rounded-full blur-[60px]" />
        </div>

        <FloatingIllustration />
      </div>

      {/* Right side - auth form */}
      <div className="w-full lg:w-[55%] flex items-center justify-center p-6 sm:p-8 lg:p-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-[460px]"
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 mb-8">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary shadow-lg">
              <FileText className="size-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">
              ResumePro
            </span>
          </Link>

          {/* Auth card */}
          <div className="rounded-3xl border border-border bg-card p-8 sm:p-12 shadow-xl">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-foreground">Welcome Back</h1>
              <p className="mt-2 text-muted-foreground">
                Sign in to continue building your professional resume.
              </p>
            </div>

            {/* Form */}
            <LoginForm />
          </div>

          {/* Footer */}
          <p className="mt-6 text-center text-xs text-muted-foreground">
            By signing in, you agree to our{' '}
            <button className="hover:underline">Terms of Service</button>
            {' '}and{' '}
            <button className="hover:underline">Privacy Policy</button>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
