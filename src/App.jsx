import React, { Suspense, lazy, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAppStore } from './store/appStore'

// Layouts
import PublicLayout from './layouts/PublicLayout'
import DashboardLayout from './layouts/DashboardLayout'
import ProtectedRoute from './components/ui/ProtectedRoute'

// Public pages (lazy loaded)
const HomePage     = lazy(() => import('./pages/public/HomePage'))
const AboutPage    = lazy(() => import('./pages/public/AboutPage'))
const PricingPage  = lazy(() => import('./pages/public/PricingPage'))
const FAQPage      = lazy(() => import('./pages/public/FAQPage'))
const ContactPage  = lazy(() => import('./pages/public/ContactPage'))
const LoginPage    = lazy(() => import('./pages/public/LoginPage'))

// Dashboard pages (lazy loaded)
const OverviewPage    = lazy(() => import('./pages/dashboard/OverviewPage'))
const ChallengesPage  = lazy(() => import('./pages/dashboard/ChallengesPage'))
const AccountsPage    = lazy(() => import('./pages/dashboard/AccountsPage'))
const TradesPage      = lazy(() => import('./pages/dashboard/TradesPage'))
const AnalyticsPage   = lazy(() => import('./pages/dashboard/AnalyticsPage'))
const BillingPage     = lazy(() => import('./pages/dashboard/BillingPage'))
const ProfilePage     = lazy(() => import('./pages/dashboard/ProfilePage'))
const SettingsPage    = lazy(() => import('./pages/dashboard/SettingsPage'))
const NotFoundPage    = lazy(() => import('./pages/NotFoundPage'))

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-2 border-brand-500/20 border-t-brand-500 rounded-full animate-spin" />
        <p className="text-sm text-slate-500 dark:text-slate-400 font-display">Loading...</p>
      </div>
    </div>
  )
}

export default function App() {
  const initTheme = useAppStore((s) => s.initTheme)

  useEffect(() => {
    initTheme()
  }, [initTheme])

  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Login – standalone */}
          <Route path="/login" element={<LoginPage />} />

          {/* Public site */}
          <Route element={<PublicLayout />}>
            <Route path="/"        element={<HomePage />} />
            <Route path="/about"   element={<AboutPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/faq"     element={<FAQPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Route>

          {/* Dashboard – protected */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index             element={<OverviewPage />} />
            <Route path="challenges" element={<ChallengesPage />} />
            <Route path="accounts"   element={<AccountsPage />} />
            <Route path="trades"     element={<TradesPage />} />
            <Route path="analytics"  element={<AnalyticsPage />} />
            <Route path="billing"    element={<BillingPage />} />
            <Route path="profile"    element={<ProfilePage />} />
            <Route path="settings"   element={<SettingsPage />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
