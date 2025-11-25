import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import api from '../api/client'
import { useAuthStore } from '../store/auth'
import { useToast } from '../components/ToastProvider'

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()
  const navigate = useNavigate()
  const setUser = useAuthStore((s) => s.setUser)
  const toast = useToast()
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
      toast.error(err?.response?.data?.message || 'Login failed')
    }
  }

  return (
    <div className="max-w-md mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input className="w-full border p-2" {...register('email', { required: true })} />
          {errors.email && <span className="text-red-500 text-sm">Email is required</span>}
        </div>
        <div>
          <label className="block text-sm font-medium">Password</label>
          <input type="password" className="w-full border p-2" {...register('password', { required: true })} />
          {errors.password && <span className="text-red-500 text-sm">Password is required</span>}
        </div>
        <div>
          <button type="submit" disabled={isSubmitting} className="px-4 py-2 bg-blue-600 text-white rounded">
            {isSubmitting ? 'Logging in...' : 'Login'}
          </button>
        </div>
      </form>
    </div>
  )
}
