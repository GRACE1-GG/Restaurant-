import React from 'react'
import { useAuthStore } from '../store/auth'

export default function RoleGuard({ roles = [], children }) {
  const user = useAuthStore((s) => s.user)
  if (!roles || roles.length === 0) return children
  if (!user) return null
  if (roles.includes(user.role)) return children
  return null
}
