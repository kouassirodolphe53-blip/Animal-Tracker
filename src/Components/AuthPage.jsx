import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../contexts/AppContext.jsx'
import LoginForm from './LoginForm.jsx'
import SignupForm from './SignupForm.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import LanguageToggle from './LanguageToggle.jsx'

export default function AuthPage() {
  const { language, setLanguage, theme, toggleTheme, strings, handleLogin, handleSignup } = useApp()
  const navigate = useNavigate()
  const [view, setView] = useState('login')

  function onLogin(data) {
    const error = handleLogin(data)
    if (!error) navigate('/dashboard')
    return error
  }

  function onSignup(data) {
    const error = handleSignup(data)
    if (!error) navigate('/dashboard')
    return error
  }

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <div className="auth-brand">
          <div className="language-switcher">
            <LanguageToggle language={language} onChange={setLanguage} />
            <ThemeToggle theme={theme} onClick={toggleTheme} />
          </div>
          <p className="eyebrow">{strings.authBrandEyebrow}</p>
          <h1>{strings.authBrandTitle}</h1>
          <p>{strings.authBrandText}</p>
        </div>

        <div className="auth-switcher">
          <button type="button" className={view === 'login' ? 'active' : ''} onClick={() => setView('login')}>
            {strings.authSwitchLogin}
          </button>
          <button type="button" className={view === 'signup' ? 'active' : ''} onClick={() => setView('signup')}>
            {strings.authSwitchSignup}
          </button>
        </div>

        {view === 'login' ? (
          <LoginForm onLogin={onLogin} strings={strings} />
        ) : (
          <SignupForm onSignup={onSignup} strings={strings} />
        )}
      </section>
    </main>
  )
}
