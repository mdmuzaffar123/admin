import { useState } from 'react'
import { Search, ChevronLeft, ChevronRight, Eye, MapPin, Clock, X } from 'lucide-react'

const MOCK = [
  { _id: 'FX-3842', service: 'Electrician',     user: 'Rahul Sharma', worker: 'Amit Verma',    amount: 250, status: 'completed',   date: '19 May 2026', time: '10:00 AM', address: 'Sector 12, Noida' },
  { _id: 'FX-3841', service: 'Plumber',          user: 'Priya Singh',  worker: 'Rakesh Yadav',  amount: 300, status: 'in_progress', date: '19 May 2026', time: '11:30 AM', address: 'Indirapuram, Ghaziabad' },
  { _id: 'FX-3840', service: 'Cleaning',         user: 'Mohit Jain',   worker: 'Sunita Sharma', amount: 200, status: 'accepted',    date: '19 May 2026', time: '2:00 PM',  address: 'Vasundhara, Ghaziabad' },
  { _id: 'FX-3839', service: 'Carpenter',        user: 'Anita Verma',  worker: 'Vikas Kumar',   amount: 450, status: 'pending',     date: '18 May 2026', time: '9:00 AM',  address: 'Rajnagar Ext, Ghaziabad' },
  { _id: 'FX-3838', service: 'Painter',          user: 'Suresh Patel', worker: 'Pawan Singh',   amount: 600, status: 'completed',   date: '18 May 2026', time: '3:00 PM',  address: 'Crossings Republik' },
  { _id: 'FX-3837', service: 'AC Repair',        user: 'Kavita Mehta', worker: 'Neha Patil',    amount: 400, status: 'cancelled',   date: '17 May 2026', time: '1:00 PM',  address: 'Sector 62, Noida' },
  { _id: 'FX-3836', service: 'Appliance Repair', user: 'Arjun Reddy',  worker: 'Sanjay Singh',  amount: 350, status: 'completed',   date: '17 May 2026', time: '11:00 AM', address: 'Sector 18, Noida' },
]

const STATUS = {
  completed:   { label: 'Completed',   bg: '#ECFDF5', color: '#059669', border: '#A7F3D0' },
  in_progress: { label: 'In Progress', bg: '#EFF6FF', color: '#2563EB', border: '#BFDBFE' },
  accepted:    { label: 'Accepted',    bg: '#F5F3FF', color: '#7C3AED', border: '#DDD6FE' },
  pending:     { label: 'Pending',     bg: '#FFFBEB', color: '#D97706', border: '#FDE68A' },
  cancelled:   { label: 'Cancelled',   bg: '#FEF2F2', color: '#DC2626', border: '#FECACA' },
}

const SVC_COLORS = {
  Electrician: { bg: '#FFF7ED', color: '#EA580C' },
  Plumber: { bg: '#EFF6FF', color: '#2563EB' },
  Carpenter: { bg: '#ECFDF5', color: '#059669' },
  Cleaning: { bg: '#F0F9FF', color: '#0284C7' },
  Painter: { bg: '#FDF2F8', color: '#C026D3' },
  'AC Repair': { bg: '#F5F3FF', color: '#7C3AED' },
  'Appliance Repair': { bg: '#F5F3FF', color: '#5B2EFF' },
}

const FILTERS = ['', 'pending', 'accepted', 'in_progress', 'completed', 'cancelled']

export default function Bookings() {
  const [filter, setFilter] = useState('')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)

  const displayed = MOCK.filter((b) => {
    const matchFilter = !filter || b.status === filter
    const matchSearch = !search || [b._id, b.user, b.worker, b.service].some(v => v.toLowerCase().includes(search.toLowerCase()))
    return matchFilter && matchSearch
  })

  const StatusBadge = ({ status }) => {
    const s = STATUS[status] || { label: status, bg: '#F3F4F6', color: '#6B7280', border: '#E5E7EB' }
    return (
      <span style={{ padding: '5px 12px', borderRadius: 8, fontSize: 13, fontWeight: 700, background: s.bg, color: s.color, border: `1px solid ${s.border}` }}>
        {s.label}
      </span>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: '#111827', lineHeight: 1 }}>Bookings</h2>
          <p style={{ fontSize: 14, color: '#9CA3AF', marginTop: 6 }}>{MOCK.length} total bookings on the platform</p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {FILTERS.map((f) => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: '8px 16px', borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: 'pointer',
              background: filter === f ? '#5B2EFF' : '#fff',
              color: filter === f ? '#fff' : '#374151',
              border: filter === f ? '1px solid #5B2EFF' : '1px solid #E5E7EB',
            }}>
              {f ? STATUS[f]?.label || f : 'All'}
            </button>
          ))}
        </div>
      </div>

      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div style={{ padding: '18px 24px', borderBottom: '1px solid #F3F4F6' }}>
          <div style={{ position: 'relative', maxWidth: 360 }}>
            <Search size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by ID, user, worker or service..."
              style={{ width: '100%', paddingLeft: 42, paddingRight: 16, paddingTop: 10, paddingBottom: 10, background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, outline: 'none' }} />
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                {['Booking ID', 'Service', 'Customer', 'Worker', 'Amount', 'Date & Time', 'Status', 'Details'].map(h => (
                  <th key={h} style={{ padding: '14px 20px', textAlign: 'left', fontSize: 12, fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {displayed.map((b, i) => (
                <tr key={b._id} style={{ borderBottom: i < displayed.length - 1 ? '1px solid #F3F4F6' : 'none' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#FAFAFA'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '16px 20px' }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: '#5B2EFF', fontFamily: 'monospace', background: '#F5F3FF', padding: '4px 8px', borderRadius: 6 }}>{b._id}</span>
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, ...SVC_COLORS[b.service] }}>
                        {b.service[0]}
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 500, color: '#374151', whiteSpace: 'nowrap' }}>{b.service}</span>
                    </div>
                  </td>
                  <td style={{ padding: '16px 20px', fontSize: 14, color: '#374151', whiteSpace: 'nowrap' }}>{b.user}</td>
                  <td style={{ padding: '16px 20px', fontSize: 14, color: '#374151', whiteSpace: 'nowrap' }}>{b.worker}</td>
                  <td style={{ padding: '16px 20px', fontSize: 15, fontWeight: 700, color: '#111827' }}>₹{b.amount}</td>
                  <td style={{ padding: '16px 20px' }}>
                    <p style={{ fontSize: 14, color: '#374151' }}>{b.date}</p>
                    <p style={{ fontSize: 12, color: '#9CA3AF', marginTop: 3 }}>{b.time}</p>
                  </td>
                  <td style={{ padding: '16px 20px' }}><StatusBadge status={b.status} /></td>
                  <td style={{ padding: '16px 20px' }}>
                    <button onClick={() => setSelected(b)} style={{ width: 34, height: 34, borderRadius: 8, background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9CA3AF' }}
                      onMouseEnter={e => { e.currentTarget.style.background = '#F5F3FF'; e.currentTarget.style.color = '#5B2EFF' }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#9CA3AF' }}
                    ><Eye size={15} /></button>
                  </td>
                </tr>
              ))}
              {displayed.length === 0 && (
                <tr><td colSpan={8} style={{ padding: '60px 0', textAlign: 'center', fontSize: 15, color: '#9CA3AF' }}>No bookings found</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div style={{ padding: '14px 24px', borderTop: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <p style={{ fontSize: 14, color: '#9CA3AF' }}>{displayed.length} of {MOCK.length} bookings</p>
          <div style={{ display: 'flex', gap: 4 }}>
            <button style={{ width: 34, height: 34, borderRadius: 8, background: 'transparent', border: '1px solid #E5E7EB', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B7280' }}><ChevronLeft size={15} /></button>
            <button style={{ width: 34, height: 34, borderRadius: 8, background: '#5B2EFF', border: 'none', cursor: 'pointer', color: '#fff', fontSize: 14, fontWeight: 700 }}>1</button>
            <button style={{ width: 34, height: 34, borderRadius: 8, background: 'transparent', border: '1px solid #E5E7EB', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B7280' }}><ChevronRight size={15} /></button>
          </div>
        </div>
      </div>

      {selected && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)' }} onClick={() => setSelected(null)}>
          <div style={{ background: '#fff', borderRadius: 20, padding: 28, width: '100%', maxWidth: 440, boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
              <div>
                <span style={{ fontSize: 12, fontFamily: 'monospace', color: '#9CA3AF' }}>{selected._id}</span>
                <h3 style={{ fontSize: 22, fontWeight: 800, color: '#111827', marginTop: 4 }}>{selected.service}</h3>
                <div style={{ marginTop: 8 }}><StatusBadge status={selected.status} /></div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: 28, fontWeight: 800, color: '#111827' }}>₹{selected.amount}</p>
                <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', marginTop: 4 }}><X size={18} /></button>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {[{ label: 'Customer', value: selected.user }, { label: 'Worker', value: selected.worker }].map(({ label, value }) => (
                  <div key={label} style={{ background: '#F9FAFB', borderRadius: 12, padding: 14 }}>
                    <p style={{ fontSize: 12, color: '#9CA3AF' }}>{label}</p>
                    <p style={{ fontSize: 15, fontWeight: 700, color: '#111827', marginTop: 4 }}>{value}</p>
                  </div>
                ))}
              </div>
              <div style={{ background: '#F9FAFB', borderRadius: 12, padding: 14, display: 'flex', gap: 12, alignItems: 'center' }}>
                <Clock size={16} style={{ color: '#9CA3AF', flexShrink: 0 }} />
                <div>
                  <p style={{ fontSize: 12, color: '#9CA3AF' }}>Date & Time</p>
                  <p style={{ fontSize: 15, fontWeight: 700, color: '#111827', marginTop: 4 }}>{selected.date} · {selected.time}</p>
                </div>
              </div>
              <div style={{ background: '#F9FAFB', borderRadius: 12, padding: 14, display: 'flex', gap: 12, alignItems: 'center' }}>
                <MapPin size={16} style={{ color: '#9CA3AF', flexShrink: 0 }} />
                <div>
                  <p style={{ fontSize: 12, color: '#9CA3AF' }}>Address</p>
                  <p style={{ fontSize: 15, fontWeight: 700, color: '#111827', marginTop: 4 }}>{selected.address}</p>
                </div>
              </div>
            </div>
            <button onClick={() => setSelected(null)} style={{ width: '100%', marginTop: 16, padding: '10px 0', background: 'none', border: 'none', cursor: 'pointer', fontSize: 14, color: '#9CA3AF' }}>Close</button>
          </div>
        </div>
      )}
    </div>
  )
}
