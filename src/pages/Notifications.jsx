import { useState } from 'react'
import { Bell, Users, Briefcase, Send, CheckCircle, MessageSquare, UserCheck, Wrench } from 'lucide-react'

const MOCK_HISTORY = [
  { _id: 'n1', title: 'Welcome to Fixora!',     body: 'Start exploring our services and book a professional today.', audience: 'All Users', sent: '18 May 2026', count: 1247, icon: '🎉' },
  { _id: 'n2', title: 'New Service: AC Repair',  body: 'We have added AC Repair to our services. Book now!',         audience: 'All Users', sent: '15 May 2026', count: 1190, icon: '❄️' },
  { _id: 'n3', title: 'Pending KYC Reminder',   body: 'Complete your profile verification to start receiving jobs.', audience: 'Workers',   sent: '12 May 2026', count: 18,   icon: '🔔' },
  { _id: 'n4', title: 'Weekend Offer',           body: 'Get 15% off on all cleaning services this weekend!',         audience: 'All Users', sent: '10 May 2026', count: 1150, icon: '🏷️' },
  { _id: 'n5', title: 'Rate Your Experience',    body: 'How was your last booking? Leave a review and earn rewards!', audience: 'All Users', sent: '5 May 2026',  count: 980,  icon: '⭐' },
]

const AUDIENCE_OPTIONS = [
  { key: 'All Users',    label: 'All Users', icon: Users,     count: '1,247', iconBg: '#F5F3FF', iconColor: '#5B2EFF', activeBorder: '#5B2EFF' },
  { key: 'Workers',      label: 'Workers',   icon: Briefcase, count: '89',    iconBg: '#EFF6FF', iconColor: '#2563EB', activeBorder: '#2563EB' },
  { key: 'Premium Users',label: 'Premium',   icon: UserCheck, count: '320',   iconBg: '#FFFBEB', iconColor: '#D97706', activeBorder: '#D97706' },
]

const AUDIENCE_BADGE = {
  'All Users':    { bg: '#F5F3FF', color: '#5B2EFF',  border: '#DDD6FE' },
  'Workers':      { bg: '#EFF6FF', color: '#2563EB',  border: '#BFDBFE' },
  'Premium Users':{ bg: '#FFFBEB', color: '#D97706',  border: '#FDE68A' },
}

const totalRecipients = MOCK_HISTORY.reduce((s, n) => s + n.count, 0)

const STAT_CARDS = (history) => [
  { label: 'Total Sent',       value: String(history.length),                  icon: Bell,          iconBg: '#F5F3FF', iconColor: '#5B2EFF' },
  { label: 'Total Recipients', value: totalRecipients.toLocaleString(),         icon: Users,         iconBg: '#EFF6FF', iconColor: '#2563EB' },
  { label: 'Last Broadcast',   value: history[0]?.sent || '—',                 icon: MessageSquare, iconBg: '#ECFDF5', iconColor: '#059669' },
]

export default function Notifications() {
  const [form, setForm]       = useState({ title: '', body: '', audience: 'All Users' })
  const [sent, setSent]       = useState(false)
  const [history, setHistory] = useState(MOCK_HISTORY)

  const selectedAudience = AUDIENCE_OPTIONS.find((a) => a.key === form.audience)

  const handleSend = () => {
    if (!form.title.trim() || !form.body.trim()) return
    const newNotif = {
      _id: `n${Date.now()}`,
      title: form.title,
      body: form.body,
      audience: form.audience,
      sent: 'Just now',
      count: selectedAudience ? Number(selectedAudience.count.replace(',', '')) : 0,
      icon: '📢',
    }
    setHistory((prev) => [newNotif, ...prev])
    setForm({ title: '', body: '', audience: 'All Users' })
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Stats row */}
      <div className="rg-3" style={{ display: 'grid', gap: 20 }}>
        {STAT_CARDS(history).map(({ label, value, icon: Icon, iconBg, iconColor }) => (
          <div key={label} style={{ background: '#fff', borderRadius: 16, border: '1px solid #F3F4F6', padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 18, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon size={20} style={{ color: iconColor }} />
            </div>
            <div>
              <p style={{ fontSize: 13, color: '#9CA3AF', fontWeight: 500 }}>{label}</p>
              <p style={{ fontSize: 24, fontWeight: 800, color: '#111827', marginTop: 4, lineHeight: 1 }}>{value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main two-column area */}
      <div className="rg-3-2" style={{ display: 'grid', gap: 20, alignItems: 'start' }}>

        {/* LEFT: Compose */}
        <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
          <div style={{ padding: '20px 24px', borderBottom: '1px solid #F3F4F6' }}>
            <h3 style={{ fontSize: 17, fontWeight: 700, color: '#111827' }}>Compose Notification</h3>
            <p style={{ fontSize: 14, color: '#9CA3AF', marginTop: 4 }}>Broadcast a message to your selected audience</p>
          </div>

          <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Audience picker */}
            <div>
              <p style={{ fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 12 }}>Target Audience</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                {AUDIENCE_OPTIONS.map(({ key, label, icon: Icon, count, iconBg, iconColor, activeBorder }) => {
                  const isActive = form.audience === key
                  return (
                    <button
                      key={key}
                      onClick={() => setForm((p) => ({ ...p, audience: key }))}
                      style={{
                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                        padding: '16px 12px', borderRadius: 12, cursor: 'pointer',
                        background: isActive ? iconBg : '#F9FAFB',
                        border: isActive ? `2px solid ${activeBorder}` : '2px solid transparent',
                        transition: 'all 150ms ease',
                      }}
                    >
                      <div style={{ width: 36, height: 36, borderRadius: 10, background: isActive ? '#fff' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                        <Icon size={16} style={{ color: isActive ? iconColor : '#9CA3AF' }} />
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <p style={{ fontSize: 13, fontWeight: 700, color: isActive ? iconColor : '#374151' }}>{label}</p>
                        <p style={{ fontSize: 12, color: '#9CA3AF', marginTop: 2 }}>{count} recipients</p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Title */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <label style={{ fontSize: 14, fontWeight: 600, color: '#374151' }}>Notification Title</label>
                <span style={{ fontSize: 12, color: '#9CA3AF' }}>{form.title.length}/60</span>
              </div>
              <input
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                placeholder="e.g. Weekend Special Offer"
                maxLength={60}
                style={{ width: '100%', padding: '12px 16px', background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }}
              />
            </div>

            {/* Message */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <label style={{ fontSize: 14, fontWeight: 600, color: '#374151' }}>Message Body</label>
                <span style={{ fontSize: 12, color: '#9CA3AF' }}>{form.body.length}/200</span>
              </div>
              <textarea
                value={form.body}
                onChange={(e) => setForm((p) => ({ ...p, body: e.target.value }))}
                placeholder="Write the notification message that users will see on their phones..."
                rows={4}
                maxLength={200}
                style={{ width: '100%', padding: '12px 16px', background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, outline: 'none', resize: 'none', boxSizing: 'border-box', lineHeight: 1.6 }}
              />
            </div>

            {/* Preview */}
            {(form.title || form.body) && (
              <div style={{ background: '#F9FAFB', borderRadius: 12, padding: 16, border: '1px solid #E5E7EB' }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Preview</p>
                <div style={{ background: '#fff', borderRadius: 12, padding: '12px 14px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', border: '1px solid #F3F4F6', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: '#5B2EFF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Wrench size={14} color="white" />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                      <p style={{ fontSize: 13, fontWeight: 700, color: '#111827', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{form.title || 'Notification title'}</p>
                      <span style={{ fontSize: 12, color: '#9CA3AF', flexShrink: 0 }}>now</span>
                    </div>
                    <p style={{ fontSize: 12, color: '#6B7280', marginTop: 3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{form.body || 'Message body...'}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Send button */}
            <button
              onClick={handleSend}
              disabled={!form.title.trim() || !form.body.trim()}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                padding: '14px 0', borderRadius: 12, fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer',
                background: sent ? '#10B981' : '#5B2EFF',
                color: '#fff',
                opacity: (!form.title.trim() || !form.body.trim()) ? 0.45 : 1,
              }}
            >
              {sent ? <CheckCircle size={18} /> : <Send size={18} />}
              {sent
                ? `Sent to ${selectedAudience?.count} recipients!`
                : `Send to ${selectedAudience?.count} ${form.audience}`}
            </button>
          </div>
        </div>

        {/* RIGHT: History */}
        <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
          <div style={{ padding: '20px 24px', borderBottom: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ fontSize: 17, fontWeight: 700, color: '#111827' }}>Sent History</h3>
              <p style={{ fontSize: 14, color: '#9CA3AF', marginTop: 4 }}>{history.length} notifications</p>
            </div>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: '#F5F3FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bell size={15} style={{ color: '#5B2EFF' }} />
            </div>
          </div>

          <div style={{ maxHeight: 580, overflowY: 'auto' }}>
            {history.map((n, i) => {
              const badge = AUDIENCE_BADGE[n.audience] || { bg: '#F3F4F6', color: '#6B7280', border: '#E5E7EB' }
              return (
                <div
                  key={n._id}
                  style={{ padding: '16px 20px', borderBottom: i < history.length - 1 ? '1px solid #F3F4F6' : 'none' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#FAFAFA'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 12, background: '#F9FAFB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>
                      {n.icon}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: 14, fontWeight: 700, color: '#111827', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{n.title}</p>
                      <p style={{ fontSize: 13, color: '#6B7280', marginTop: 3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.5 }}>{n.body}</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
                        <span style={{ padding: '3px 10px', borderRadius: 6, fontSize: 12, fontWeight: 700, background: badge.bg, color: badge.color, border: `1px solid ${badge.border}` }}>
                          {n.audience}
                        </span>
                        <span style={{ fontSize: 12, color: '#9CA3AF' }}>{n.count.toLocaleString()} sent</span>
                      </div>
                      <p style={{ fontSize: 12, color: '#D1D5DB', marginTop: 6 }}>{n.sent}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
