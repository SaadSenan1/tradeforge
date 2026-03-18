import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuthStore } from '/src/store/authStore'

export default function ProtectedRoute({ children }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return children
}
