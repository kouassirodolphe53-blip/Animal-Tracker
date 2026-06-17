import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../contexts/AppContext.jsx'

export default function ProfilePage() {
  const { user, strings, handleProfileUpdate, handleLogout } = useApp()
  const navigate = useNavigate()
  const [name, setName] = useState(user?.name || '')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => { setName(user?.name || '') }, [user?.name])

  function handleSubmit(event) {
    event.preventDefault()
    const validationMessage = handleProfileUpdate({
      name: name.trim(),
      currentPassword,
      newPassword,
      confirmPassword,
    })
    if (validationMessage) { setError(validationMessage); setMessage(''); return }
    setError(''); setMessage(strings.profileUpdatedMessage)
    setCurrentPassword(''); setNewPassword(''); setConfirmPassword('')
  }

  function onLogoutAndGo() {
    handleLogout()
    navigate('/auth')
  }

  return (
    <div className="profile-page">
      <div className="profile-header-section">
        <button type="button" className="button-secondary" onClick={() => navigate('/dashboard')}>
          ← {strings.profileBackButton || 'Back'}
        </button>
        <h1>{strings.profileTitle?.(user?.name) || user?.name}</h1>
        <p>
          {user?.lastLogin
            ? strings.profileLoggedInMessage?.(new Date(user.lastLogin).toLocaleString())
            : strings.profileNoLoginMessage}
        </p>
      </div>

      <section className="profile-card">
        <div className="profile-details">
          <div className="profile-field">
            <span>{strings.profileEmailLabel}</span>
            <strong>{user?.email}</strong>
          </div>
          {user?.lastLogin && (
            <div className="profile-field">
              <span>{strings.profileLastLoginLabel}</span>
              <strong>{new Date(user.lastLogin).toLocaleString()}</strong>
            </div>
          )}
        </div>

        <form className="profile-form" onSubmit={handleSubmit}>
          <label>
            {strings.profileFullName}
            <input type="text" value={name} required onChange={e => setName(e.target.value)} />
          </label>
          <label>
            {strings.profileCurrentPassword}
            <input type="password" value={currentPassword} placeholder={strings.profileCurrentPassword} onChange={e => setCurrentPassword(e.target.value)} />
          </label>
          <label>
            {strings.profileNewPassword}
            <input type="password" value={newPassword} placeholder={strings.profileNewPassword} onChange={e => setNewPassword(e.target.value)} />
          </label>
          <label>
            {strings.profileConfirmPassword}
            <input type="password" value={confirmPassword} placeholder={strings.profileConfirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
          </label>
          {error && <p className="form-error">{error}</p>}
          {message && <p className="form-success">{message}</p>}
          <div className="profile-actions">
            <button type="submit" className="button-primary">{strings.profileSaveButton}</button>
            <button type="button" className="button-secondary logout-button" onClick={onLogoutAndGo}>
              {strings.logoutButton}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
