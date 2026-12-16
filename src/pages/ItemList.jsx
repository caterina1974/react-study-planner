import Button from '../components/Button'
import StudyList from '../components/StudyList'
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

export default function ItemList() {
  const items = sampleItems

  return (
    <section className="list-page">
      <div className="page-heading">
        <div>
          <h1>학습 목록</h1>

          <p>
            등록한 학습 계획을 확인하고 관리하세요.
          </p>
        </div>

        <Button
          to="/items/new"
          variant="primary"
        >
          + 새 학습 등록
        </Button>
      </div>

      {items.length === 0 ? (
        <EmptyState
          title="등록된 학습 정보가 없습니다."
          message="새로운 학습 계획을 등록해 보세요."
          actionLabel="+ 새 학습 등록"
          actionTo="/items/new"
        />
      ) : (
        <StudyList items={items} />
      )}
    </section>
  )
}