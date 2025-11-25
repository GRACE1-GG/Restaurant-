import React, { useEffect, useState } from 'react'
import api from '../api/client'
import { useAuthStore } from '../store/auth'
import { useToast } from '../components/ToastProvider'

export default function WaiterDashboard() {
  const [menu, setMenu] = useState([])
  const [cart, setCart] = useState([])
  const [tableNumber, setTableNumber] = useState('')
  const [orders, setOrders] = useState([])
  const user = useAuthStore((s) => s.user)
  const toast = useToast()

  useEffect(() => {
    fetchMenu()
    fetchOrders()
  }, [])

  async function fetchMenu() {
    try {
      const res = await api.get('/menu')
      setMenu(res.data)
    } catch (err) {
      console.error(err)
      toast.error('Failed to load menu')
    }
  }

  async function fetchOrders() {
    try {
      const res = await api.get('/orders')
      setOrders(res.data)
    } catch (err) {
      console.error(err)
      toast.error('Failed to load orders')
    }
  }

  function addToCart(item) {
    setCart((c) => {
      const found = c.find((x) => x.menu_item_id === item.id)
      if (found) return c.map((x) => x.menu_item_id === item.id ? { ...x, quantity: x.quantity + 1 } : x)
      return [...c, { menu_item_id: item.id, name: item.name, quantity: 1, price: item.price }]
    })
  }

  function updateQty(menu_item_id, qty) {
    setCart((c) => c.map((x) => x.menu_item_id === menu_item_id ? { ...x, quantity: qty } : x))
  }

  function removeFromCart(menu_item_id) {
    setCart((c) => c.filter((x) => x.menu_item_id !== menu_item_id))
  }

  async function submitOrder() {
  if (!tableNumber) return toast.error('Enter table number')
  if (!cart.length) return toast.error('Cart is empty')
    try {
      const payload = { table_number: tableNumber, items: cart.map((i) => ({ menu_item_id: i.menu_item_id, quantity: i.quantity })) }
      const res = await api.post('/orders', payload)
      toast.success('Order created')
      setCart([])
      setTableNumber('')
      fetchOrders()
    } catch (err) {
      console.error(err)
      toast.error(err?.response?.data?.message || 'Failed to create order')
    }
  }

  return (
    <div className="p-6 grid grid-cols-3 gap-6">
      <div className="col-span-2">
        <h2 className="text-xl font-bold mb-4">Menu</h2>
        <div className="grid grid-cols-2 gap-4">
          {menu.map((m) => (
            <div key={m.id} className="border p-3 rounded">
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-semibold">{m.name}</div>
                  <div className="text-sm text-gray-600">{m.category}</div>
                  <div className="text-sm">${m.price}</div>
                </div>
                <div>
                  <button onClick={() => addToCart(m)} className="px-2 py-1 bg-green-600 text-white rounded">Add</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-2">Create Order</h2>
        <div className="mb-2">
          <label className="block text-sm">Table number</label>
          <input value={tableNumber} onChange={(e) => setTableNumber(e.target.value)} className="w-full border p-2" />
        </div>
        <div className="mb-2">
          <h3 className="font-semibold">Cart</h3>
          {cart.length === 0 && <div className="text-sm text-gray-500">Cart empty</div>}
          {cart.map((c) => (
            <div key={c.menu_item_id} className="flex items-center justify-between border-b py-2">
              <div>
                <div className="font-medium">{c.name}</div>
                <div className="text-sm">${c.price}</div>
              </div>
              <div className="flex items-center gap-2">
                <input type="number" min={1} value={c.quantity} onChange={(e) => updateQty(c.menu_item_id, Number(e.target.value))} className="w-16 border p-1" />
                <button onClick={() => removeFromCart(c.menu_item_id)} className="text-red-600">Remove</button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4">
          <button onClick={submitOrder} className="px-4 py-2 bg-blue-600 text-white rounded">Submit Order</button>
        </div>

        <div className="mt-6">
          <h3 className="text-lg font-bold">Your Orders</h3>
          {orders.map((o) => (
            <div key={o.id} className="border p-2 my-2">
              <div className="flex justify-between">
                <div>Order #{o.id} - Table {o.table_number}</div>
                <div className="text-sm">{o.status}</div>
              </div>
              <div className="text-sm text-gray-600">Total: ${o.total_amount}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
