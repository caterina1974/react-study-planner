export default function StatCard({
  label,
  value = 0,
  unit = '개',
  description = '',
}) {
  return (
    <article className="stat-card">
      <h3>{label}</h3>

      <p className="stat-value">
        {value}{unit}
      </p>

      {description && (
        <p>{description}</p>
      )}
    </article>
  )
}