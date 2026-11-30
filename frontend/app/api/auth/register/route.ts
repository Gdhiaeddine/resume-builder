import { NextRequest, NextResponse } from 'next/server'
import { generateToken } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, name, password } = body

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    // Mock new user registration info
    const isMockAdmin = email === 'admin@resumepro.com' || email.startsWith('admin');
    const role = isMockAdmin ? 'admin' : 'user';
    const user = {
      id: 'mock-registered-' + Date.now(),
      email,
      name: name || 'Demo Registered User',
      role,
    }

    // Generate token
    const token = generateToken(user)

    // Set cookie
    const response = NextResponse.json({ user, token })
    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60, // 7 days
    })

    return response
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Failed to register user' },
      { status: 500 }
    )
  }
}
