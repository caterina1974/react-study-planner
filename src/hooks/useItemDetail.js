import { useEffect, useState } from 'react'
import { getItem } from '../lib/supabase'

export default function useItemDetail(id) {
  const [result, setResult] = useState({
    id: null,
    item: null,
    error: '',
  })

  const [requestId, setRequestId] = useState(0)

  useEffect(() => {
    let active = true

    async function loadItem() {
      try {
        const uuidPattern =
          /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

        const data = uuidPattern.test(id)
          ? await getItem(id)
          : null

        if (active) {
          setResult({
            id,
            item: data,
            error: '',
          })
        }
      } catch (err) {
        if (active) {
          setResult({
            id,
            item: null,
            error: err.message || '학습 정보 조회에 실패했습니다.',
          })
        }
      }
    }

    loadItem()

    return () => {
      active = false
    }
  }, [id, requestId])

  function refetch() {
    setResult({
      id: null,
      item: null,
      error: '',
    })

    setRequestId((previous) => previous + 1)
  }

  return {
    item: result.id === id ? result.item : null,
    loading: result.id !== id,
    error: result.id === id ? result.error : '',
    refetch,
  }
}