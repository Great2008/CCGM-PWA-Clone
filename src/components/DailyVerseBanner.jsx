import { useState, useEffect } from 'react'
import { BookOpen, X, Share2, Check } from 'lucide-react'
import { getSiteSetting } from '../lib/siteSettings'

const BG_COLORS = [
  { label:'Deep Green', value:'linear-gradient(135deg,#0a2612,#166534)' },
  { label:'Gold Amber', value:'linear-gradient(135deg,#92400e,#d97706)' },
  { label:'Royal Blue', value:'linear-gradient(135deg,#1e3a5f,#2563eb)' },
  { label:'Deep Purple', value:'linear-gradient(135deg,#3b0764,#7c3aed)' },
  { label:'Crimson', value:'linear-gradient(135deg,#7f1d1d,#dc2626)' },
  { label:'Teal', value:'linear-gradient(135deg,#0f3460,#0d9488)' },
]
const DEFAULT_BG = BG_COLORS[0].value

const STORAGE_KEY = 'ccgm-verse-dismissed'
const API_CACHE_KEY = 'ccgm-verse-api-cache'

const FALLBACK_VERSE = {
  reference: 'John 3:16',
  text: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.',
  reflection: 'True love is measured not by what we keep, but by what we give. Today, carry the grace you have received into every conversation.',
}

export default function DailyVerseBanner() {
  const [verse, setVerse]         = useState(null)
  const [expanded, setExpanded]   = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const [copied, setCopied]       = useState(false)
  const [loading, setLoading]     = useState(true)

  const todayKey = new Date().toISOString().slice(0, 10)
  const todayLabel = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0]

    try {
      if (localStorage.getItem(STORAGE_KEY) === today) {
        setDismissed(true)
        setLoading(false)
        return
      }
    } catch (_) {}

    let cancelled = false

    async function fetchApiVerse() {
      // OurManna's verse changes daily. Reuse today's cached response.
      try {
        const cached = JSON.parse(localStorage.getItem(API_CACHE_KEY) || 'null')
        if (cached?.date === today && cached?.text && cached?.reference) {
          return { text: cached.text, reference: cached.reference }
        }
      } catch (_) {}

      try {
        const response = await fetch('https://beta.ourmanna.com/api/v1/get/?format=json')
        if (!response.ok) throw new Error('OurManna API request failed')
        const payload = await response.json()
        const text = payload?.verse?.details?.text?.trim()
        const reference = payload?.verse?.details?.reference?.trim()

        if (text && reference) {
          try {
            localStorage.setItem(API_CACHE_KEY, JSON.stringify({ date: today, text, reference }))
          } catch (_) {}
          return { text, reference }
        }
      } catch (_) {}

      return {
        text: FALLBACK_VERSE.text,
        reference: FALLBACK_VERSE.reference,
      }
    }

    async function loadVerse() {
      try {
        // 1. Admin-selected verse takes priority when its override date is today.
        const override = await getSiteSetting('daily_verse')
        if (cancelled) return

        if (override?.reference && override?.text && override?.override_date === today) {
          setVerse({
            text: override.text,
            reference: override.reference,
            reflection: override.reflection || '',
            bg: override.bg_color || DEFAULT_BG,
            source: 'admin',
          })
          setLoading(false)
          return
        }

        // 2. Otherwise fetch today's verse from OurManna, using the date cache.
        const apiVerse = await fetchApiVerse()
        if (cancelled) return
        setVerse({
          text: apiVerse.text,
          reference: apiVerse.reference,
          reflection: '',
          bg: override?.bg_color || DEFAULT_BG,
          source: 'api',
        })
      } catch (_) {
        if (!cancelled) {
          setVerse({
            ...FALLBACK_VERSE,
            bg: DEFAULT_BG,
            source: 'fallback',
          })
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    loadVerse()
    return () => { cancelled = true }
  }, [todayKey])

  const handleDismiss = (e) => {
    e?.stopPropagation()
    setExpanded(false)
    setDismissed(true)
    try { localStorage.setItem(STORAGE_KEY, todayKey) } catch {}
  }

  const handleShare = () => {
    if (!verse) return
    const payload = `"${verse.text}" — ${verse.reference} (CCG World)`
    navigator.clipboard?.writeText(payload).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading || dismissed || !verse) return null

  return (
    <div className="ccg-daily-verse-wrap">
      {!expanded ? (
        <div
          onClick={() => setExpanded(true)}
          role="button"
          tabIndex={0}
          onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && setExpanded(true)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 14px',
            borderRadius: 999,
            background: 'linear-gradient(135deg, var(--brand-deep, #0a2612), var(--brand-mid, #166534))',
            color: 'white',
            boxShadow: '0 10px 28px rgba(0,0,0,0.28)',
            border: '1px solid rgba(245,158,11,0.35)',
            cursor: 'pointer',
            width: '100%',
            maxWidth: 'none',
            transition: 'transform 0.15s',
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.015)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          <BookOpen size={17} style={{ color: 'var(--gold, #f59e0b)', flexShrink: 0 }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '0.6rem', fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#fcd34d' }}>
              Daily Verse
            </div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {verse.reference} — Tap to reflect
            </div>
          </div>
          <button
            onClick={handleDismiss}
            aria-label="Dismiss daily verse"
            style={{
              width: 26,
              height: 26,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.14)',
              border: 'none',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <X size={14} />
          </button>
        </div>
      ) : (
        <div
          style={{
            width: '100%',
            maxWidth: 'none',
            borderRadius: 22,
            background: 'linear-gradient(155deg, var(--brand-deep, #0a2612), #14532d)',
            color: 'white',
            padding: 20,
            boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
            border: '1px solid rgba(245,158,11,0.35)',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '0.62rem', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#fcd34d' }}>
                Daily Verse
              </div>
              <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.68)' }}>{todayLabel}</div>
            </div>
            <button
              onClick={() => setExpanded(false)}
              aria-label="Collapse daily verse"
              style={{
                width: 30,
                height: 30,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.14)',
                border: 'none',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={16} />
            </button>
          </div>

          <p style={{ margin: 0, fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.05rem', lineHeight: 1.55 }}>
            “{verse.text}”
          </p>
          <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#fcd34d' }}>
            — {verse.reference}
          </div>

          {verse.reflection && (
            <div
              style={{
                background: 'rgba(255,255,255,0.09)',
                borderRadius: 12,
                padding: '10px 12px',
                fontSize: '0.78rem',
                lineHeight: 1.5,
                color: 'rgba(255,255,255,0.88)',
                borderLeft: '3px solid var(--gold, #f59e0b)',
              }}
            >
              {verse.reflection}
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingTop: 2 }}>
            <button
              onClick={handleShare}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '8px 16px',
                borderRadius: 999,
                background: 'var(--gold, #f59e0b)',
                color: 'var(--brand-deep, #0a2612)',
                border: 'none',
                fontWeight: 800,
                fontSize: '0.76rem',
                cursor: 'pointer',
                fontFamily: 'var(--font-body)',
              }}
            >
              {copied ? <Check size={14} /> : <Share2 size={14} />}
              {copied ? 'Copied!' : 'Share Verse'}
            </button>
            <button
              onClick={handleDismiss}
              style={{
                padding: '8px 14px',
                borderRadius: 999,
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.22)',
                color: 'rgba(255,255,255,0.78)',
                fontSize: '0.76rem',
                cursor: 'pointer',
                fontFamily: 'var(--font-body)',
              }}
            >
              Dismiss today
            </button>
          </div>
        </div>
      )}

      <style>{`
        .ccg-daily-verse-wrap {
          position: fixed;
          left: 0;
          right: 0;
          bottom: 18px;
          z-index: 990;
          padding: 0 16px;
          display: flex;
          justify-content: center;
          pointer-events: none;
        }
        .ccg-daily-verse-wrap > * {
          pointer-events: auto;
        }
        @media (max-width: 960px) {
          .ccg-daily-verse-wrap {
            bottom: 76px;
            padding-right: 16px;
          }
        }
      `}</style>
    </div>
  )
}

export { BG_COLORS, DEFAULT_BG }
