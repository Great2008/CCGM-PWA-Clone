/**
 * useContent.js
 * Reads site content from Supabase site_settings table.
 * Falls back to localStorage cache when offline.
 */
import { useState, useEffect } from 'react'
import supabase from '../lib/supabase'
import { getSiteSetting } from '../lib/siteSettings'

export const DEFAULTS = {
  homepage: {
    hero: {
      title: 'Welcome to CCG World',
      subtitle: 'A community rooted in faith, love, and the Word of God. Join us as we worship, grow, and serve together.',
      ctaText: 'Join Us This Saturday',
      ctaLink: '/events',
      msgs: {},
      dayMessages: {},
      themeImage: '',
      themeNightImage: '',
    },
    announcement: { show: false, text: '' },
    serviceTimes: [
      { day: 'Sunday', name: 'Meetings of Different Bodies', time: '', icon: '🤝' },
      { day: 'Monday', name: "Children's Prayer", time: '', icon: '🙏' },
      { day: 'Tuesday', name: 'Bible Study', time: '', icon: '📖' },
      { day: 'Wednesday', name: 'Midweek Service', time: '', icon: '⛪' },
      { day: 'Thursday', name: 'Deliverance Service', time: '', icon: '🔥' },
      { day: 'Friday', name: 'Sabbath Preparation', time: '', icon: '✨' },
      { day: 'Saturday', name: 'Divine Service', time: '', icon: '🌟' },
    ],
    stats: [
      { label: 'Years of Ministry', value: '25+' },
      { label: 'Active Members', value: '10000+' },
      { label: 'Weekly Services', value: '7' },
      { label: 'Countries Reached', value: '12+' },
    ],
    contact: { address: '', phone: '', email: 'ccgmworldwide@gmail.com', mapUrl: '' },
  },
}

const CACHE = 'ccgworld_setting_'

async function fetchSetting(key, fallback) {
  const cacheKey = CACHE + key
  try {
    const value = await getSiteSetting(key)
    if (!value) throw new Error('not found')
    try { localStorage.setItem(cacheKey, JSON.stringify(value)) } catch {}
    return value
  } catch {
    try { const c = localStorage.getItem(cacheKey); if (c) return JSON.parse(c) } catch {}
    return fallback
  }
}

export function useHomepageContent() {
  const [data, setData] = useState(DEFAULTS.homepage)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    fetchSetting('homepage', DEFAULTS.homepage).then(d => {
      if (!active) return
      const safe = d && typeof d === 'object' ? d : {}
      setData(prev => ({
        ...prev,
        ...safe,
        hero: { ...DEFAULTS.homepage.hero, ...(prev.hero || {}), ...(safe.hero || {}) },
        announcement: { ...DEFAULTS.homepage.announcement, ...(prev.announcement || {}), ...(safe.announcement || {}) },
        contact: { ...DEFAULTS.homepage.contact, ...(prev.contact || {}), ...(safe.contact || {}) },
        serviceTimes: Array.isArray(safe.serviceTimes) ? safe.serviceTimes : prev.serviceTimes,
        stats: Array.isArray(safe.stats) ? safe.stats : prev.stats,
      }))
      setLoading(false)
    })
    return () => { active = false }
  }, [])

  return { data, loading }
}

export function useSermonsContent() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    let active = true
    supabase.from('sermons').select('*').eq('published', true).order('date', { ascending: false })
      .then(({ data: d }) => { if (active) { setData(d || []); setLoading(false) } })
      .catch(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])
  return { data, loading }
}

export function useEventsContent() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    let active = true
    supabase.from('events').select('*').eq('published', true).order('date', { ascending: true })
      .then(({ data: d }) => { if (active) { setData(d || []); setLoading(false) } })
      .catch(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])
  return { data, loading }
}

export function useBlogContent() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    let active = true
    supabase.from('posts').select('*').eq('published', true).order('date', { ascending: false })
      .then(({ data: d }) => { if (active) { setData(d || []); setLoading(false) } })
      .catch(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])
  return { data, loading }
}

export function useGalleryContent() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    let active = true
    supabase.from('gallery').select('*').order('created_at', { ascending: false })
      .then(({ data: d }) => { if (active) { setData(d || []); setLoading(false) } })
      .catch(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])
  return { data, loading }
}
