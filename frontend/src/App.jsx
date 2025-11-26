import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import WaiterDashboard from './pages/WaiterDashboard'
import AdminDashboard from './pages/AdminDashboard'
import MenuManagement from './pages/MenuManagement'
import InventoryManagement from './pages/InventoryManagement'
import OrdersHistory from './pages/OrdersHistory'
import ReceiptPage from './pages/ReceiptPage'
import RegisterPage from './pages/RegisterPage'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
  return (
    <Routes>
  <Route path="/login" element={<LoginPage />} />
  <Route path="/register" element={<RegisterPage />} />
  <Route path="/waiter" element={<ProtectedRoute><WaiterDashboard /></ProtectedRoute>} />
  <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
  <Route path="/menu" element={<ProtectedRoute><MenuManagement /></ProtectedRoute>} />
  <Route path="/inventory" element={<ProtectedRoute><InventoryManagement /></ProtectedRoute>} />
  <Route path="/orders" element={<ProtectedRoute><OrdersHistory /></ProtectedRoute>} />
  <Route path="/receipt/:id" element={<ProtectedRoute><ReceiptPage /></ProtectedRoute>} />
      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
