'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import axios from 'axios'

export default function Login() {
  const router = useRouter()
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', formData)
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      router.push('/dashboard')
    } catch (err: any) {
      setError(err.response?.data?.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4"
      style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #0f3460 50%, #0a4a5c 100%)' }}>

      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <div className="w-10 h-10 bg-sky-500 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-lg">✓</span>
          </div>
          <span className="text-white font-bold text-2xl">TaskManager</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-white text-center mb-10">
          Sign in to your account
        </h1>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-5 py-4 rounded-2xl text-sm mb-6 text-center">
            {error}
          </div>
        )}

        <div className="flex flex-col gap-5">
          {/* Email */}
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your email address"
            className="w-full bg-slate-800/60 border border-slate-600/50 text-white placeholder-slate-400 rounded-full px-7 py-5 text-base outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30 transition"
          />

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Your password"
              className="w-full bg-slate-800/60 border border-slate-600/50 text-white placeholder-slate-400 rounded-full px-7 py-5 text-base outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30 transition pr-14"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition text-lg"
            >
              {showPassword ? '👁' : '🙈'}
            </button>
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end -mt-2">
            <Link href="#" className="text-slate-300 text-sm font-semibold hover:text-white transition">
              Forgot your password?
            </Link>
          </div>

          {/* Login Button */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-slate-700/80 hover:bg-slate-600/80 border border-slate-500/50 text-white font-semibold py-5 rounded-full text-lg transition disabled:opacity-50 mt-2"
          >
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </div>

        {/* Sign up */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <span className="text-slate-400 text-base">Don't have an account?</span>
          <Link href="/register"
            className="border border-sky-400/50 text-sky-400 hover:bg-sky-500/10 px-6 py-2.5 rounded-full text-sm font-semibold transition">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  )
}