import { useLocation } from 'react-router-dom'
import Button from '../components/Button'

export default function NotFound() {
  const location = useLocation()

  return (
    <section className="not-found-page">
      <div className="not-found-card">
        <p className="error-code">404</p>

        <h1>페이지를 찾을 수 없습니다.</h1>

        <p>
          요청하신 페이지가 존재하지 않거나
          주소가 잘못 입력되었습니다.
        </p>

        <div className="invalid-path">
          <p>접속하신 주소</p>

          <code>{location.pathname}</code>
        </div>

        <p>
          주소를 다시 확인하거나 아래 버튼을 이용해
          다른 페이지로 이동해 주세요.
        </p>

        <div className="not-found-actions">
          <Button
            to="/"
            variant="primary"
          >
            홈으로 돌아가기
          </Button>

          <Button
            to="/items"
            variant="secondary"
          >
            학습 목록 보기
          </Button>
        </div>
      </div>
    </section>
  )
}