import React, { useEffect, useState } from 'react'
import api from '../api/client'
import { useToast } from '../components/ToastProvider'

export default function OrdersHistory() {
  const [orders, setOrders] = useState([])
  const toast = useToast()

  useEffect(() => {
    fetch()
  }, [])

  async function fetch() {
    try {
      const res = await api.get('/orders')
      setOrders(res.data)
    } catch (err) {
      console.error(err)
      toast.error('Failed to load orders')
    }
  }

  async function setStatus(id, status) {
    try {
      await api.put(`/orders/${id}/status`, { status })
      fetch()
      toast.success('Order status updated')
    } catch (err) {
      console.error(err)
      toast.error('Failed to update status')
    }
  }

  function exportCSV() {
    if (!orders.length) return toast.info('No orders to export')
    const header = ['id','table_number','waiter_id','status','total_amount','created_at']
    const rows = orders.map((o) => header.map((h) => JSON.stringify(o[h] ?? '')).join(','))
    const csv = [header.join(','), ...rows].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'orders.csv'
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
    toast.success('Export started')
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Orders History</h1>
        <div>
          <button onClick={exportCSV} className="px-3 py-1 bg-slate-600 text-white rounded">Export CSV</button>
        </div>
      </div>
      <div className="space-y-3">
        {orders.map((o) => (
          <div key={o.id} className="border p-3">
            <div className="flex justify-between">
              <div>
                <div className="font-semibold">Order #{o.id} — Table {o.table_number}</div>
                <div className="text-sm text-gray-600">Created: {new Date(o.created_at).toLocaleString()}</div>
              </div>
              <div>
                <div className="text-sm">Total: ${o.total_amount}</div>
                <div className="text-sm">Status: {o.status}</div>
                <div className="flex gap-2 mt-2">
                  <button onClick={() => setStatus(o.id, 'completed')} className="px-2 py-1 bg-green-600 text-white rounded">Mark Complete</button>
                  <button onClick={() => setStatus(o.id, 'cancelled')} className="px-2 py-1 bg-red-600 text-white rounded">Cancel</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
