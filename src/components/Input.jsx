import { useId } from 'react'

export default function Input({
  label,
  name,
  type = 'text',
  value = '',
  onChange,
  placeholder = '',
  error = '',
  required = false,
  disabled = false,
  rows = 5,
  options = [],
}) {
  const id = useId()
  const errorId = `${id}-error`

  const commonProps = {
    id,
    name,
    value,
    onChange,
    required,
    disabled,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errorId : undefined,
  }

  return (
    <div className="form-group">
      <label htmlFor={id}>
        {label}
        {required && (
          <span
            aria-hidden="true"
            style={{ color: 'var(--danger)' }}
          >
            {' *'}
          </span>
        )}
      </label>

      {type === 'textarea' ? (
        <textarea
          {...commonProps}
          rows={rows}
          placeholder={placeholder}
        />
      ) : type === 'select' ? (
        <select {...commonProps}>
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
            >
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          {...commonProps}
          type={type}
          placeholder={placeholder}
        />
      )}

      {error && (
        <p
          id={errorId}
          className="field-error"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  )
}