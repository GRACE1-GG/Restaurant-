import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api/client'
import { useToast } from '../components/ToastProvider'

export default function RegisterPage() {
  const { register, handleSubmit, setError, setFocus, formState: { errors, isSubmitting } } = useForm()
  const navigate = useNavigate()
  const toast = useToast()
  const [serverError, setServerError] = useState('')

  async function onSubmit(values) {
    try {
      await api.post('/auth/register', values)
      toast.success('Account created — please login')
      navigate('/login')
    } catch (err) {
      console.error(err)
      const data = err?.response?.data
      // handle express-validator style errors: { errors: [ { msg, param } ] }
      if (data?.errors && Array.isArray(data.errors)) {
        data.errors.forEach((e) => {
          if (e.param) setError(e.param, { type: 'server', message: e.msg })
        })
        setServerError('Please fix the highlighted fields')
        // autofocus first invalid field
        const first = data.errors.find((e) => e.param)
        if (first?.param) {
          setFocus(first.param)
          focusAndAnimate(first.param)
        }
      } else if (data?.message) {
        setServerError(data.message)
        // If backend returned a simple "field already in use" message, try to attach it to the specific field
        if (typeof data.message === 'string' && data.message.toLowerCase().includes('already in use')) {
          // Try to read details from Sequelize (details: err.errors)
          const details = data.details && Array.isArray(data.details) ? data.details : null
          let fieldName = null
          if (details && details[0] && details[0].path) fieldName = details[0].path
          // fallback: parse the field name from the message like "email already in use"
          if (!fieldName) {
            const m = data.message.match(/(username|email)/i)
            if (m) fieldName = m[0].toLowerCase()
          }
          if (fieldName) {
            setError(fieldName, { type: 'server', message: data.message })
            setFocus(fieldName)
            focusAndAnimate(fieldName)
          }
        }
      } else {
        setServerError('Registration failed')
      }
      toast.error(data?.message || 'Registration failed')
    }
  }

  function focusAndAnimate(fieldName) {
    try {
      const el = document.querySelector(`[name="${fieldName}"]`)
      if (!el) return
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      el.classList.add('shake', 'invalid-field')
      el.focus()
      setTimeout(() => el.classList.remove('shake'), 700)
    } catch (e) {}
  }

  return (
    <div className="max-w-md mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">Register</h1>
  {serverError && <div className="text-red-600 mb-2">{serverError}</div>}
  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Username</label>
          <input className="w-full border p-2" {...register('username', { required: 'Username required' })} />
          {errors.username && <p className="text-red-500 text-sm">{errors.username.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input className="w-full border p-2" {...register('email', { required: 'Email required' })} />
          {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium">Password</label>
          <input type="password" className="w-full border p-2" {...register('password', { required: 'Password required', minLength: { value: 6, message: 'Min 6 chars' } })} />
          {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium">Role</label>
          <select {...register('role')} className="w-full border p-2">
            <option value="waiter">Waiter</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <div>
          <button type="submit" disabled={isSubmitting} className="px-4 py-2 bg-green-600 text-white rounded">
            {isSubmitting ? 'Creating...' : 'Create account'}
          </button>
        </div>
      </form>
      <div className="mt-4 text-sm text-center">
        <Link to="/login" className="text-blue-600">Already have an account? Login</Link>
      </div>
    </div>
  )
}
