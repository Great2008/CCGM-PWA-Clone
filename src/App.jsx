import React, { lazy, Suspense, useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { useAuth } from './contexts/AuthContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import RouteSEO from './components/RouteSEO'

const Home = lazy(() => import('./pages/Home'))
const Read = lazy(() => import('./pages/Read'))
const About = lazy(() => import('./pages/About'))
const Sermons = lazy(() => import('./pages/Sermons'))
const Events = lazy(() => import('./pages/Events'))
const Studio = lazy(() => import('./pages/Studio'))
const Blog = lazy(() => import('./pages/Blog'))
const Newsletter = lazy(() => import('./pages/Newsletter'))
const Gallery = lazy(() => import('./pages/Gallery'))
const SabbathSchool = lazy(() => import('./pages/SabbathSchool'))
const FindChurch = lazy(() => import('./pages/FindChurch'))
const Timeline = lazy(() => import('./pages/Timeline'))
const PrayerWall = lazy(() => import('./pages/PrayerWall'))
const Contact = lazy(() => import('./pages/Contact'))
const Guidelines = lazy(() => import('./pages/Guidelines'))
const Live = lazy(() => import('./pages/Live'))
const Programme = lazy(() => import('./pages/Programme'))
const Bible = lazy(() => import('./pages/Bible'))
const Hymnal = lazy(() => import('./pages/Hymnal'))
const Devotional = lazy(() => import('./pages/Devotional'))
const Podcast = lazy(() => import('./pages/Podcast'))
const DivineService = lazy(() => import('./pages/DivineService'))
const TenCommandments = lazy(() => import('./pages/TenCommandments'))
const Search = lazy(() => import('./pages/Search'))
const Notifications = lazy(() => import('./pages/Notifications'))
const Profile = lazy(() => import('./pages/Profile'))
const Ticket = lazy(() => import('./pages/Ticket'))
const Verify = lazy(() => import('./pages/Verify'))
const Certificate = lazy(() => import('./pages/Certificate'))
const AdminApp = lazy(() => import('./admin/AdminApp'))
const NotFound = lazy(() => import('./pages/NotFound'))
const PushPrompt = lazy(() => import('./components/PushPrompt'))
const SuspensionNotice = lazy(() => import('./components/SuspensionNotice'))
const DailyVerseBanner = lazy(() => import('./components/DailyVerseBanner'))
const FabMenu = lazy(() => import('./components/FabMenu'))

class AppErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { error: null, info: null } }
  static getDerivedStateFromError(error) { return { error } }
  componentDidCatch(error, info) {
    this.setState({ info })
    console.error('CCG route render failed:', error, info.componentStack)
  }
  render() {
    if (this.state.error) return (
      <div role="alert" style={{minHeight:'60vh',padding:'110px 24px 48px',display:'grid',placeItems:'center',background:'var(--off-white,#f8faf8)',color:'var(--text-dark,#173321)',fontFamily:'system-ui,sans-serif'}}>
        <div style={{maxWidth:620,textAlign:'center',background:'var(--white,#fff)',padding:28,borderRadius:16,boxShadow:'0 8px 32px rgba(0,0,0,.08)'}}>
          <h1 style={{fontSize:23,marginBottom:12}}>This page couldn't load</h1>
          <p style={{lineHeight:1.6,marginBottom:14}}>CCG World encountered an error while displaying this page. The rest of the site is still available.</p>
          <pre style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere',textAlign:'left',fontSize:11,background:'#f1f5f2',padding:12,borderRadius:8,color:'#7f1d1d'}}>{String(this.state.error?.message || this.state.error)}</pre>
          <details style={{marginTop:12,textAlign:'left',fontSize:11,color:'var(--text-dark,#173321)'}}>
            <summary style={{cursor:'pointer',fontWeight:700}}>Technical details (for support)</summary>
            <pre style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere',marginTop:8,fontSize:10}}>{[this.state.error?.stack, this.state.info?.componentStack].filter(Boolean).join('\\n\\nReact component stack:\\n')}</pre>
          </details>
          <button onClick={() => window.location.reload()} style={{marginTop:16,padding:'12px 22px',border:0,borderRadius:24,background:'#166534',color:'#fff',fontWeight:700}}>Reload page</button>
        </div>
      </div>
    )
    return this.props.children
  }
}

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => { if (!hash) window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname, hash])
  return null
}

function PageLoader() {
  return <div style={{minHeight:'60vh',display:'flex',alignItems:'center',justifyContent:'center',paddingTop:66}}><div style={{width:34,height:34,borderRadius:'50%',border:'3px solid rgba(22,101,52,.18)',borderTopColor:'var(--gold,#f59e0b)',animation:'ccg-spin .75s linear infinite'}}/><style>{'@keyframes ccg-spin{to{transform:rotate(360deg)}}'}</style></div>
}

export default function App() {
  const { pathname } = useLocation()
  const { user } = useAuth()
  const [showDeferred, setShowDeferred] = useState(false)
  useEffect(() => { const id = setTimeout(() => setShowDeferred(true), 600); return () => clearTimeout(id) }, [])
  const isAdmin = pathname.startsWith('/admin')
  const isHome = pathname === '/'
  return (
    <>
      <ScrollToTop />
      <RouteSEO />
      {!isAdmin && <Navbar />}
      <main style={{minHeight:isAdmin?'100vh':'calc(100vh - 66px)'}}>
        <AppErrorBoundary>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/read" element={<Read />} />
              <Route path="/about" element={<About />} />
              <Route path="/sermons" element={<Sermons />} />
              <Route path="/events" element={<Events />} />
              <Route path="/studio" element={<Studio />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/newsletter" element={<Newsletter />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/sabbath-school" element={<SabbathSchool />} />
              <Route path="/find-church" element={<FindChurch />} />
              <Route path="/timeline" element={<Timeline />} />
              <Route path="/prayer-wall" element={<PrayerWall />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/guidelines" element={<Guidelines />} />
              <Route path="/live" element={<Live />} />
              <Route path="/programme" element={<Programme />} />
              <Route path="/bible" element={<Bible />} />
              <Route path="/hymnal" element={<Hymnal />} />
              <Route path="/devotional" element={<Devotional />} />
              <Route path="/podcast" element={<Podcast />} />
              <Route path="/divine-service" element={<DivineService />} />
              <Route path="/ten-commandments" element={<TenCommandments />} />
              <Route path="/search" element={<Search />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/ticket" element={<Ticket />} />
              <Route path="/verify" element={<Verify />} />
              <Route path="/certificate" element={<Certificate />} />
              <Route path="/admin/*" element={<AdminApp />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </AppErrorBoundary>
      </main>
      {!isAdmin && !isHome && <Footer />}
      {!isAdmin && showDeferred && <Suspense fallback={null}><PushPrompt user={user}/><SuspensionNotice/><DailyVerseBanner/><FabMenu/></Suspense>}
      <Analytics />
    </>
  )
}
