import Button from '../components/Button'

export default function About() {
  return (
    <section className="about-page">
      <div className="page-heading">
        <div>
          <h1>사이트 소개</h1>
          <p>My Study Planner를 소개합니다.</p>
        </div>
      </div>

      <article className="about-card">
        <h2>나만의 학습 관리 웹사이트</h2>

        <p>
          My Study Planner는 학습 목표를 기록하고
          진행 상황을 관리할 수 있는 웹사이트입니다.
        </p>

        <p>
          작은 실천을 통해 꾸준히 성장할 수 있도록
          학습 계획을 체계적으로 관리하는 공간입니다.
        </p>
      </article>

      <article className="about-card">
        <h2>주요 기능</h2>

        <ul>
          <li>학습 계획 등록 및 조회</li>
          <li>학습 내용 수정 및 삭제</li>
          <li>학습 진행 상태 관리</li>
          <li>페이지 새로고침 없는 화면 이동</li>
          <li>학습 현황 확인 및 상태별 필터링</li>
          <li>라이트 모드 및 다크 모드</li>
        </ul>
      </article>

      <article className="about-card">
        <h2>사용 기술</h2>

        <div className="tech-list">
          <span>React</span>
          <span>JavaScript</span>
          <span>Vite</span>
          <span>React Router</span>
          <span>Supabase</span>
          <span>CSS</span>
          <span>GitHub</span>
          <span>Vercel</span>
        </div>
      </article>

      <article className="about-card">
        <h2>프로젝트 정보</h2>

        <p>개발자: 신미진 카타리나</p>
        <p>분야: AI/SW 기초</p>
        <p>구분: 웹 기초와 프론트엔드</p>

        <p>
          React 기반 SPA와 외부 데이터베이스를
          활용하는 웹 개발 학습 프로젝트입니다.
        </p>

        <a
          href="https://github.com/caterina1974/react-study-planner"
          target="_blank"
          rel="noopener noreferrer"
          className="btn secondary"
        >
          GitHub 저장소 보기
        </a>
      </article>

      <div className="about-actions">
        <Button
          to="/"
          variant="primary"
        >
          홈으로 돌아가기
        </Button>
      </div>
    </section>
  )
}