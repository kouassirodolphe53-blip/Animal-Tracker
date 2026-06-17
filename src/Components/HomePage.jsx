import AnimalTracker from './AnimalTracker.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import LanguageToggle from './LanguageToggle.jsx'

export default function HomePage({ user, onLogout, onNavigate, language, setLanguage, theme, toggleTheme, strings }) {
  return (
    <div className="homepage-shell">
      <header className="home-header">
        <div>
          <div className="language-switcher">
            <LanguageToggle language={language} onChange={setLanguage} />
            <ThemeToggle theme={theme} onClick={toggleTheme} />
          </div>
          <p className="eyebrow">{strings.homeDashboardLabel}</p>
          <h1>{strings.homeWelcomeBack} {user.name}</h1>
          <p>
            {user.lastLogin
              ? `${strings.homeWelcomeBack} ${user.name}. ${strings.homeLastLoginPrefix}${new Date(user.lastLogin).toLocaleString()}`
              : strings.homeFirstLoginMessage}
          </p>
        </div>
        <div className="home-actions">
          <button type="button" className="button-secondary" onClick={onNavigate}>
            {strings.homeProfileButton}
          </button>
          <button type="button" className="button-secondary logout-button" onClick={onLogout}>
            {strings.logoutButton}
          </button>
        </div>
      </header>
      <AnimalTracker language={language} strings={strings} />
    </div>
  )
}
