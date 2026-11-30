import type { Metadata } from 'next'
import { LoginPage } from '@/components/auth/LoginPage'

export const metadata: Metadata = {
  title: 'Login | ResumePro',
  description:
    'Sign in to ResumePro to access your professional resumes, ATS templates, AI writing assistant, and career tools.',
  openGraph: {
    title: 'Login | ResumePro',
    description:
      'Sign in to ResumePro to access your professional resumes, ATS templates, AI writing assistant, and career tools.',
    url: 'https://www.resumepro.com/login',
    siteName: 'ResumePro',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Login | ResumePro',
    description:
      'Sign in to ResumePro to access your professional resumes, ATS templates, AI writing assistant, and career tools.',
  },
  alternates: {
    canonical: 'https://www.resumepro.com/login',
  },
}

export default function Login() {
  return <LoginPage />
}
