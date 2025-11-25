import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api/client'
import { useToast } from '../components/ToastProvider'

export default function ReceiptPage() {
  const { id } = useParams()
  const [receipt, setReceipt] = useState(null)
  const toast = useToast()

  useEffect(() => {
    if (id) fetchReceipt()
  }, [id])

  async function fetchReceipt() {
    try {
      const res = await api.get(`/receipts/${id}`)
      setReceipt(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  async function download() {
    try {
      const res = await api.get(`/receipts/${id}/download`, { responseType: 'blob' })
      const url = window.URL.createObjectURL(new Blob([res.data], { type: res.headers['content-type'] || 'application/pdf' }))
      const a = document.createElement('a')
      a.href = url
      a.download = `receipt-${id}.pdf`
      document.body.appendChild(a)
      a.click()
      a.remove()
    } catch (err) {
      console.error(err)
      toast.error('Failed to download receipt')
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Receipt #{id}</h1>
      {receipt ? (
        <div className="mt-4">
          <div>Receipt number: {receipt.receipt_number}</div>
          <div>Payment method: {receipt.payment_method}</div>
          <div>Created: {new Date(receipt.created_at).toLocaleString()}</div>
          <div className="mt-4">
            <button onClick={download} className="px-4 py-2 bg-blue-600 text-white rounded">Download</button>
          </div>
        </div>
      ) : (
        <div>Loading...</div>
      )}
    </div>
  )
}
