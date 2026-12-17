import { useParams, useNavigate } from 'react-router-dom'
import StudyForm from '../components/StudyForm'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import useItemDetail from '../hooks/useItemDetail'
import { updateItem } from '../lib/supabase'

export default function ItemEdit() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { item, loading, error, refetch } =
    useItemDetail(id)

  async function handleUpdate(values) {
    await updateItem(id, values)
    navigate(`/items/${id}`, { replace: true })
  }

  if (loading) {
    return (
      <Loading message="학습 정보를 불러오는 중입니다." />
    )
  }

  if (error) {
    return (
      <ErrorState
        message={error}
        onRetry={refetch}
      />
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

  return (
    <section className="form-page">
      <div className="page-heading">
        <div>
          <h1>학습 정보 수정</h1>
          <p>기존 학습 내용과 진행 상태를 수정하세요.</p>
        </div>
      </div>

      <StudyForm
        key={item.id}
        initialValues={item}
        onSubmit={handleUpdate}
        submitLabel="수정하기"
        cancelTo={`/items/${item.id}`}
      />
    </section>
  )
}