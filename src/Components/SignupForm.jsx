import { useState } from 'react'

export default function SignupForm({ onSignup, strings }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (password !== confirmPassword) {
      setError(strings.errors.passwordsMismatch)
      return
    }
    const message = onSignup({ name: name.trim(), email: email.trim(), password })
    if (message) {
      setError(message)
      return
    }
    setError('')
    setName('')
    setEmail('')
    setPassword('')
    setConfirmPassword('')
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <label>
        {strings.signupFullName}
        <input
          type="text"
          value={name}
          required
          placeholder={strings.signupFullName}
          onChange={(event) => setName(event.target.value)}
        />
      </label>

      <label>
        {strings.signupEmailLabel}
        <input
          type="email"
          value={email}
          required
          placeholder="name@example.com"
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>

      <label>
        {strings.signupPasswordLabel}
        <input
          type="password"
          value={password}
          required
          placeholder={strings.signupPasswordLabel}
          onChange={(event) => setPassword(event.target.value)}
        />
      </label>

      <label>
        {strings.signupConfirmPassword}
        <input
          type="password"
          value={confirmPassword}
          required
          placeholder={strings.signupConfirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
        />
      </label>

      {error && <p className="form-error">{error}</p>}

      <button type="submit" className="button-primary">
        {strings.signupButton}
      </button>
    </form>
  )
}
