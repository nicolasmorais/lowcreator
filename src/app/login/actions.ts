
'use server'

import { cookies } from 'next/headers'

export async function login(password: string) {
  // In a real application, use environment variables for the password.
  const APP_PASSWORD = process.env.APP_PASSWORD || 'password123';

  if (password === APP_PASSWORD) {
    cookies().set('auth_token', 'secret-token-infoproduto-turbo', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
    })
    return { success: true }
  }

  return { success: false, error: 'Senha incorreta.' }
}
