import { useParams } from 'react-router-dom'
import Button from '../components/Button'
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

const statusClasses = {
  '예정': 'planned',
  '진행 중': 'in-progress',
  '완료': 'completed',
}

export default function ItemDetail() {
  const { id } = useParams()

  const item = sampleItems.find(
    (item) => String(item.id) === id
  )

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
        <span
          className={`status-badge ${statusClass}`}
        >
          {item.status}
        </span>

        <h2>{item.title}</h2>

        <div className="detail-content">
          <h3>학습 내용</h3>
          <p>{item.description}</p>

          <h3>진행 상태</h3>
          <p>{item.status}</p>

          <h3>학습 번호</h3>
          <p>{item.id}</p>
        </div>

        <div className="detail-actions">
          <Button
            to="/items"
            variant="secondary"
          >
            목록으로
          </Button>

          <Button
            to={`/items/${item.id}/edit`}
            variant="primary"
          >
            수정하기
          </Button>
        </div>
      </article>
    </section>
  )
}