import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Users, Briefcase, CalendarCheck, CreditCard,
  Star, BarChart3, Bell, Settings, LogOut, Wrench,
} from 'lucide-react'
import useAuthStore from '../../store/authStore'

const NAV = [
  { to: '/',              icon: LayoutDashboard, label: 'Dashboard',     end: true },
  { to: '/workers',       icon: Briefcase,       label: 'Workers' },
  { to: '/users',         icon: Users,           label: 'Users' },
  { to: '/bookings',      icon: CalendarCheck,   label: 'Bookings' },
  { to: '/payments',      icon: CreditCard,      label: 'Payments' },
  { to: '/reviews',       icon: Star,            label: 'Reviews' },
  { to: '/analytics',     icon: BarChart3,       label: 'Analytics' },
  { to: '/notifications', icon: Bell,            label: 'Notifications' },
  { to: '/service-categories', icon: Wrench,    label: 'Service Categories' },
  { to: '/settings',      icon: Settings,        label: 'Settings' },
]

const COLLAPSED_W = 64
const EXPANDED_W  = 248

export default function Sidebar({ isMobile = false, isOpen = false, onClose = () => {} }) {
  const [exp, setExp]       = useState(false)
  const { user, logout }    = useAuthStore()
  const navigate            = useNavigate()

  // On mobile: sidebar is a fixed-position drawer, always shows labels
  // On desktop: sidebar is in flex flow, hover-expands
  const expanded = isMobile ? true : exp

  const asideStyle = isMobile
    ? {
        position:  'fixed',
        top: 0, left: 0,
        height:    '100vh',
        width:     EXPANDED_W,
        minWidth:  EXPANDED_W,
        background:'#0F0A1E',
        display:   'flex',
        flexDirection: 'column',
        flexShrink: 0,
        overflow:  'hidden',
        zIndex:    100,
        boxShadow: '4px 0 24px rgba(0,0,0,0.3)',
        transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
        transition:'transform 300ms cubic-bezier(0.4,0,0.2,1)',
        willChange:'transform',
      }
    : {
        width:      exp ? EXPANDED_W : COLLAPSED_W,
        minWidth:   exp ? EXPANDED_W : COLLAPSED_W,
        height:     '100vh',
        background: '#0F0A1E',
        display:    'flex',
        flexDirection: 'column',
        flexShrink: 0,
        overflow:   'hidden',
        willChange: 'width',
        transition: 'width 300ms cubic-bezier(0.4,0,0.2,1), min-width 300ms cubic-bezier(0.4,0,0.2,1)',
        boxShadow:  '2px 0 12px rgba(0,0,0,0.15)',
      }

  const logoTextStyle = {
    opacity:    expanded ? 1 : 0,
    maxWidth:   expanded ? 160 : 0,
    overflow:   'hidden',
    whiteSpace: 'nowrap',
    transition: expanded
      ? 'opacity 200ms ease 150ms, max-width 300ms cubic-bezier(0.4,0,0.2,1)'
      : 'opacity 100ms ease 0ms, max-width 300ms cubic-bezier(0.4,0,0.2,1)',
  }

  const labelStyle = {
    color:      'inherit',
    fontSize:   15,
    fontWeight: 500,
    whiteSpace: 'nowrap',
    overflow:   'hidden',
    opacity:    expanded ? 1 : 0,
    maxWidth:   expanded ? 180 : 0,
    transition: expanded
      ? 'opacity 200ms ease 150ms, max-width 300ms cubic-bezier(0.4,0,0.2,1)'
      : 'opacity 100ms ease 0ms, max-width 300ms cubic-bezier(0.4,0,0.2,1)',
  }

  const handleNavClick = () => {
    if (isMobile) onClose()
  }

  return (
    <aside
      style={asideStyle}
      onMouseEnter={() => { if (!isMobile) setExp(true) }}
      onMouseLeave={() => { if (!isMobile) setExp(false) }}
    >
      {/* Logo row */}
      <div style={{
        display: 'flex', alignItems: 'center',
        justifyContent: expanded ? 'flex-start' : 'center',
        gap: 12, padding: expanded ? '20px 16px' : '20px 0',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        flexShrink: 0, overflow: 'hidden',
        transition: 'padding 300ms ease',
      }}>
        <div style={{ width: 40, height: 40, borderRadius: 12, background: 'linear-gradient(135deg, #5B2EFF, #8B5CF6)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Wrench size={18} color="white" />
        </div>
        <div style={logoTextStyle}>
          <p style={{ color: '#fff', fontWeight: 800, fontSize: 17, lineHeight: 1 }}>Fixora</p>
          <p style={{ color: '#4B5563', fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: 4 }}>Admin</p>
        </div>
      </div>

      {/* Nav links */}
      <nav style={{ flex: 1, padding: '12px 8px', overflowY: 'auto', overflowX: 'hidden' }}>
        {NAV.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to} to={to} end={end}
            title={expanded ? '' : label}
            onClick={handleNavClick}
            style={({ isActive }) => ({
              display:        'flex',
              alignItems:     'center',
              justifyContent: expanded ? 'flex-start' : 'center',
              gap:            12,
              padding:        expanded ? '11px 14px' : '11px 0',
              borderRadius:   12,
              marginBottom:   4,
              background:     isActive ? '#5B2EFF' : 'transparent',
              cursor:         'pointer',
              overflow:       'hidden',
              textDecoration: 'none',
              transition:     'background 150ms ease, padding 300ms ease',
            })}
          >
            {({ isActive }) => (
              <>
                <Icon size={20} style={{ color: isActive ? '#fff' : '#6B7280', flexShrink: 0 }} />
                <span style={{ ...labelStyle, color: isActive ? '#fff' : '#9CA3AF' }}>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User card + logout */}
      <div style={{ padding: '10px 8px 14px', borderTop: '1px solid rgba(255,255,255,0.07)', flexShrink: 0 }}>
        <div style={{
          display: 'flex', alignItems: 'center',
          justifyContent: expanded ? 'flex-start' : 'center',
          gap: 10, padding: expanded ? '10px 12px' : '10px 0',
          borderRadius: 12, background: 'rgba(255,255,255,0.05)',
          marginBottom: 6, overflow: 'hidden',
          transition: 'padding 300ms ease',
        }}>
          <div style={{ width: 34, height: 34, borderRadius: '50%', background: '#5B2EFF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 14, fontWeight: 700, flexShrink: 0 }}>
            {user?.name?.[0]?.toUpperCase() || 'A'}
          </div>
          <div style={logoTextStyle}>
            <p style={{ color: '#fff', fontSize: 13, fontWeight: 600, lineHeight: 1 }}>{user?.name || 'Admin'}</p>
            <p style={{ color: '#4B5563', fontSize: 11, marginTop: 3, overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.email || 'admin@fixora.com'}</p>
          </div>
        </div>

        <button
          onClick={() => { logout(); navigate('/login') }}
          title={expanded ? '' : 'Logout'}
          style={{
            width: '100%', display: 'flex', alignItems: 'center',
            justifyContent: expanded ? 'flex-start' : 'center',
            gap: 12, padding: expanded ? '10px 14px' : '10px 0',
            borderRadius: 12, background: 'transparent', border: 'none',
            cursor: 'pointer', color: '#6B7280', fontSize: 15, fontWeight: 500,
            overflow: 'hidden', transition: 'background 150ms ease, color 150ms ease, padding 300ms ease',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.12)'; e.currentTarget.style.color = '#FCA5A5' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#6B7280' }}
        >
          <LogOut size={18} style={{ flexShrink: 0 }} />
          <span style={labelStyle}>Logout</span>
        </button>
      </div>
    </aside>
  )
}
