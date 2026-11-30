import { NextRequest, NextResponse } from 'next/server'
import { generateToken } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    // Determine role based on email/credentials
    const isMockAdmin = email === 'admin@resumepro.com' || email.startsWith('admin');
    const role = isMockAdmin ? 'admin' : 'user';
    const name = isMockAdmin ? 'Mock Admin' : 'Demo User';

    // Generate token
    const token = generateToken({
      id: isMockAdmin ? 'admin-id' : 'user-id',
      email: email,
      name: name,
      role: role,
    })

    // Set cookie
    const response = NextResponse.json({
      user: {
        id: isMockAdmin ? 'admin-id' : 'user-id',
        email: email,
        name: name,
        role: role,
      },
      token,
    })

    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60, // 7 days
    })

    return response
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Failed to login' },
      { status: 500 }
    )
  }
}
