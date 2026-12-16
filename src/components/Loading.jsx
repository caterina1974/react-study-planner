export default function Loading({
  message = '데이터를 불러오는 중입니다.',
  description = '잠시만 기다려 주세요.',
}) {
  return (
    <div
      className="loading-state"
      role="status"
      aria-live="polite"
    >
      <div
        className="spinner"
        aria-hidden="true"
      />

      <h2>{message}</h2>

      <p>{description}</p>
    </div>
  )
}