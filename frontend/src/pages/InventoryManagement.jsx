import React, { useEffect, useState } from 'react'
import api from '../api/client'
import { useForm } from 'react-hook-form'
import RoleGuard from '../components/RoleGuard'
import { useAuthStore } from '../store/auth'
import { useToast } from '../components/ToastProvider'

export default function InventoryManagement() {
  const [items, setItems] = useState([])
  const [low, setLow] = useState([])
  const { register, handleSubmit, reset } = useForm()
  const toast = useToast()
  const [editing, setEditing] = useState(null)
  const user = useAuthStore((s) => s.user)

  useEffect(() => {
    fetch()
  }, [])

  async function fetch() {
    try {
      const res = await api.get('/inventory')
      setItems(res.data)
      const lowRes = await api.get('/inventory/low-stock')
      setLow(lowRes.data)
    } catch (err) {
      console.error(err)
      toast.error('Failed to load inventory')
    }
  }

  async function onSubmit(values) {
    try {
      if (editing) {
        await api.put(`/inventory/${editing.id}`, { ...values, quantity: Number(values.quantity), min_stock_level: Number(values.min_stock_level) })
        setEditing(null)
      } else {
        await api.post('/inventory', { ...values, quantity: Number(values.quantity), min_stock_level: Number(values.min_stock_level) })
      }
      reset()
      fetch()
    } catch (err) {
      console.error(err)
      toast.error('Failed to save inventory')
    }
  }

  async function remove(id) {
    if (!confirm('Delete inventory item?')) return
    try {
      await api.delete(`/inventory/${id}`)
      fetch()
    } catch (err) {
      console.error(err)
      toast.error('Failed to delete inventory')
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Inventory Management</h1>
      <div className="grid grid-cols-2 gap-6">
        <div>
          <h2 className="font-semibold mb-2">Create Inventory</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
            <input placeholder="Item name" {...register('item_name', { required: true })} className="w-full border p-2" />
            <input placeholder="Quantity" {...register('quantity')} className="w-full border p-2" />
            <input placeholder="Unit" {...register('unit')} className="w-full border p-2" />
            <input placeholder="Min stock level" {...register('min_stock_level')} className="w-full border p-2" />
            <input placeholder="Supplier" {...register('supplier')} className="w-full border p-2" />
            <div><button className="px-4 py-2 bg-blue-600 text-white rounded">{editing ? 'Update' : 'Create'}</button></div>
          </form>
        </div>

        <div>
          <h2 className="font-semibold mb-2">Items</h2>
          <div className="space-y-2">
            {items.map((it) => (
              <div key={it.id} className="border p-2 flex justify-between items-center">
                <div>
                  <div className="font-medium">{it.item_name}</div>
                  <div className="text-sm text-gray-600">{it.quantity} {it.unit}</div>
                </div>
                <div className="flex gap-2">
                  <RoleGuard roles={["admin","boss"]}>
                    <button onClick={() => { setEditing(it); reset({ item_name: it.item_name, quantity: it.quantity, unit: it.unit, min_stock_level: it.min_stock_level, supplier: it.supplier }) }} className="text-blue-600">Edit</button>
                    <button onClick={() => remove(it.id)} className="text-red-600">Delete</button>
                  </RoleGuard>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <h3 className="font-semibold">Low stock</h3>
            {low.length === 0 && <div className="text-sm text-green-600">No low stock items</div>}
            {low.map((l) => (
              <div key={l.id} className="text-sm text-red-600">{l.item_name} — {l.quantity} {l.unit} (min {l.min_stock_level})</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
