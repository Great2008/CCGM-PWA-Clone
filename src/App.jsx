import { lazy, Suspense, useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { useAuth } from './contexts/AuthContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import RouteSEO from './components/RouteSEO'

// ==========================================
// LAZY-LOADED PAGES
// ==========================================
const Home             = lazy(() => import('./pages/Home'))
const About            = lazy(() => import('./pages/About'))
const Sermons          = lazy(() => import('./pages/Sermons'))
const Events           = lazy(() => import('./pages/Events'))
const Studio           = lazy(() => import('./pages/Studio'))
const Blog             = lazy(() => import('./pages/Blog'))
const Newsletter       = lazy(() => import('./pages/Newsletter'))
const Gallery          = lazy(() => import('./pages/Gallery'))
const SabbathSchool    = lazy(() => import('./pages/SabbathSchool'))
const FindChurch       = lazy(() => import('./pages/FindChurch'))
const Timeline         = lazy(() => import('./pages/Timeline'))
const PrayerWall       = lazy(() => import('./pages/PrayerWall'))
const Contact          = lazy(() => import('./pages/Contact'))
const Guidelines       = lazy(() => import('./pages/Guidelines'))
const Live             = lazy(() => import('./pages/Live'))
const Programme        = lazy(() => import('./pages/Programme'))
const Bible            = lazy(() => import('./pages/Bible'))
const Hymnal           = lazy(() => import('./pages/Hymnal'))
const Devotional       = lazy(() => import('./pages/Devotional'))
const Podcast          = lazy(() => import('./pages/Podcast'))
const DivineService    = lazy(() => import('./pages/DivineService'))
const TenCommandments  = lazy(() => import('./pages/TenCommandments'))
const Search           = lazy(() => import('./pages/Search'))
const Notifications    = lazy(() => import('./pages/Notifications'))
const Profile          = lazy(() => import('./pages/Profile'))
const Ticket           = lazy(() => import('./pages/Ticket'))
const Verify           = lazy(() => import('./pages/Verify'))
const Certificate      = lazy(() => import('./pages/Certificate'))
const AdminApp         = lazy(() => import('./admin/AdminApp'))
const NotFound         = lazy(() => import('./pages/NotFound'))

// ==========================================
// DEFERRED GLOBAL OVERLAYS
// ==========================================
const PushPrompt       = lazy(() => import('./components/PushPrompt'))
const SuspensionNotice = lazy(() => import('./components/SuspensionNotice'))
const DailyVerseBanner = lazy(() => import('./components/DailyVerseBanner'))
const FabMenu          = lazy(() => import('./components/FabMenu'))

/**
 * ScrollToTop — smoothly resets scroll position on route change
 * unless a URL hash anchor (e.g. #subscribe) is present.
 */
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) return
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

/**
 * PageLoader — minimal, theme-aware fallback while lazy routes load.
 */
function PageLoader() {
  return (
    <div
      style={{
        minHeight: '60vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        paddingTop: 66,
      }}
    >
      <div
        style={{
          width: 34,
          height: 34,
          borderRadius: '50%',
          border: '3px solid rgba(22,101,52,0.18)',
          borderTopColor: 'var(--gold, #f59e0b)',
          animation: 'ccg-spin 0.75s linear infinite',
        }}
      />
      <style>{`@keyframes ccg-spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const { user } = useAuth()
  const [showDeferred, setShowDeferred] = useState(false)

  // Mount deferred global overlays slightly after initial paint
  useEffect(() => {
    const id = setTimeout(() => setShowDeferred(true), 600)
    return () => clearTimeout(id)
  }, [])

  const isAdmin = pathname.startsWith('/admin')
  const isHome = pathname === '/'

  return (
    <>
      <ScrollToTop />
      <RouteSEO />

      {!isAdmin && <Navbar />}

      <main style={{ minHeight: isAdmin ? '100vh' : 'calc(100vh - 66px)' }}>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/"                 element={<Home />} />
            <Route path="/about"            element={<About />} />
            <Route path="/sermons"          element={<Sermons />} />
            <Route path="/events"           element={<Events />} />
            <Route path="/studio"           element={<Studio />} />
            <Route path="/blog"             element={<Blog />} />
            <Route path="/newsletter"       element={<Newsletter />} />
            <Route path="/gallery"          element={<Gallery />} />
            <Route path="/sabbath-school"   element={<SabbathSchool />} />
            <Route path="/find-church"      element={<FindChurch />} />
            <Route path="/timeline"         element={<Timeline />} />
            <Route path="/prayer-wall"      element={<PrayerWall />} />
            <Route path="/contact"          element={<Contact />} />
            <Route path="/guidelines"       element={<Guidelines />} />
            <Route path="/live"             element={<Live />} />
            <Route path="/programme"        element={<Programme />} />
            <Route path="/bible"            element={<Bible />} />
            <Route path="/hymnal"           element={<Hymnal />} />
            <Route path="/devotional"       element={<Devotional />} />
            <Route path="/podcast"          element={<Podcast />} />
            <Route path="/divine-service"   element={<DivineService />} />
            <Route path="/ten-commandments" element={<TenCommandments />} />
            <Route path="/search"           element={<Search />} />
            <Route path="/notifications"    element={<Notifications />} />
            <Route path="/profile"          element={<Profile />} />
            <Route path="/ticket"           element={<Ticket />} />
            <Route path="/verify"           element={<Verify />} />
            <Route path="/certificate"      element={<Certificate />} />
            <Route path="/admin/*"          element={<AdminApp />} />
            <Route path="*"                 element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      {!isAdmin && !isHome && <Footer />}

      {!isAdmin && showDeferred && (
        <Suspense fallback={null}>
          <PushPrompt user={user} />
          <SuspensionNotice />
          <DailyVerseBanner />
          <FabMenu />
        </Suspense>
      )}

      <Analytics />
    </>
  )
}