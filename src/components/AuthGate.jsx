import { useEffect, useRef, useState } from 'react'
import { Turnstile } from '@marsidev/react-turnstile'
import { supabase, signInWithCaptcha } from '../lib/supabase'
import Loading from './Loading'
import Button from './Button'

export default function AuthGate({ children }) {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const [verifying, setVerifying] = useState(false)
  const [error, setError] = useState('')
  const [token, setToken] = useState('')
  const widgetRef = useRef(null)

  const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY

  useEffect(() => {
    const { data: { subscription } } =
      supabase.auth.onAuthStateChange((event, currentSession) => {
        setSession(currentSession)
        setLoading(false)
      })

    return () => subscription.unsubscribe()
  }, [])

  async function handleVerify() {
    if (!token || verifying) return

    setVerifying(true)
    setError('')

    try {
      const currentSession = await signInWithCaptcha(token)
      setSession(currentSession)
    } catch (err) {
      setError(err.message || '인증에 실패했습니다.')
      setToken('')
      widgetRef.current?.reset()
    } finally {
      setVerifying(false)
    }
  }

  if (loading) {
    return <Loading message="사용자 정보를 확인하는 중입니다." />
  }

  if (session) {
    return children
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="eyebrow">MY STUDY PLANNER</p>

        <h1>📚 나만의 학습 관리</h1>

        <p>
          안전한 서비스 이용을 위해
          사용자 인증을 진행해 주세요.
        </p>

        {siteKey ? (
          <Turnstile
            ref={widgetRef}
            siteKey={siteKey}
            onSuccess={(value) => {
              setToken(value)
              setError('')
            }}
            onExpire={() => {
              setToken('')
              widgetRef.current?.reset()
            }}
            onError={(errorCode) => {
  setToken('')
  console.error('Turnstile 오류:', errorCode)
  setError(`보안 인증 오류: ${errorCode}`)
}}
            options={{ theme: 'auto' }}
          />
        ) : (
          <p className="error-message">
            보안 인증 환경변수가 설정되지 않았습니다.
          </p>
        )}

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <Button
          variant="primary"
          onClick={handleVerify}
          disabled={!token}
          loading={verifying}
          loadingText="인증 중..."
        >
          학습 시작하기
        </Button>

        <p className="auth-note">
          별도의 회원가입 없이 이용할 수 있습니다.
          학습 정보는 사용자별로 안전하게 관리됩니다.
        </p>
      </section>
    </main>
  )
}