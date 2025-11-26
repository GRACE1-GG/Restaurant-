import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api/client'
import { useAuthStore } from '../store/auth'
import { useToast } from '../components/ToastProvider'

export default function LoginPage() {
  const { register, handleSubmit, setError, setFocus, formState: { errors, isSubmitting } } = useForm()
  const navigate = useNavigate()
  const setUser = useAuthStore((s) => s.setUser)
  const toast = useToast()
  const [serverError, setServerError] = useState('')
  async function onSubmit(values) {
    try {
      const res = await api.post('/auth/login', values)
      const { token, user } = res.data
      setUser(user, token)
      // redirect by role
      if (user.role === 'waiter') navigate('/waiter')
      else navigate('/admin')
      toast.success('Logged in')
    } catch (err) {
      console.error(err)
      const data = err?.response?.data
      if (data?.errors && Array.isArray(data.errors)) {
        // map validation errors
        data.errors.forEach((e) => {
          if (e.param) setError(e.param, { type: 'server', message: e.msg })
        })
        setServerError('Please fix the highlighted fields')
        const first = data.errors.find((e) => e.param)
        if (first?.param) {
          setFocus(first.param)
          focusAndAnimate(first.param)
        }
      } else if (data?.message) {
        // generic message (e.g., Invalid credentials)
        setServerError(data.message)
      } else {
        setServerError('Login failed')
      }
      toast.error(data?.message || 'Login failed')
    }
  }

  function focusAndAnimate(fieldName) {
    // try to find the input by name and animate + scroll into view
    try {
      const el = document.querySelector(`[name="${fieldName}"]`)
      if (!el) return
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      el.classList.add('shake', 'invalid-field')
      el.focus()
      setTimeout(() => el.classList.remove('shake'), 700)
    } catch (e) {
      // ignore
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-white shadow rounded p-8">
        <h1 className="text-2xl font-bold mb-4">Login</h1>
        {serverError && <div className="text-red-600 mb-2">{serverError}</div>}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input className="w-full border p-2 rounded" {...register('email', { required: 'Email is required' })} />
            {errors.email && <span className="text-red-500 text-sm">{errors.email.message}</span>}
          </div>
          <div>
            <label className="block text-sm font-medium">Password</label>
            <input type="password" className="w-full border p-2 rounded" {...register('password', { required: 'Password is required' })} />
            {errors.password && <span className="text-red-500 text-sm">{errors.password.message}</span>}
          </div>
          <div className="flex items-center justify-between">
            <button type="submit" disabled={isSubmitting} className="px-4 py-2 bg-blue-600 text-white rounded">
              {isSubmitting ? 'Logging in...' : 'Login'}
            </button>
            <Link to="/register" className="text-sm text-blue-600">Create an account</Link>
          </div>
        </form>
      </div>
    </div>
  )
}
