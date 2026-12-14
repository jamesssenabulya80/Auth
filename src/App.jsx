import { useState } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function App() {
  const [mode, setMode] = useState('register')
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [notice, setNotice] = useState(null)

  const isRegistering = mode === 'register'

  async function handleSubmit(event) {
    event.preventDefault()
    setNotice(null)
    setIsSubmitting(true)

    const formData = new FormData(event.currentTarget)
    const payload = {
      email: formData.get('email'),
      password: formData.get('password'),
    }

    if (isRegistering) {
      payload.name = formData.get('name')
    }

    try {
      const response = await fetch(`${API_URL}/api/auth/${mode}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      })
      const result = await response.json()

      if (!response.ok) {
        setNotice({
          type: 'error',
          text: result.message || 'We could not complete your request. Please try again.',
        })
        return
      }

      if (isRegistering) {
        setMode('login')
        setNotice({
          type: 'success',
          text: 'Your account is ready. Sign in with your new details.',
        })
        return
      }

      setNotice({
        type: 'success',
        text: `Welcome back${result.user?.name ? `, ${result.user.name}` : ''}. You’re signed in.`,
      })
    } catch {
      setNotice({
        type: 'error',
        text: 'Unable to reach the server. Check your connection and try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  function changeMode(nextMode) {
    setMode(nextMode)
    setShowPassword(false)
    setNotice(null)
  }

  return (
    <main className="auth-page">
      <section className="auth-card" aria-label="Account access">
        <aside className="welcome-panel">
          <a className="brand" href="/" aria-label="Aster home">
            <span className="brand-mark" aria-hidden="true">
              <span />
            </span>
            <span>aster</span>
          </a>

          <div className="welcome-copy">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              A clearer way to work
            </span>
            <h1>Make room for what’s next.</h1>
            <p>
              One thoughtful space for your work, your people, and the ideas
              that move you forward.
            </p>
          </div>

          <div className="orbit-art" aria-hidden="true">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit-core">
              <span className="core-star">✳</span>
            </div>
            <span className="orbit-dot dot-one" />
            <span className="orbit-dot dot-two" />
            <span className="orbit-dot dot-three" />
          </div>

          <div className="workspace-card">
            <div className="workspace-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M4 5.5h6v6H4zM14 5.5h6v6h-6zM4 15.5h6v3H4zM14 15.5h6v3h-6z" />
              </svg>
            </div>
            <div>
              <span className="workspace-label">YOUR WORKSPACE</span>
              <p>Everything, in sync.</p>
            </div>
            <span className="workspace-status" />
          </div>

          <div className="panel-footer">
            <span>Built for your best work.</span>
            <span className="footer-sparkle" aria-hidden="true">✳</span>
          </div>
        </aside>

        <div className="form-panel">
          <div className="mobile-brand" aria-hidden="true">
            <span className="brand-mark"><span /></span>
            <span>aster</span>
          </div>

          <div className="form-content">
            <div className="form-heading">
              <span className="form-kicker">{isRegistering ? 'GET STARTED' : 'WELCOME BACK'}</span>
              <h2>{isRegistering ? 'Create your account' : 'Sign in to Aster'}</h2>
              <p>
                {isRegistering
                  ? 'Start with a free account. No credit card needed.'
                  : 'Pick up right where you left off.'}
              </p>
            </div>

            <div className="mode-switch" role="tablist" aria-label="Account type">
              <button
                type="button"
                role="tab"
                aria-selected={isRegistering}
                className={isRegistering ? 'active' : ''}
                disabled={isSubmitting}
                onClick={() => changeMode('register')}
              >
                Create account
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={!isRegistering}
                className={!isRegistering ? 'active' : ''}
                disabled={isSubmitting}
                onClick={() => changeMode('login')}
              >
                Sign in
              </button>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              {isRegistering && (
                <label className="field">
                  <span className="field-label">Full name</span>
                  <span className="input-wrap">
                    <svg className="field-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle cx="12" cy="8" r="3.25" />
                      <path d="M5.5 19c.6-3.1 2.8-4.8 6.5-4.8s5.9 1.7 6.5 4.8" />
                    </svg>
                    <input
                      type="text"
                      name="name"
                      placeholder="Jane Smith"
                      autoComplete="name"
                      minLength="2"
                      maxLength="80"
                      required
                    />
                  </span>
                </label>
              )}

              <label className="field">
                <span className="field-label">Email address</span>
                <span className="input-wrap">
                  <svg className="field-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
                    <path d="m5 7 7 5.5L19 7" />
                  </svg>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    autoComplete="email"
                    required
                  />
                </span>
              </label>

              <label className="field">
                <span className="field-label">Password</span>
                <span className="input-wrap">
                  <svg className="field-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="4.5" y="10" width="15" height="10" rx="2.5" />
                    <path d="M8 10V7.5a4 4 0 0 1 8 0V10M12 14v2" />
                  </svg>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder={isRegistering ? 'At least 8 characters' : 'Enter your password'}
                    autoComplete={isRegistering ? 'new-password' : 'current-password'}
                    minLength={isRegistering ? 8 : undefined}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((visible) => !visible)}
                  >
                    {showPassword ? (
                      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                        <path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c5.2 0 8.5 5.2 8.5 7s-1 2.8-2.6 4.2M6.2 6.2C3.9 7.7 2.5 10 2.5 12c0 1.8 3.3 7 9.5 7 1 0 1.9-.2 2.8-.5" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M2.5 12s3.3-7 9.5-7 9.5 7 9.5 7-3.3 7-9.5 7-9.5-7-9.5-7Z" />
                        <circle cx="12" cy="12" r="2.5" />
                      </svg>
                    )}
                  </button>
                </span>
              </label>

              {notice && (
                <p className={`form-notice ${notice.type}`} role={notice.type === 'error' ? 'alert' : 'status'}>
                  <span aria-hidden="true">{notice.type === 'success' ? '✓' : '!'}</span>
                  {notice.text}
                </p>
              )}

              <button className="submit-button" type="submit" disabled={isSubmitting}>
                <span>{isSubmitting ? 'Please wait…' : isRegistering ? 'Create account' : 'Sign in'}</span>
                {!isSubmitting && (
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                )}
              </button>
            </form>

            <p className="switch-prompt">
              {isRegistering ? 'Already have an account?' : 'New to Aster?'}
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => changeMode(isRegistering ? 'login' : 'register')}
              >
                {isRegistering ? 'Sign in' : 'Create an account'}
              </button>
            </p>
          </div>

          <p className="legal-note">
            By continuing, you agree to our <span>Terms of Service</span> and <span>Privacy Policy</span>.
          </p>
        </div>
      </section>
    </main>
  )
}

export default App
