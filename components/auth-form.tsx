'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { signIn, signUp } from '@/lib/auth-client'
import { Eye, EyeOff, Coins } from 'lucide-react'

interface AuthFormProps {
  mode: 'sign-in' | 'sign-up'
}

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (mode === 'sign-up') {
        const res = await signUp.email({ name, email, password })
        if (res.error) throw new Error(res.error.message ?? 'Sign-up failed')
      } else {
        const res = await signIn.email({ email, password })
        if (res.error) throw new Error(res.error.message ?? 'Sign-in failed')
      }
      router.push('/')
      router.refresh()
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-6">
          <Link href="/" className="inline-flex flex-col items-center gap-1">
            <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center font-black text-primary-foreground text-3xl">Z</div>
            <div className="font-black text-primary text-lg leading-none">ZILLA CASINO HUB</div>
            <div className="text-muted-foreground text-xs">PLAY SMART. WIN BIG.</div>
          </Link>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6">
          <h1 className="font-black text-foreground text-xl mb-1">
            {mode === 'sign-up' ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p className="text-muted-foreground text-xs mb-4">
            {mode === 'sign-up'
              ? 'Join Zilla Casino Hub and get 10,000 free coins!'
              : 'Sign in to access your casino dashboard'}
          </p>

          {mode === 'sign-up' && (
            <div className="flex items-center gap-2 px-3 py-2 bg-primary/10 border border-primary/30 rounded-lg mb-4">
              <Coins className="w-4 h-4 text-primary shrink-0" />
              <span className="text-xs text-primary font-bold">Welcome bonus: 10,000 Gold Coins!</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === 'sign-up' && (
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full px-3 py-2 text-sm bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3 py-2 text-sm bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 8 characters"
                  className="w-full px-3 py-2 pr-9 text-sm bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="px-3 py-2 bg-destructive/10 border border-destructive/30 rounded-lg text-xs text-destructive">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-primary text-primary-foreground font-black text-sm rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-60 glow-green"
            >
              {loading
                ? 'Please wait...'
                : mode === 'sign-up'
                  ? 'CREATE ACCOUNT'
                  : 'SIGN IN'}
            </button>
          </form>

          <p className="text-center text-xs text-muted-foreground mt-4">
            {mode === 'sign-up' ? (
              <>Already have an account?{' '}
                <Link href="/sign-in" className="text-primary font-bold hover:underline">Sign In</Link>
              </>
            ) : (
              <>{"Don't have an account?"}{' '}
                <Link href="/sign-up" className="text-primary font-bold hover:underline">Sign Up Free</Link>
              </>
            )}
          </p>
        </div>

        <p className="text-center text-[10px] text-muted-foreground mt-4">
          21+ Only. Play Responsibly. No real money involved.
        </p>
      </div>
    </div>
  )
}
