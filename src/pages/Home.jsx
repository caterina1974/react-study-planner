import Button from '../components/Button'
import StatCard from '../components/StatCard'

const sampleItems = [
  {
    id: 1,
    title: 'React 기초 공부',
    status: '진행 중',
  },
  {
    id: 2,
    title: 'JavaScript 복습',
    status: '완료',
  },
  {
    id: 3,
    title: 'Supabase 실습',
    status: '예정',
  },
]

export default function Home() {
  const total = sampleItems.length

  const planned = sampleItems.filter(
    (item) => item.status === '예정'
  ).length

  const inProgress = sampleItems.filter(
    (item) => item.status === '진행 중'
  ).length

  const completed = sampleItems.filter(
    (item) => item.status === '완료'
  ).length

  return (
    <section className="home-page">
      <div className="hero">
        <p className="eyebrow">
          MY STUDY PLANNER
        </p>

        <h1>오늘도 한 걸음 성장하기</h1>

        <p>
          나만의 학습 계획을 세우고,
          학습 진행 상황을 관리해 보세요.
        </p>

        <div className="hero-actions">
          <Button
            to="/items"
            variant="primary"
          >
            학습 목록 보기
          </Button>

          <Button
            to="/items/new"
            variant="secondary"
          >
            새 학습 등록
          </Button>
        </div>
      </div>

      <section
        className="stats-section"
        style={{ marginTop: '32px' }}
      >
        <h2>나의 학습 현황</h2>

        <p>
          현재 학습 계획의 진행 상황을 확인하세요.
        </p>

        <div className="stats-grid">
          <StatCard
            label="전체 학습"
            value={total}
          />

          <StatCard
            label="학습 예정"
            value={planned}
          />

          <StatCard
            label="진행 중"
            value={inProgress}
          />

          <StatCard
            label="학습 완료"
            value={completed}
          />
        </div>
      </section>

      <section className="intro-section">
        <h2>나만의 학습 관리 공간</h2>

        <p>
          학습 목표를 기록하고 진행 상황을
          확인하며 꾸준히 성장할 수 있는 공간입니다.
        </p>
      </section>
    </section>
  )
}