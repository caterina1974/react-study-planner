import { useParams } from 'react-router-dom'
import StudyForm from '../components/StudyForm'
import EmptyState from '../components/EmptyState'

const sampleItems = [
  {
    id: 1,
    title: 'React 기초 공부',
    description: '컴포넌트와 JSX 문법 학습',
    status: '진행 중',
  },
  {
    id: 2,
    title: 'JavaScript 복습',
    description: '배열과 함수 문법 복습',
    status: '완료',
  },
  {
    id: 3,
    title: 'Supabase 실습',
    description: '데이터베이스 연결 및 CRUD 실습',
    status: '예정',
  },
]

export default function ItemEdit() {
  const { id } = useParams()

  const item = sampleItems.find(
    (item) => String(item.id) === id
  )

  async function handleUpdate() {
    // 실제 데이터베이스 수정 기능은
    // Supabase 연결 단계에서 구현합니다.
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

          <p>
            기존 학습 내용과 진행 상태를 수정하세요.
          </p>
        </div>
      </div>

      <StudyForm
        key={item.id}
        initialValues={item}
        onSubmit={handleUpdate}
        submitLabel="수정하기"
        cancelTo={`/items/${item.id}`}
        successMessage="수정 내용의 입력 검증이 완료되었습니다. 실제 저장 기능은 추후 연결됩니다."
      />
    </section>
  )
}