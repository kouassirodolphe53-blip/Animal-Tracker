import { useState } from 'react'

export default function LoginForm({ onLogin, strings }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const message = onLogin({ email: email.trim(), password, remember })
    if (message) {
      setError(message)
      return
    }
    setError('')
    setEmail('')
    setPassword('')
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <label>
        {strings.loginEmailLabel}
        <input
          type="email"
          value={email}
          required
          placeholder="name@example.com"
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>

      <label>
        {strings.loginPasswordLabel}
        <input
          type="password"
          value={password}
          required
          placeholder={strings.loginPasswordLabel}
          onChange={(event) => setPassword(event.target.value)}
        />
      </label>

      <label className="remember-row">
        <input
          type="checkbox"
          checked={remember}
          onChange={(event) => setRemember(event.target.checked)}
        />
        {strings.rememberMe}
      </label>

      {error && <p className="form-error">{error}</p>}

      <button type="submit" className="button-primary">
        {strings.loginButton}
      </button>
    </form>
  )
}
