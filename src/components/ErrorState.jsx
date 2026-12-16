import Button from './Button'

export default function ErrorState({
  title = '오류가 발생했습니다.',
  message = '데이터를 불러오지 못했습니다.',
  description = '잠시 후 다시 시도해 주세요.',
  onRetry,
}) {
  return (
    <div className="error-state">
      <div role="alert">
        <h2>{title}</h2>

        <p className="error-message">
          {message}
        </p>

        <p>{description}</p>
      </div>

      {onRetry && (
        <Button
          variant="primary"
          onClick={onRetry}
        >
          다시 시도
        </Button>
      )}
    </div>
  )
}