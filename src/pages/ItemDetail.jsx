import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import useItemDetail from '../hooks/useItemDetail'
import { deleteItem } from '../lib/supabase'

const statusClasses = {
  '예정': 'planned',
  '진행 중': 'in-progress',
  '완료': 'completed',
}

function formatDate(value) {
  if (!value) return '-'
  return new Date(value).toLocaleString('ko-KR')
}

export default function ItemDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { item, loading, error, refetch } =
    useItemDetail(id)

  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')
  const [showConfirm, setShowConfirm] = useState(false)

  async function handleDelete() {
    if (!showConfirm || deleting) return

    setDeleting(true)
    setDeleteError('')

    try {
      await deleteItem(id)
      navigate('/items', { replace: true })
    } catch (err) {
      setDeleteError(
        err.message || '학습 정보 삭제에 실패했습니다.'
      )
    } finally {
      setDeleting(false)
    }
  }

  if (loading) {
    return (
      <Loading message="학습 정보를 불러오는 중입니다." />
    )
  }

  if (error) {
    return (
      <ErrorState message={error} onRetry={refetch} />
    )
  }

  if (!item) {
    return (
      <EmptyState
        title="학습 정보를 찾을 수 없습니다."
        message="존재하지 않거나 삭제된 학습 정보입니다."
        actionLabel="학습 목록으로"
        actionTo="/items"
      />
    )
  }

  const statusClass =
    statusClasses[item.status] || 'planned'

  return (
    <section className="detail-page">
      <div className="page-heading">
        <h1>학습 상세 정보</h1>
      </div>

      <article className="detail-card">
        <span className={`status-badge ${statusClass}`}>
          {item.status}
        </span>

        <h2>{item.title}</h2>

        <div className="detail-content">
          <h3>학습 내용</h3>
          <p style={{ whiteSpace: 'pre-wrap' }}>
            {item.description}
          </p>

          <h3>진행 상태</h3>
          <p>{item.status}</p>

          <h3>학습 번호</h3>
          <p style={{ overflowWrap: 'anywhere' }}>
            {item.id}
          </p>

          <h3>등록 일시</h3>
          <p>{formatDate(item.created_at)}</p>

          <h3>최근 수정 일시</h3>
          <p>{formatDate(item.updated_at)}</p>
        </div>

        <div className="detail-actions">
          <Button
            to="/items"
            variant="secondary"
            disabled={deleting}
          >
            목록으로
          </Button>

          <Button
            to={`/items/${item.id}/edit`}
            variant="primary"
            disabled={deleting}
          >
            수정하기
          </Button>

          <Button
            variant="danger"
            disabled={showConfirm || deleting}
            onClick={() => {
              setDeleteError('')
              setShowConfirm(true)
            }}
          >
            삭제하기
          </Button>
        </div>

        {showConfirm && (
          <section
            className="delete-confirm"
            aria-labelledby="delete-confirm-title"
          >
            <h2 id="delete-confirm-title">
              학습 정보를 삭제하시겠습니까?
            </h2>

            <p>
              삭제 대상: <strong>{item.title}</strong>
            </p>

            <p>
              삭제한 학습 정보는 복구할 수 없습니다.
            </p>

            {deleteError && (
              <p className="error-message" role="alert">
                {deleteError}
              </p>
            )}

            <div className="confirm-actions">
              <Button
                variant="secondary"
                disabled={deleting}
                onClick={() => {
                  setShowConfirm(false)
                  setDeleteError('')
                }}
              >
                취소
              </Button>

              <Button
                variant="danger"
                onClick={handleDelete}
                loading={deleting}
                loadingText="삭제 중..."
              >
                삭제 확인
              </Button>
            </div>
          </section>
        )}
      </article>
    </section>
  )
}