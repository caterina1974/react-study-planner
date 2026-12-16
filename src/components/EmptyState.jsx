import Button from './Button'

export default function EmptyState({
  title = '등록된 학습 정보가 없습니다.',
  message = '새로운 학습 계획을 등록해 보세요.',
  actionLabel = '',
  actionTo,
  onAction,
}) {
  return (
    <div className="empty-state">
      <h2>{title}</h2>

      <p>{message}</p>

      {actionLabel && (actionTo || onAction) && (
        <Button
          variant="primary"
          to={actionTo}
          onClick={onAction}
        >
          {actionLabel}
        </Button>
      )}
    </div>
  )
}