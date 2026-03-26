import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { Lock, Mail, Loader2, ShieldCheck, ChevronLeft } from 'lucide-react'
import toast from 'react-hot-toast'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn } = useAuth()
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const { data, error } = await signIn(email, password)
      
      if (error) throw error

      if (data?.user) {
        toast.success('Welcome back, Admin!')
        navigate('/admin/dashboard')
      }
    } catch (error) {
      toast.error(error.message || 'Invalid login credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2 text-primary-600 hover:underline text-sm font-medium mb-8">
            <ChevronLeft className="h-4 w-4" />
            Back to Public Website
          </Link>
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-primary-600 text-white shadow-lg shadow-primary-200">
            <ShieldCheck className="h-8 w-8" />
          </div>
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900 tracking-tight">Admin Portal</h2>
          <p className="mt-2 text-sm text-gray-600">
            Sign in to manage events and registrations
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
          <form className="space-y-6" onSubmit={handleLogin}>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    required
                    className="input-field pl-10"
                    placeholder="admin@eventhub.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between font-bold text-sm">
                  <label className="text-gray-700">Password</label>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="password"
                    required
                    className="input-field pl-10"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full h-11 text-base relative overflow-hidden group"
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <>
                   Sign In
                   <div className="absolute inset-0 -translate-x-full bg-white/20 transition-transform group-hover:translate-x-full duration-500 skew-x-12"></div>
                </>
              )}
            </button>
          </form>

          <div className="mt-8 border-t border-gray-100 pt-6">
             <div className="rounded-lg bg-amber-50 p-4 border border-amber-100">
                <p className="text-xs text-amber-700 font-medium">
                  <strong>Note:</strong> Admin access requires an account with the 'admin' role assigned in the database.
                </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
