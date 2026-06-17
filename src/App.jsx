import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import { AppProvider, useApp } from './contexts/AppContext.jsx'
import Layout from './Components/Layout.jsx'
import './App.css'

const AuthPage = lazy(() => import('./Components/AuthPage.jsx'))
const AnimalTracker = lazy(() => import('./Components/AnimalTracker.jsx'))
const AnimalDetailPage = lazy(() => import('./Components/AnimalDetailPage.jsx'))
const AnimalEditPage = lazy(() => import('./Components/AnimalEditPage.jsx'))
const ProfilePage = lazy(() => import('./Components/ProfilePage.jsx'))

function SuspenseWrapper({ children }) {
  return <Suspense fallback={<div className="loading-overlay">Loading...</div>}>{children}</Suspense>
}

function RequireAuth() {
  const { user } = useApp()
  if (!user) return <Navigate to="/auth" replace />
  return <Outlet />
}

function AuthPageWrapper() {
  const { user } = useApp()
  if (user) return <Navigate to="/dashboard" replace />
  return (
    <div className="auth-page-wrapper">
      <Suspense fallback={<div className="loading-overlay">Loading...</div>}>
        <AuthPage />
      </Suspense>
    </div>
  )
}

function LayoutWrapper() {
  return (
    <Suspense fallback={<div className="loading-overlay">Loading...</div>}>
      <Layout />
    </Suspense>
  )
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public: Auth page */}
          <Route path="/auth" element={<AuthPageWrapper />} />

          {/* Protected routes with Layout */}
          <Route element={<RequireAuth />}>
            <Route element={<LayoutWrapper />}>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<SuspenseWrapper><AnimalTracker /></SuspenseWrapper>} />
              <Route path="/animals/new" element={<SuspenseWrapper><AnimalEditPage /></SuspenseWrapper>} />
              <Route path="/animals/:id" element={<SuspenseWrapper><AnimalDetailPage /></SuspenseWrapper>} />
              <Route path="/animals/:id/edit" element={<SuspenseWrapper><AnimalEditPage /></SuspenseWrapper>} />
              <Route path="/profile" element={<SuspenseWrapper><ProfilePage /></SuspenseWrapper>} />
            </Route>
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/auth" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}
