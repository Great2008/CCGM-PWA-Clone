import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Radio, HeartHandshake, Sunrise, Music, BookOpen, Plus } from 'lucide-react'

const FAB_ACTIONS = [
  { to: '/live',        Icon: Radio,          label: 'Watch Live',     color: '#ef4444' },
  { to: '/prayer-wall', Icon: HeartHandshake, label: 'Prayer Request', color: '#f59e0b' },
  { to: '/devotional',  Icon: Sunrise,        label: 'Daily Word',     color: '#16a34a' },
  { to: '/hymnal',      Icon: Music,          label: 'Hymnal',         color: '#166534' },
  { to: '/bible',       Icon: BookOpen,       label: 'Open Bible',     color: '#0a2612' },
]

export default function FabMenu() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  // Close menu on route change
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 990,
            background: 'rgba(0,0,0,0.32)',
            backdropFilter: 'blur(2px)',
          }}
        />
      )}

      {/* Floating container — sits above mobile bottom bar */}
      <div className="ccg-fab-container">
        {open && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10, marginBottom: 4 }}>
            {FAB_ACTIONS.map(({ to, Icon, label, color }) => (
              <button
                key={to}
                onClick={() => {
                  setOpen(false)
                  navigate(to)
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '9px 14px',
                  borderRadius: 999,
                  background: 'var(--white, white)',
                  color: 'var(--text-dark, #052e10)',
                  border: '1px solid rgba(0,0,0,0.08)',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'transform 0.15s',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.04)')}
                onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
              >
                <span>{label}</span>
                <Icon size={17} style={{ color, flexShrink: 0 }} />
              </button>
            ))}
          </div>
        )}

        {/* Primary gold FAB button */}
        <button
          onClick={() => setOpen(o => !o)}
          aria-label={open ? 'Close quick actions' : 'Open quick actions'}
          style={{
            width: 54,
            height: 54,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--gold), #d97706)',
            color: 'var(--brand-deep)',
            border: '2px solid rgba(255,255,255,0.35)',
            boxShadow: '0 8px 28px rgba(245,158,11,0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            transform: open ? 'rotate(45deg)' : 'rotate(0deg)',
            lineHeight: 1,
          }}
        >
          <Plus size={26} strokeWidth={2.5} />
        </button>
      </div>

      <style>{`
        .ccg-fab-container {
          position: fixed;
          right: 16px;
          bottom: 92px;
          z-index: 995;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 8px;
        }
        @media (max-width: 960px) {
          .ccg-fab-container {
            bottom: 142px;
          }
        }
      `}</style>
    </>
  )
}