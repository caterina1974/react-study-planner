import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function Layout({
  siteName = 'My Study Planner',
  developer = '신미진 카타리나',
  githubUrl = 'https://github.com/caterina1974/react-study-planner',
}) {
  const location = useLocation()

  return (
    <div className="app-layout">
      <Header siteName={siteName} />

      <main className="main-content" id="main-content">
        <div
          className="page-transition"
          key={location.pathname}
        >
          <Outlet />
        </div>
      </main>

      <Footer
        siteName={siteName}
        developer={developer}
        githubUrl={githubUrl}
      />
    </div>
  )
}