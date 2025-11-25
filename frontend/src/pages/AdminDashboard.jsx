import React, { useEffect, useState } from 'react'
import api from '../api/client'

export default function AdminDashboard() {
  const [summary, setSummary] = useState(null)

  useEffect(() => {
    async function fetchSummary() {
      try {
        const res = await api.get('/dashboard/sales')
        setSummary(res.data)
      } catch (err) {
        console.error(err)
      }
    }
    fetchSummary()
  }, [])

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Admin / Boss Dashboard</h1>
      {summary ? (
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 border rounded">
            <div className="text-sm text-gray-500">Total Sales</div>
            <div className="text-xl font-bold">${summary.total_sales}</div>
          </div>
          <div className="p-4 border rounded">
            <div className="text-sm text-gray-500">Completed Orders</div>
            <div className="text-xl font-bold">{summary.orders}</div>
          </div>
        </div>
      ) : (
        <div>Loading...</div>
      )}
    </div>
  )
}
