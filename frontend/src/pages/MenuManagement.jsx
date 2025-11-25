import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import api from '../api/client'
import RoleGuard from '../components/RoleGuard'
import { useToast } from '../components/ToastProvider'

export default function MenuManagement() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [editing, setEditing] = useState(null)
  const toast = useToast()

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm()

  useEffect(() => {
    fetchMenu()
  }, [])

  async function fetchMenu() {
    setLoading(true)
    try {
      const res = await api.get('/menu')
      setItems(res.data || [])
    } catch (err) {
      console.error(err)
      toast.error(err?.response?.data?.message || 'Failed to load menu')
    } finally {
      setLoading(false)
    }
  }

  async function onSubmit(values) {
    try {
      if (editing) {
        const res = await api.put(`/menu/${editing.id}`, values)
        toast.success('Menu item updated')
      } else {
        const res = await api.post('/menu', values)
        toast.success('Menu item created')
      }
      reset()
      setEditing(null)
      fetchMenu()
    } catch (err) {
      console.error(err)
      toast.error(err?.response?.data?.message || 'Save failed')
    }
  }

  function startEdit(item) {
    setEditing(item)
    reset({
      name: item.name,
      category: item.category,
      price: item.price,
      description: item.description,
      image_url: item.image_url || '',
      available: !!item.available,
      inventory_id: item.inventory_id || ''
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function removeItem(id) {
    if (!confirm('Delete this menu item?')) return
    try {
      await api.delete(`/menu/${id}`)
      toast.success('Deleted')
      fetchMenu()
    } catch (err) {
      console.error(err)
      toast.error(err?.response?.data?.message || 'Delete failed')
    }
  }

  function cancelEdit() {
    setEditing(null)
    reset()
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Menu Management</h2>

      <RoleGuard roles={["admin", "boss"]}>
        <div className="mb-6 bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">{editing ? 'Edit Item' : 'Add New Item'}</h3>
          <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-3">
            <div>
              <label className="block text-sm font-medium">Name</label>
              <input className="w-full border p-2" {...register('name', { required: 'Name is required' })} />
              {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium">Category</label>
              <input className="w-full border p-2" {...register('category')} />
            </div>

            <div>
              <label className="block text-sm font-medium">Price</label>
              <input type="number" step="0.01" className="w-full border p-2" {...register('price', { required: 'Price is required', valueAsNumber: true })} />
              {errors.price && <p className="text-red-500 text-sm">{errors.price.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium">Description</label>
              <textarea className="w-full border p-2" {...register('description')} />
            </div>

            <div>
              <label className="block text-sm font-medium">Image URL (placeholder)</label>
              <input className="w-full border p-2" {...register('image_url')} />
            </div>

            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2">
                <input type="checkbox" {...register('available')} />
                <span className="text-sm">Available</span>
              </label>

              <div className="flex-1">
                <label className="block text-sm font-medium">Inventory ID (optional)</label>
                <input type="number" className="w-full border p-2" {...register('inventory_id', { valueAsNumber: true })} />
              </div>
            </div>

            <div className="pt-2">
              <button type="submit" disabled={isSubmitting} className="px-4 py-2 bg-green-600 text-white rounded mr-2">
                {editing ? (isSubmitting ? 'Saving...' : 'Save Changes') : (isSubmitting ? 'Creating...' : 'Create')}
              </button>
              {editing && (
                <button type="button" onClick={cancelEdit} className="px-3 py-2 bg-gray-200 rounded">Cancel</button>
              )}
            </div>
          </form>
        </div>
      </RoleGuard>

      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">All Menu Items</h3>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left">
                  <th className="p-2">Name</th>
                  <th className="p-2">Category</th>
                  <th className="p-2">Price</th>
                  <th className="p-2">Available</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 && (
                  <tr><td colSpan={5} className="p-2">No items</td></tr>
                )}
                {items.map((it) => (
                  <tr key={it.id} className="border-t">
                    <td className="p-2">{it.name}</td>
                    <td className="p-2">{it.category}</td>
                    <td className="p-2">{it.price?.toFixed?.(2) ?? it.price}</td>
                    <td className="p-2">{it.available ? 'Yes' : 'No'}</td>
                    <td className="p-2 space-x-2">
                      <RoleGuard roles={["admin", "boss"]}>
                        <button onClick={() => startEdit(it)} className="px-2 py-1 bg-blue-500 text-white rounded">Edit</button>
                        <button onClick={() => removeItem(it.id)} className="px-2 py-1 bg-red-500 text-white rounded">Delete</button>
                      </RoleGuard>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )}