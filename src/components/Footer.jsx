import { Link } from 'react-router-dom'

export default function Footer({
  siteName = 'My Study Planner',
  developer = '신미진 카타리나',
  githubUrl = 'https://github.com/caterina1974/react-study-planner',
}) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-info">
          <h2>{siteName}</h2>

          <p>
            작은 실천으로 만들어 가는 꾸준한 성장
          </p>

          <p>
            React와 Supabase를 활용한 학습 관리 프로젝트
          </p>
        </div>

        <div className="footer-links">
          <Link to="/">홈</Link>

          <Link to="/items">학습 목록</Link>

          <Link to="/about">사이트 소개</Link>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>

        <div className="footer-bottom">
          <p>개발자: {developer}</p>

          <p>
            © {currentYear} {siteName}.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}