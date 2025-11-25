import React, { createContext, useContext, useState, useCallback } from 'react'

const ToastContext = createContext(null)

export function useToast() {
  return useContext(ToastContext)
}

export default function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const notify = useCallback((type, message) => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, type, message }])
    // auto dismiss
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000)
  }, [])

  const api = {
    success: (msg) => notify('success', msg),
    error: (msg) => notify('error', msg),
    info: (msg) => notify('info', msg),
  }

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div style={{ position: 'fixed', right: 16, top: 16, zIndex: 9999 }}>
        {toasts.map((t) => (
          <div key={t.id} style={{ marginBottom: 8, padding: '10px 14px', borderRadius: 6, color: '#fff', background: t.type === 'error' ? '#e53e3e' : t.type === 'success' ? '#16a34a' : '#2563eb' }}>
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
