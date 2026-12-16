import { useState } from 'react'
import Input from './Input'
import Button from './Button'

const statusOptions = [
  { value: '예정', label: '예정' },
  { value: '진행 중', label: '진행 중' },
  { value: '완료', label: '완료' },
]

export default function StudyForm({
  initialValues = {},
  onSubmit,
  submitLabel = '등록하기',
  cancelTo = '/items',
  successMessage = '',
}) {
  const [values, setValues] = useState({
    title: initialValues.title ?? '',
    description: initialValues.description ?? '',
    status: initialValues.status ?? '예정',
  })

  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [message, setMessage] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setValues((previous) => ({
      ...previous,
      [name]: value,
    }))

    setErrors((previous) => ({
      ...previous,
      [name]: '',
    }))

    setSubmitError('')
    setMessage('')
  }

  function validate() {
    const newErrors = {}

    if (!values.title.trim()) {
      newErrors.title = '학습 제목을 입력해 주세요.'
    }

    if (!values.description.trim()) {
      newErrors.description = '학습 내용을 입력해 주세요.'
    }

    if (
      !statusOptions.some(
        (option) => option.value === values.status
      )
    ) {
      newErrors.status = '올바른 진행 상태를 선택해 주세요.'
    }

    return newErrors
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (submitting) {
      return
    }

    setSubmitError('')
    setMessage('')

    const newErrors = validate()
    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      return
    }

    setSubmitting(true)

    try {
      await onSubmit({
        title: values.title.trim(),
        description: values.description.trim(),
        status: values.status,
      })

      setMessage(successMessage)
    } catch (error) {
      setSubmitError(
        error?.message ||
          '학습 정보를 저장하는 중 오류가 발생했습니다.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form
      className="study-form"
      onSubmit={handleSubmit}
      noValidate
      aria-busy={submitting}
    >
      <Input
        label="학습 제목"
        name="title"
        value={values.title}
        onChange={handleChange}
        placeholder="학습 제목을 입력하세요."
        error={errors.title}
        required
        disabled={submitting}
      />

      <Input
        label="학습 내용"
        name="description"
        type="textarea"
        value={values.description}
        onChange={handleChange}
        placeholder="학습 내용을 입력하세요."
        error={errors.description}
        rows={5}
        required
        disabled={submitting}
      />

      <Input
        label="진행 상태"
        name="status"
        type="select"
        value={values.status}
        onChange={handleChange}
        options={statusOptions}
        error={errors.status}
        required
        disabled={submitting}
      />

      {submitError && (
        <p
          className="error-message"
          role="alert"
        >
          {submitError}
        </p>
      )}

      {message && (
        <p
          className="success-message"
          role="status"
        >
          {message}
        </p>
      )}

      <div className="form-actions">
        <Button
          to={cancelTo}
          variant="secondary"
          disabled={submitting}
        >
          취소
        </Button>

        <Button
          type="submit"
          variant="primary"
          loading={submitting}
          loadingText="저장 중..."
        >
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}