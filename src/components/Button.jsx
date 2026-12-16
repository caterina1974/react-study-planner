import { Link } from 'react-router-dom'

export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  onClick,
  disabled = false,
  loading = false,
  loadingText = '처리 중...',
  to,
  className = '',
}) {
  const buttonClassName =
    `btn ${variant} ${className}`.trim()

  if (to && !disabled && !loading) {
    return (
      <Link
        to={to}
        className={buttonClassName}
        onClick={onClick}
      >
        {children}
      </Link>
    )
  }

  return (
    <button
      type={type}
      className={buttonClassName}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading}
    >
      {loading ? loadingText : children}
    </button>
  )
}