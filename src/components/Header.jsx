import { Link, NavLink } from 'react-router-dom'

export default function Header({
  siteName = 'My Study Planner',
}) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="site-logo">
          <span className="logo-icon" aria-hidden="true">
            📚
          </span>

          <span>{siteName}</span>
        </Link>

        <nav
          className="main-nav"
          aria-label="주 메뉴"
        >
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
        </nav>
      </div>
    </header>
  )
}