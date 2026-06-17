import { Link, Outlet, useLocation } from 'react-router-dom'
import { useApp } from '../contexts/AppContext.jsx'
import LanguageToggle from './LanguageToggle.jsx'
import ThemeToggle from './ThemeToggle.jsx'

export default function Layout() {
  const { user, strings, language, setLanguage, theme, toggleTheme, handleLogout } = useApp()
  const location = useLocation()
  const isDashboard = location.pathname === '/dashboard' || location.pathname === '/'

  return (
    <div className="app-layout">
      <header className="app-header">
        <div className="header-left">
          <Link to="/dashboard" className="header-logo">
            <span className="logo-mark">AT</span>
            <span className="header-title">Animal Tracker</span>
          </Link>
          <nav className="header-nav">
            <Link to="/dashboard" className={`nav-link ${isDashboard ? 'active' : ''}`}>
              {strings.homeDashboardLabel || 'Dashboard'}
            </Link>
            {user && (
              <Link to="/profile" className={`nav-link ${location.pathname === '/profile' ? 'active' : ''}`}>
                {strings.homeProfileButton || 'Profile'}
              </Link>
            )}
            <Link to="/animals/new" className="nav-link nav-add">
              + {strings.formAddTitle || 'Add animal'}
            </Link>
          </nav>
        </div>
        <div className="header-right">
          <div className="header-toggles">
            <LanguageToggle language={language} onChange={setLanguage} />
            <ThemeToggle theme={theme} onClick={toggleTheme} />
          </div>
          {user && (
            <div className="header-user">
              <span className="header-user-name">{user.name}</span>
              <button type="button" className="button-secondary button-sm" onClick={handleLogout}>
                {strings.logoutButton || 'Logout'}
              </button>
            </div>
          )}
        </div>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  )
}
