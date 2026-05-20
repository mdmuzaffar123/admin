import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Loader2, Wrench, ShieldCheck, BarChart3, Users } from 'lucide-react'
import useAuthStore from '../store/authStore'

const FEATURES = [
  { icon: Users,       title: 'Manage Workers & Users', desc: 'Verify workers, track customers, and control platform access.' },
  { icon: ShieldCheck, title: 'Full Booking Control',   desc: 'Monitor every booking, resolve disputes, and manage payouts.' },
  { icon: BarChart3,   title: 'Revenue Analytics',      desc: 'Real-time revenue, commission tracking, and growth insights.' },
]

export default function Login() {
  const [form, setForm]         = useState({ identifier: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')
  const { login }               = useAuthStore()
  const navigate                = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(form.identifier, form.password)
      navigate('/')
    } catch (err) {
      setError(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', fontFamily: "'Inter', system-ui, sans-serif" }}>

      {/* ── Left panel ── */}
      <div className="login-left" style={{
        width: '44%', minHeight: '100vh', background: '#0F0A1E',
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        padding: '48px 52px', position: 'relative', overflow: 'hidden',
      }}>
        {/* Subtle grid pattern */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.04,
          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }} />
        {/* Glow orb */}
        <div style={{ position: 'absolute', top: -80, right: -80, width: 360, height: 360, borderRadius: '50%', background: 'radial-gradient(circle, rgba(91,46,255,0.25) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -60, left: -60, width: 280, height: 280, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />

        {/* Logo */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 13,
              background: 'linear-gradient(135deg, #5B2EFF, #8B5CF6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(91,46,255,0.4)',
            }}>
              <Wrench size={20} color="white" />
            </div>
            <div>
              <p style={{ fontSize: 18, fontWeight: 800, color: '#fff', lineHeight: 1 }}>Fixora</p>
              <p style={{ fontSize: 11, color: '#6B4EFF', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 3 }}>Admin Panel</p>
            </div>
          </div>
        </div>

        {/* Center content */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: '#5B2EFF', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>
            Platform Management
          </p>
          <h2 style={{ fontSize: 36, fontWeight: 800, color: '#fff', lineHeight: 1.2, marginBottom: 16, letterSpacing: '-0.5px' }}>
            Everything you need<br />to run Fixora.
          </h2>
          <p style={{ fontSize: 15, color: '#6B7280', lineHeight: 1.7, marginBottom: 40, maxWidth: 320 }}>
            A single dashboard to manage workers, users, bookings, payments, and grow your home services platform.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(91,46,255,0.15)', border: '1px solid rgba(91,46,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                  <Icon size={16} style={{ color: '#7C5CFC' }} />
                </div>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 700, color: '#E5E7EB', lineHeight: 1.3 }}>{title}</p>
                  <p style={{ fontSize: 13, color: '#4B5563', lineHeight: 1.5, marginTop: 3 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom note */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', marginBottom: 20 }} />
          <p style={{ fontSize: 12, color: '#374151' }}>© 2026 Fixora · Admin Access Only</p>
        </div>
      </div>

      {/* ── Right panel ── */}
      <div style={{
        flex: 1, minHeight: '100vh', background: '#F8FAFC',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '32px 20px',
      }}>
        <div style={{ width: '100%', maxWidth: 400 }}>

          {/* Mobile logo (only visible when left panel is hidden) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 40 }}>
            <div style={{ width: 38, height: 38, borderRadius: 11, background: 'linear-gradient(135deg, #5B2EFF, #8B5CF6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Wrench size={17} color="white" />
            </div>
            <div>
              <p style={{ fontSize: 15, fontWeight: 800, color: '#111827', lineHeight: 1 }}>Fixora Admin</p>
              <p style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>Management Dashboard</p>
            </div>
          </div>

          {/* Heading */}
          <div style={{ marginBottom: 32 }}>
            <h1 style={{ fontSize: 30, fontWeight: 800, color: '#111827', lineHeight: 1.15, letterSpacing: '-0.5px', marginBottom: 8 }}>
              Welcome back
            </h1>
            <p style={{ fontSize: 15, color: '#6B7280', lineHeight: 1.5 }}>
              Sign in to your admin account to manage the platform.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>

            {/* Email / ID */}
            <div>
              <label style={{ display: 'block', fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 7 }}>
                Email or Admin ID
              </label>
              <input
                type="text"
                required
                value={form.identifier}
                onChange={(e) => setForm({ ...form, identifier: e.target.value })}
                placeholder="admin@fixora.com"
                style={{
                  width: '100%', padding: '12px 16px',
                  background: '#fff', border: '1.5px solid #E5E7EB',
                  borderRadius: 11, fontSize: 15, color: '#111827',
                  outline: 'none', boxSizing: 'border-box',
                  transition: 'border-color 150ms',
                }}
                onFocus={e => e.target.style.borderColor = '#5B2EFF'}
                onBlur={e => e.target.style.borderColor = '#E5E7EB'}
              />
            </div>

            {/* Password */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 7 }}>
                <label style={{ fontSize: 14, fontWeight: 600, color: '#374151' }}>Password</label>
                <span style={{ fontSize: 13, color: '#5B2EFF', fontWeight: 500, cursor: 'pointer' }}>Forgot password?</span>
              </div>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Enter your password"
                  style={{
                    width: '100%', padding: '12px 44px 12px 16px',
                    background: '#fff', border: '1.5px solid #E5E7EB',
                    borderRadius: 11, fontSize: 15, color: '#111827',
                    outline: 'none', boxSizing: 'border-box',
                    transition: 'border-color 150ms',
                  }}
                  onFocus={e => e.target.style.borderColor = '#5B2EFF'}
                  onBlur={e => e.target.style.borderColor = '#E5E7EB'}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', display: 'flex', alignItems: 'center', padding: 0 }}
                >
                  {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div style={{ padding: '11px 14px', background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 10, fontSize: 14, color: '#DC2626', fontWeight: 500 }}>
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%', padding: '14px 0',
                background: loading ? '#8B5CF6' : '#5B2EFF',
                color: '#fff', border: 'none', borderRadius: 11,
                fontSize: 15, fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                boxShadow: '0 4px 16px rgba(91,46,255,0.35)',
                transition: 'background 150ms, box-shadow 150ms',
                marginTop: 4,
              }}
              onMouseEnter={e => { if (!loading) e.currentTarget.style.background = '#4520CC' }}
              onMouseLeave={e => { if (!loading) e.currentTarget.style.background = '#5B2EFF' }}
            >
              {loading
                ? <><Loader2 size={17} style={{ animation: 'spin 1s linear infinite' }} /> Signing in...</>
                : 'Sign In to Dashboard'
              }
            </button>
          </form>

          {/* Demo hint */}
          <div style={{ marginTop: 28, padding: '12px 16px', background: '#fff', border: '1px solid #E5E7EB', borderRadius: 10, display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#10B981', marginTop: 5, flexShrink: 0 }} />
            <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.5 }}>
              <strong style={{ color: '#374151' }}>Demo mode:</strong> Enter any email address and any password to sign in.
            </p>
          </div>

          <p style={{ marginTop: 24, textAlign: 'center', fontSize: 12, color: '#9CA3AF' }}>
            Protected area · Fixora Admin © 2026
          </p>
        </div>
      </div>

      {/* Spin animation */}
      <style>{`@keyframes spin { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }`}</style>
    </div>
  )
}
