import { useEffect, useState } from 'react'
import { getItems } from '../lib/supabase'

export default function useItems() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [requestId, setRequestId] = useState(0)

  useEffect(() => {
    let active = true

    async function loadItems() {
      try {
        const data = await getItems()

        if (active) {
          setItems(data)
          setError('')
        }
      } catch (err) {
        if (active) {
          setError(err.message || '학습 목록 조회에 실패했습니다.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadItems()

    return () => {
      active = false
    }
  }, [requestId])

  function refetch() {
    setLoading(true)
    setError('')
    setRequestId((previous) => previous + 1)
  }

  return { items, loading, error, refetch }
}