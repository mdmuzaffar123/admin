import { useState, useRef, useEffect } from 'react'
import { Bell, RefreshCw, UserPlus, CalendarCheck, AlertCircle, Star, X, Menu } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import useAuthStore from '../../store/authStore'

const META = {
  '/':              { title: 'Dashboard',     sub: 'Platform overview and key metrics' },
  '/workers':       { title: 'Workers',       sub: 'Manage and verify service professionals' },
  '/users':         { title: 'Users',         sub: 'View and manage registered customers' },
  '/bookings':      { title: 'Bookings',      sub: 'Track all service booking activity' },
  '/payments':      { title: 'Payments',      sub: 'Transactions, commissions and payouts' },
  '/reviews':       { title: 'Reviews',       sub: 'Moderate customer ratings and feedback' },
  '/analytics':     { title: 'Analytics',     sub: 'Growth trends and performance data' },
  '/notifications': { title: 'Notifications', sub: 'Broadcast messages to users and workers' },
  '/settings':      { title: 'Settings',      sub: 'Platform configuration and services' },
}

const INIT_NOTIFS = [
  { id: 'a1', icon: UserPlus,      iconBg: '#F5F3FF', iconColor: '#5B2EFF', title: 'New worker registered',     body: 'Deepak Mishra applied as Electrician and needs KYC verification.', time: '2 min ago',  read: false },
  { id: 'a2', icon: CalendarCheck, iconBg: '#ECFDF5', iconColor: '#059669', title: 'Booking #FX-3843 placed',  body: 'Neha Gupta booked a Plumber for today at 3:00 PM.',                time: '8 min ago',  read: false },
  { id: 'a3', icon: AlertCircle,   iconBg: '#FFFBEB', iconColor: '#D97706', title: '3 workers pending review', body: 'Workers are awaiting document verification before going live.',    time: '30 min ago', read: false },
  { id: 'a4', icon: Star,          iconBg: '#FFF7ED', iconColor: '#EA580C', title: 'New 1-star review',        body: 'Suresh Patel left a negative review on Pawan Singh\'s service.',  time: '1 hr ago',   read: false },
]

export default function Header({ isMobile = false, onMenuClick = () => {} }) {
  const { pathname } = useLocation()
  const { user }     = useAuthStore()
  const { title = 'Fixora Admin', sub = '' } = META[pathname] || {}

  const [open, setOpen]     = useState(false)
  const [notifs, setNotifs] = useState(INIT_NOTIFS)
  const dropRef             = useRef(null)

  const unreadCount = notifs.filter((n) => !n.read).length

  const openDropdown = () => {
    setOpen((v) => !v)
    if (!open) setNotifs((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const dismiss  = (id, e) => { e.stopPropagation(); setNotifs((prev) => prev.filter((n) => n.id !== id)) }
  const clearAll = () => setNotifs([])

  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setOpen(false)
    }
    if (open) document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  return (
    <header style={{
      height: isMobile ? 56 : 68,
      background: '#fff',
      borderBottom: '1px solid #E5E7EB',
      display: 'flex',
      alignItems: 'center',
      padding: isMobile ? '0 14px' : '0 32px',
      gap: 12,
      flexShrink: 0,
      position: 'sticky',
      top: 0,
      zIndex: 40,
    }}>

      {/* Hamburger (mobile only) */}
      {isMobile && (
        <button
          onClick={onMenuClick}
          style={{ width: 36, height: 36, borderRadius: 9, background: '#F9FAFB', border: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#374151', flexShrink: 0 }}
        >
          <Menu size={18} />
        </button>
      )}

      {/* Title */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <h1 style={{ fontSize: isMobile ? 16 : 22, fontWeight: 800, color: '#111827', lineHeight: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{title}</h1>
        {!isMobile && sub && <p style={{ fontSize: 13, color: '#9CA3AF', marginTop: 4, lineHeight: 1 }}>{sub}</p>}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? 6 : 8 }}>
        {/* Refresh — hide on small mobile */}
        {!isMobile && (
          <button
            onClick={() => window.location.reload()}
            title="Refresh"
            style={{ width: 38, height: 38, borderRadius: 10, background: 'transparent', border: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#6B7280' }}
            onMouseEnter={e => e.currentTarget.style.background = '#F9FAFB'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <RefreshCw size={15} />
          </button>
        )}

        {/* Bell + dropdown */}
        <div ref={dropRef} style={{ position: 'relative' }}>
          <button
            onClick={openDropdown}
            style={{ width: isMobile ? 34 : 38, height: isMobile ? 34 : 38, borderRadius: 10, background: open ? '#F5F3FF' : 'transparent', border: open ? '1px solid #DDD6FE' : '1px solid #E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: open ? '#5B2EFF' : '#6B7280' }}
          >
            <Bell size={15} />
          </button>
          {unreadCount > 0 && (
            <span style={{ position: 'absolute', top: 7, right: 7, width: 8, height: 8, borderRadius: '50%', background: '#5B2EFF', border: '2px solid #fff', pointerEvents: 'none' }} />
          )}

          {open && (
            <div style={{ position: 'absolute', top: 'calc(100% + 10px)', right: 0, width: isMobile ? 'calc(100vw - 28px)' : 360, maxWidth: 360, background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', boxShadow: '0 12px 40px rgba(0,0,0,0.14)', zIndex: 50, overflow: 'hidden' }}>
              <div style={{ padding: '16px 18px 12px', borderBottom: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <p style={{ fontSize: 15, fontWeight: 700, color: '#111827' }}>Notifications</p>
                  {notifs.length > 0 && <span style={{ fontSize: 12, fontWeight: 700, color: '#5B2EFF', background: '#F5F3FF', padding: '2px 8px', borderRadius: 20 }}>{notifs.length}</span>}
                </div>
                {notifs.length > 0 && (
                  <button onClick={clearAll} style={{ fontSize: 13, fontWeight: 600, color: '#9CA3AF', background: 'none', border: 'none', cursor: 'pointer' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#DC2626'}
                    onMouseLeave={e => e.currentTarget.style.color = '#9CA3AF'}
                  >Clear all</button>
                )}
              </div>
              {notifs.length === 0 ? (
                <div style={{ padding: '40px 20px', textAlign: 'center' }}>
                  <div style={{ width: 48, height: 48, borderRadius: 14, background: '#F9FAFB', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                    <Bell size={20} style={{ color: '#D1D5DB' }} />
                  </div>
                  <p style={{ fontSize: 15, fontWeight: 600, color: '#374151' }}>No notifications</p>
                  <p style={{ fontSize: 13, color: '#9CA3AF', marginTop: 4 }}>You're all caught up!</p>
                </div>
              ) : (
                <div style={{ maxHeight: 340, overflowY: 'auto' }}>
                  {notifs.map((n, i) => {
                    const Icon = n.icon
                    return (
                      <div key={n.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '13px 18px', borderBottom: i < notifs.length - 1 ? '1px solid #F9FAFB' : 'none', background: '#fff', cursor: 'default' }}
                        onMouseEnter={e => e.currentTarget.style.background = '#FAFAFA'}
                        onMouseLeave={e => e.currentTarget.style.background = '#fff'}
                      >
                        <div style={{ width: 36, height: 36, borderRadius: 10, background: n.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <Icon size={15} style={{ color: n.iconColor }} />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <p style={{ fontSize: 13, fontWeight: 700, color: '#111827', lineHeight: 1.3 }}>{n.title}</p>
                          <p style={{ fontSize: 12, color: '#6B7280', marginTop: 3, lineHeight: 1.5 }}>{n.body}</p>
                          <p style={{ fontSize: 11, color: '#9CA3AF', marginTop: 5 }}>{n.time}</p>
                        </div>
                        <button onClick={(e) => dismiss(n.id, e)} style={{ width: 22, height: 22, borderRadius: 5, background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#D1D5DB', flexShrink: 0 }}
                          onMouseEnter={e => { e.currentTarget.style.background = '#FEF2F2'; e.currentTarget.style.color = '#DC2626' }}
                          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#D1D5DB' }}
                        ><X size={11} /></button>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* User chip */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: isMobile ? 2 : 8, paddingLeft: isMobile ? 6 : 16, borderLeft: '1px solid #E5E7EB' }}>
          <div style={{ width: isMobile ? 30 : 36, height: isMobile ? 30 : 36, borderRadius: '50%', background: '#5B2EFF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: isMobile ? 13 : 15, fontWeight: 700, flexShrink: 0 }}>
            {user?.name?.[0]?.toUpperCase() || 'A'}
          </div>
          {!isMobile && (
            <div>
              <p style={{ fontSize: 14, fontWeight: 700, color: '#111827', lineHeight: 1 }}>{user?.name || 'Admin'}</p>
              <p style={{ fontSize: 12, color: '#9CA3AF', marginTop: 3 }}>Administrator</p>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
