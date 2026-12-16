import StudyForm from '../components/StudyForm'

export default function ItemNew() {
  async function handleCreate() {
    // 실제 데이터베이스 저장 기능은
    // Supabase 연결 단계에서 구현합니다.
  }

  return (
    <section className="form-page">
      <div className="page-heading">
        <div>
          <h1>새 학습 등록</h1>

          <p>
            새로운 학습 목표와 계획을 등록하세요.
          </p>
        </div>
      </div>

      <StudyForm
        initialValues={{
          title: '',
          description: '',
          status: '예정',
        }}
        onSubmit={handleCreate}
        submitLabel="등록하기"
        cancelTo="/items"
        successMessage="입력 검증이 완료되었습니다. 실제 데이터 저장 기능은 추후 연결됩니다."
      />
    </section>
  )
}