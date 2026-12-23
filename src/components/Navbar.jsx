// ... existing code ...
export default function Navbar() {
  const [scrolled, setScrolled]       = useState(false)
  const [menuOpen, setMenuOpen]       = useState(false)
  const [offlineOpen, setOfflineOpen] = useState(false)
  const [isLive, setIsLive]           = useState(false)
  const [unread, setUnread]           = useState(0)
  const [activeProg, setActiveProg]   = useState(false)
  const { pathname } = useLocation()
  const { user, profile, signOut } = useAuth()
  const { dark, toggle: toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQ, setSearchQ]       = useState('')
  const [langOpen, setLangOpen]     = useState(false)

  // ... existing code ...
  useEffect(() => { setMenuOpen(false); setOfflineOpen(false); setLangOpen(false); setSearchOpen(false) }, [pathname])

  // ... existing code ...
          {/* Desktop nav */}
          <div className="desktop-nav" style={{display:'flex',alignItems:'center',gap:2}}>
            {/* ... existing code ... */}
          </div>

          {/* Hamburger */}
          {/* ... existing code ... */}
        </div>
      </nav>

      {/* Desktop Search Overlay */}
      {searchOpen && (
        <div
          onClick={() => setSearchOpen(false)}
          style={{
            position:'fixed', inset:0, zIndex:1100,
            background:'rgba(0,0,0,0.45)', backdropFilter:'blur(3px)',
            display:'flex', alignItems:'flex-start', justifyContent:'center',
            paddingTop:84, paddingLeft:16, paddingRight:16,
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              width:'100%', maxWidth:520,
              background:'var(--white, white)',
              borderRadius:16, padding:16,
              boxShadow:'0 16px 48px rgba(0,0,0,0.28)',
              border:'1px solid rgba(0,0,0,0.08)',
            }}
          >
            <div style={{ display:'flex', gap:8, alignItems:'center' }}>
              <input
                autoFocus
                value={searchQ}
                onChange={e => setSearchQ(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Escape') setSearchOpen(false)
                  if (e.key === 'Enter' && searchQ.trim()) {
                    navigate('/search?q=' + encodeURIComponent(searchQ.trim()))
                    setSearchOpen(false)
                    setSearchQ('')
                  }
                }}
                placeholder="🔍 Search sermons, Bible, hymns, events…"
                style={{
                  flex:1, background:'var(--off-white, #f8faf8)',
                  border:'1.5px solid #e2e8f0', borderRadius:10,
                  padding:'10px 14px', color:'var(--text-dark, #052e10)',
                  fontFamily:'var(--font-body)', fontSize:'0.92rem', outline:'none',
                }}
              />
              <button
                onClick={() => {
                  if (searchQ.trim()) {
                    navigate('/search?q=' + encodeURIComponent(searchQ.trim()))
                    setSearchOpen(false)
                    setSearchQ('')
                  }
                }}
                style={{
                  background:'var(--gold)', color:'var(--brand-deep)',
                  border:'none', borderRadius:10, padding:'10px 16px',
                  fontWeight:800, cursor:'pointer', fontSize:'0.85rem',
                  fontFamily:'var(--font-body)', flexShrink:0,
                }}
              >Go</button>
              <button
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                style={{
                  background:'transparent', border:'none', cursor:'pointer',
                  fontSize:'1.1rem', color:'var(--text-light)', padding:'6px 8px',
                }}
              >✕</button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile overlay */}
      {/* ... existing code ... */}

      {/* Mobile drawer */}
      {/* ... existing code ... */}

      {/* Mobile Bottom Navigation Bar (5 Native Tabs) */}
      <nav className="mobile-bottom-nav" aria-label="Mobile quick navigation">
        {[
          { to:'/',         icon:'🏠', label:'Home' },
          { to:'/bible',    icon:'📖', label:'Read' },
          { to:'/sermons',  icon:'📒', label:'Watch' },
          { to:'/timeline', icon:'🌐', label:'Community' },
        ].map(({ to, icon, label }) => {
          const active = pathname === to
          return (
            <Link
              key={to}
              to={to}
              className="mobile-bottom-item"
              style={{
                color: active ? (dark ? 'var(--gold)' : 'var(--brand-mid)') : 'var(--text-light)',
                fontWeight: active ? 800 : 500,
              }}
            >
              <span style={{ fontSize:'1.2rem', lineHeight:1 }}>{icon}</span>
              <span style={{ fontSize:'0.65rem', letterSpacing:'0.02em' }}>{label}</span>
            </Link>
          )
        })}
        <button
          onClick={() => setMenuOpen(true)}
          className="mobile-bottom-item"
          style={{
            color: menuOpen ? (dark ? 'var(--gold)' : 'var(--brand-mid)') : 'var(--text-light)',
            fontWeight: menuOpen ? 800 : 500,
            background:'none', border:'none', cursor:'pointer', fontFamily:'var(--font-body)',
          }}
        >
          <span style={{ fontSize:'1.2rem', lineHeight:1 }}>☰</span>
          <span style={{ fontSize:'0.65rem', letterSpacing:'0.02em' }}>More</span>
        </button>
      </nav>

      <style>{`
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0.3}}
        .mobile-bottom-nav {
          display: none;
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 998;
          height: 62px;
          background: var(--white, white);
          border-top: 1px solid rgba(0,0,0,0.08);
          box-shadow: 0 -4px 20px rgba(0,0,0,0.08);
          grid-template-columns: repeat(5, 1fr);
          align-items: center;
          padding-bottom: env(safe-area-inset-bottom, 0px);
        }
        [data-theme="dark"] .mobile-bottom-nav {
          background: rgba(10,38,18,0.96);
          border-top-color: rgba(255,255,255,0.1);
        }
        .mobile-bottom-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 3px;
          text-decoration: none;
          height: 100%;
          transition: color 0.15s;
        }
        @media(max-width:960px){
          .desktop-nav{display:none!important;}
          .hamburger{display:flex!important;}
          .mobile-bottom-nav{display:grid!important;}
          body{padding-bottom:62px;}
        }
        @media(min-width:961px){
          .hamburger{display:none!important;}
          .mobile-bottom-nav{display:none!important;}
        }
      `}</style>
    </>
  )
}