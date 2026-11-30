'use client'

import { ReactNode } from 'react'

interface AuthLayoutProps {
  children: ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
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

        {children}
      </div>

      {/* Right side - auth form */}
      <div className="w-full lg:w-[55%] flex items-center justify-center p-6 sm:p-8 lg:p-12">
        {children}
      </div>
    </div>
  )
}
