import { Link, NavLink } from 'react-router-dom'
import { useTheme } from '../context/theme'

export default function Header({
  siteName = 'My Study Planner',
}) {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="site-logo">
          <span className="logo-icon" aria-hidden="true">
            📚
          </span>
          <span>{siteName}</span>
        </Link>

        <nav className="main-nav" aria-label="주 메뉴">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            홈
          </NavLink>

          <NavLink
            to="/items"
            end
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            학습 목록
          </NavLink>

          <NavLink
            to="/items/new"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            학습 등록
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            사이트 소개
          </NavLink>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="다크 모드"
            aria-pressed={theme === 'dark'}
          >
            {theme === 'light'
              ? '🌙 다크 모드'
              : '☀️ 라이트 모드'}
          </button>
        </nav>
      </div>
    </header>
  )
}