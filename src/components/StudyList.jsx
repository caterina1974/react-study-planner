import StudyCard from './StudyCard'

export default function StudyList({ items = [] }) {
  return (
    <div className="study-grid">
      {items.map((item) => (
        <StudyCard
          key={item.id}
          item={item}
        />
      ))}
    </div>
  )
}