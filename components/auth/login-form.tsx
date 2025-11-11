'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Github, Mail } from 'lucide-react'

export function LoginForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleEmailLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    const formData = new FormData(e.currentTarget)
    const email = formData.get('email') as string
    const password = formData.get('password') as string
    try {
      const res = await fetch('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })
      const json = await res.json()
      if (!res.ok) throw new Error(json?.error || 'Login failed')
      window.location.href = '/dashboard'
    } catch (err: any) {
      setError(err?.message || 'Login failed')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSocialLogin = (provider: 'github' | 'google') => {
    // Placeholder for BetterAuth social login redirect
    window.location.href = `/api/auth/${provider}`
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="w-full max-w-md">
      <Card className="bg-gradient-to-br from-zinc-900 to-zinc-800 border-zinc-700">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl text-white text-center">Welcome Back</CardTitle>
          <CardDescription className="text-zinc-400 text-center">Sign in to your gaming account</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleEmailLogin} className="space-y-3">
            <Input name="email" type="email" placeholder="Email" className="bg-zinc-800 border-zinc-700 text-white" required />
            <Input name="password" type="password" placeholder="Password" className="bg-zinc-800 border-zinc-700 text-white" required />
            {error && <p className="text-sm text-red-400">{error}</p>}
            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={isLoading}>
              <Mail className="mr-2 h-4 w-4" />
              {isLoading ? 'Signing in...' : 'Sign In with Email'}
            </Button>
          </form>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-zinc-600" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-zinc-900 px-2 text-zinc-400">Or continue with</span>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3">
            <Button variant="outline" className="bg-zinc-800 border-zinc-700 text-white hover:bg-zinc-700" onClick={() => handleSocialLogin('github')}>
              <Github className="mr-2 h-4 w-4" />
              GitHub
            </Button>
          </div>
        </CardContent>
      </Card>
      <p className="mt-4 text-center text-sm text-zinc-400">
        Don’t have an account?{' '}
        <a href="/signup" className="text-zinc-200 underline underline-offset-4">Sign up</a>
      </p>
    </motion.div>
  )
}
