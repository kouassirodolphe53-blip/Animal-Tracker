import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from '../translations.js'
import useFirestoreCollection from '../hooks/useFirestoreCollection.js'

const AppContext = createContext(null)

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}

// ---------- Default data ----------

const defaultAnimals = [
  { id: '1', name: 'Daisy', species: 'Cow', age: 4, status: 'active', location: 'North Pasture', health: 'Healthy', lastCheck: '2026-05-27', image: 'https://images.pexels.com/photos/32813919/pexels-photo-32813919.jpeg', notes: 'Good milk yield and strong appetite.' },
  { id: '2', name: 'Porky', species: 'Pig', age: 2, status: 'active', location: 'Barn A', health: 'Needs care', lastCheck: '2026-05-30', image: 'https://images.pexels.com/photos/37073014/pexels-photo-37073014.jpeg', notes: 'Monitor weight and hoof health.' },
  { id: '3', name: 'Hilde', species: 'Chicken', age: 1, status: 'active', location: 'Coop', health: 'Healthy', lastCheck: '2026-05-25', image: 'https://images.pexels.com/photos/19038587/pexels-photo-19038587.jpeg', notes: 'Small and active.' },
  { id: '4', name: 'Jolly Jumper', species: 'Horse', age: 7, status: 'active', location: 'Stable', health: 'Healthy', lastCheck: '2026-05-20', image: 'https://images.pexels.com/photos/13340070/pexels-photo-13340070.jpeg', notes: 'Energetic and friendly.' },
  { id: '5', name: 'Zicke', species: 'Goat', age: 3, status: 'active', location: 'West Meadow', health: 'Healthy', lastCheck: '2026-05-29', image: 'https://images.pexels.com/photos/32655850/pexels-photo-32655850.jpeg', notes: 'Curious and playful, loves exploring the pasture.' },
  { id: '6', name: 'Wollbert', species: 'Sheep', age: 5, status: 'active', location: 'South Field', health: 'Healthy', lastCheck: '2026-05-28', image: 'https://images.pexels.com/photos/32367317/pexels-photo-32367317.jpeg' },
]

const defaultAccounts = [{ name: 'Farm Admin', email: 'admin@farm.com', password: 'farm1234', lastLogin: null }]

const STORAGE_KEY = 'farm-animal-tracker'
const USER_KEY = 'farm-tracker-user'
const SESSION_USER_KEY = 'farm-tracker-session-user'
const ACCOUNTS_KEY = 'farm-tracker-accounts'
const LANG_KEY = 'animal-tracker-language'
const THEME_KEY = 'animal-tracker-theme'

function loadAnimals() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return defaultAnimals.map(a => ({ ...a }))
    const parsed = JSON.parse(stored)
    const defaultsByName = {}
    defaultAnimals.forEach(a => { defaultsByName[a.name.toLowerCase()] = a })
    const aliasMap = { nugget: 'hilde' }
    return parsed.map((item) => {
      const nameKey = (item.name || '').toLowerCase()
      let def = defaultsByName[nameKey]
      if (!def && aliasMap[nameKey]) def = defaultsByName[aliasMap[nameKey]]
      if (def) {
        return { ...def, notes: item.notes ?? def.notes, lastCheck: item.lastCheck ?? def.lastCheck, age: item.age ?? def.age, location: item.location ?? def.location }
      }
      return item
    })
  } catch { return defaultAnimals.map(a => ({ ...a })) }
}

function loadUser() {
  const session = window.sessionStorage.getItem(SESSION_USER_KEY)
  const stored = window.localStorage.getItem(USER_KEY)
  const parsed = session ? JSON.parse(session) : stored ? JSON.parse(stored) : null
  if (parsed && parsed.remembered === undefined && stored) return { ...parsed, remembered: true }
  return parsed
}

function loadAccounts() {
  try {
    const stored = localStorage.getItem(ACCOUNTS_KEY)
    return stored ? JSON.parse(stored) : defaultAccounts
  } catch { return defaultAccounts }
}

function loadLang() {
  const stored = window.localStorage.getItem(LANG_KEY)
  if (stored && translations[stored]) return stored
  const browserLang = window.navigator.language
  if (browserLang.startsWith('fr')) return 'fr'
  if (browserLang.startsWith('de')) return 'de'
  return 'en'
}

function loadTheme() {
  const stored = window.localStorage.getItem(THEME_KEY)
  if (stored && ['light', 'dark'].includes(stored)) return stored
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function AppProvider({ children }) {
  const [user, setUser] = useState(loadUser)
  const [accounts, setAccounts] = useState(loadAccounts)
  const [language, setLanguage] = useState(loadLang)
  const [theme, setTheme] = useState(loadTheme)

  // 🔥 Firestore persistence via custom hook
  const docId = user?.email?.toLowerCase().replace(/[^a-z0-9]/g, '_') || null
  const { data: animals, save: handleSave, remove: handleDelete, reset: handleReset } =
    useFirestoreCollection('animals', docId, loadAnimals)

  const strings = translations[language] || translations.en

  // Persist theme
  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme)
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  function toggleTheme() { setTheme(c => c === 'light' ? 'dark' : 'light') }

  // Persist language
  useEffect(() => { localStorage.setItem(LANG_KEY, language) }, [language])

  // Persist user session
  useEffect(() => {
    if (user) {
      if (user.remembered) { localStorage.setItem(USER_KEY, JSON.stringify(user)); sessionStorage.removeItem(SESSION_USER_KEY) }
      else { sessionStorage.setItem(SESSION_USER_KEY, JSON.stringify(user)); localStorage.removeItem(USER_KEY) }
    } else { localStorage.removeItem(USER_KEY); sessionStorage.removeItem(SESSION_USER_KEY) }
  }, [user])

  // Persist accounts
  useEffect(() => { localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts)) }, [accounts])

  function handleLogin({ email, password, remember }) {
    const normalizedEmail = email.toLowerCase()
    const now = new Date().toISOString()
    const existing = accounts.find(a => a.email.toLowerCase() === normalizedEmail)
    if (!existing) return strings.errors.noAccount
    if (existing.password !== password) return strings.errors.passwordIncorrect
    const previousLogin = existing.lastLogin || null
    setAccounts(c => c.map(a => a.email.toLowerCase() === normalizedEmail ? { ...a, lastLogin: now } : a))
    setUser({ name: existing.name, email: existing.email, lastLogin: previousLogin, remembered: remember })
    return ''
  }

  function handleSignup({ name, email, password }) {
    const normalizedEmail = email.toLowerCase()
    const now = new Date().toISOString()
    if (!name || !email || !password) return strings.errors.completeFields
    if (accounts.some(a => a.email.toLowerCase() === normalizedEmail)) return strings.errors.accountExists
    setAccounts(c => [...c, { name, email: normalizedEmail, password, lastLogin: now }])
    setUser({ name, email: normalizedEmail, lastLogin: null, remembered: false })
    return ''
  }

  function handleProfileUpdate({ name, currentPassword, newPassword, confirmPassword }) {
    const normalizedEmail = user.email.toLowerCase()
    const existing = accounts.find(a => a.email.toLowerCase() === normalizedEmail)
    if (!existing) return strings.errors.noAccount
    if (!name.trim()) return strings.errors.nameRequired
    if (currentPassword || newPassword || confirmPassword) {
      if (currentPassword !== existing.password) return strings.errors.currentPasswordIncorrect
      if (!newPassword) return strings.errors.enterNewPassword
      if (newPassword !== confirmPassword) return strings.errors.passwordsDoNotMatch
    }
    setAccounts(c => c.map(a => a.email.toLowerCase() === normalizedEmail ? { ...a, name: name.trim(), password: newPassword || a.password } : a))
    setUser(c => ({ ...c, name: name.trim() }))
    return ''
  }

  function handleLogout() { setUser(null) }

  // 🔥 Wrapper autour du save du hook pour normaliser les données
  function handleSaveAnimal(animal) {
    const safeAnimal = {
      id: animal.id || String(Date.now()),
      name: animal.name || 'Unknown',
      species: animal.species || 'Cow',
      status: animal.status || 'active',
      health: animal.health || 'Healthy',
      age: animal.age ?? 1,
      location: animal.location || 'Unknown',
      lastCheck: animal.lastCheck || new Date().toISOString().slice(0, 10),
      notes: animal.notes ?? '',
      image: animal.image || '',
    }
    handleSave(safeAnimal)
  }

  function handleMarkSold(id) {
    const animal = animals.find(a => a.id === id)
    if (animal) handleSave({ ...animal, status: 'sold' })
  }

  function handleMarkCulled(id) {
    const animal = animals.find(a => a.id === id)
    if (animal) handleSave({ ...animal, status: 'culled' })
  }

  function handleReactivate(id) {
    const animal = animals.find(a => a.id === id)
    if (animal) handleSave({ ...animal, status: 'active' })
  }

  const value = {
    user,
    accounts,
    animals,
    language,
    theme,
    strings,
    setLanguage,
    toggleTheme,
    handleLogin,
    handleSignup,
    handleLogout,
    handleProfileUpdate,
    handleSave: handleSaveAnimal,
    handleDelete,
    handleReset,
    handleMarkSold,
    handleMarkCulled,
    handleReactivate,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
