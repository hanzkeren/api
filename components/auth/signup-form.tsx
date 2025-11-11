'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Mail } from 'lucide-react'

export function SignupForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    const email = formData.get('email') as string
    const username = formData.get('username') as string
    const password = formData.get('password') as string
    const name = (formData.get('name') as string) || undefined

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, username, password, name }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json?.error || 'Sign up failed')
      // register endpoint creates a session cookie; go to dashboard
      window.location.href = '/dashboard'
    } catch (err: any) {
      setError(err?.message || 'Sign up failed')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md"
    >
      <Card className="bg-gradient-to-br from-zinc-900 to-zinc-800 border-zinc-700">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl text-white text-center">Create Account</CardTitle>
          <CardDescription className="text-zinc-400 text-center">
            Sign up to join tournaments and leaderboards
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleSignup} className="space-y-3">
            <Input name="email" type="email" placeholder="Email" className="bg-zinc-800 border-zinc-700 text-white" required />
            <Input name="username" type="text" placeholder="Username" className="bg-zinc-800 border-zinc-700 text-white" required />
            <Input name="name" type="text" placeholder="Display name (optional)" className="bg-zinc-800 border-zinc-700 text-white" />
            <Input name="password" type="password" placeholder="Password" className="bg-zinc-800 border-zinc-700 text-white" required />
            {error && <p className="text-sm text-red-400">{error}</p>}
            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={isLoading}>
              <Mail className="mr-2 h-4 w-4" />
              {isLoading ? 'Creating account...' : 'Sign Up with Email'}
            </Button>
          </form>
          <p className="text-center text-sm text-zinc-400">
            Already have an account?{' '}
            <a href="/login" className="text-zinc-200 underline underline-offset-4">Log in</a>
          </p>
        </CardContent>
      </Card>
    </motion.div>
  )
}

