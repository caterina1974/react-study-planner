import Button from './Button'

const statusClasses = {
  '예정': 'planned',
  '진행 중': 'in-progress',
  '완료': 'completed',
}

export default function StudyCard({ item }) {
  const statusClass =
    statusClasses[item.status] || 'planned'

  return (
    <article className="study-card">
      <span
        className={`status-badge ${statusClass}`}
      >
        {item.status}
      </span>

      <h2>{item.title}</h2>

      <p>{item.description}</p>

      <Button
        to={`/items/${item.id}`}
        variant="secondary"
      >
        상세 보기
      </Button>
    </article>
  )
}