import { useNavigate } from 'react-router-dom'
import StudyForm from '../components/StudyForm'
import { createItem } from '../lib/supabase'

export default function ItemNew() {
  const navigate = useNavigate()

  async function handleCreate(values) {
    const item = await createItem(values)
    navigate(`/items/${item.id}`, { replace: true })
  }

  return (
    <section className="form-page">
      <div className="page-heading">
        <div>
          <h1>새 학습 등록</h1>
          <p>새로운 학습 목표와 계획을 등록하세요.</p>
        </div>
      </div>

      <StudyForm
        initialValues={{
          title: '',
          description: '',
          status: '예정',
        }}
        onSubmit={handleCreate}
        submitLabel="등록하기"
        cancelTo="/items"
      />
    </section>
  )
}