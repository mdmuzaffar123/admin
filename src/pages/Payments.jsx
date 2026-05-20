import { useState } from 'react'
import { Search, ChevronLeft, ChevronRight, IndianRupee, TrendingUp, CreditCard, ArrowUpRight } from 'lucide-react'

const MOCK_PAYMENTS = [
  { _id: 'PAY-1842', booking: 'FX-3842', user: 'Rahul Sharma', worker: 'Amit Verma',    amount: 250, commission: 25, payout: 225, method: 'UPI',  status: 'settled',  date: '19 May 2026' },
  { _id: 'PAY-1841', booking: 'FX-3841', user: 'Priya Singh',  worker: 'Rakesh Yadav',  amount: 300, commission: 30, payout: 270, method: 'Card', status: 'pending',  date: '19 May 2026' },
  { _id: 'PAY-1840', booking: 'FX-3840', user: 'Mohit Jain',   worker: 'Sunita Sharma', amount: 200, commission: 20, payout: 180, method: 'UPI',  status: 'settled',  date: '18 May 2026' },
  { _id: 'PAY-1839', booking: 'FX-3839', user: 'Anita Verma',  worker: 'Vikas Kumar',   amount: 450, commission: 45, payout: 405, method: 'Cash', status: 'settled',  date: '18 May 2026' },
  { _id: 'PAY-1838', booking: 'FX-3838', user: 'Suresh Patel', worker: 'Pawan Singh',   amount: 600, commission: 60, payout: 540, method: 'UPI',  status: 'refunded', date: '17 May 2026' },
  { _id: 'PAY-1837', booking: 'FX-3837', user: 'Kavita Mehta', worker: 'Neha Patil',    amount: 400, commission: 40, payout: 360, method: 'Card', status: 'settled',  date: '17 May 2026' },
  { _id: 'PAY-1836', booking: 'FX-3836', user: 'Arjun Reddy',  worker: 'Sanjay Singh',  amount: 350, commission: 35, payout: 315, method: 'UPI',  status: 'pending',  date: '16 May 2026' },
]

const STATUS_STYLE = {
  settled:  { bg: '#ECFDF5', color: '#059669', border: '#A7F3D0' },
  pending:  { bg: '#FFFBEB', color: '#D97706', border: '#FDE68A' },
  refunded: { bg: '#FEF2F2', color: '#DC2626', border: '#FECACA' },
}

const METHOD_STYLE = {
  UPI:  { bg: '#F5F3FF', color: '#5B2EFF', border: '#DDD6FE' },
  Card: { bg: '#EFF6FF', color: '#2563EB', border: '#BFDBFE' },
  Cash: { bg: '#ECFDF5', color: '#059669', border: '#A7F3D0' },
}

const FILTERS = [
  { key: '', label: 'All' },
  { key: 'settled', label: 'Settled' },
  { key: 'pending', label: 'Pending' },
  { key: 'refunded', label: 'Refunded' },
]

const totalRevenue    = MOCK_PAYMENTS.reduce((s, p) => s + p.amount, 0)
const totalCommission = MOCK_PAYMENTS.reduce((s, p) => s + p.commission, 0)
const totalPayout     = MOCK_PAYMENTS.reduce((s, p) => s + p.payout, 0)

const CARDS = [
  { label: 'Total Revenue',     value: `₹${totalRevenue.toLocaleString()}`,    icon: IndianRupee, iconBg: '#F5F3FF', iconColor: '#5B2EFF', sub: 'Gross collected' },
  { label: 'Commission Earned', value: `₹${totalCommission.toLocaleString()}`, icon: TrendingUp,  iconBg: '#ECFDF5', iconColor: '#059669', sub: '10% platform fee' },
  { label: 'Worker Payouts',    value: `₹${totalPayout.toLocaleString()}`,     icon: CreditCard,  iconBg: '#EFF6FF', iconColor: '#2563EB', sub: 'Disbursed to workers' },
]

export default function Payments() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('')

  const displayed = MOCK_PAYMENTS.filter((p) => {
    const matchFilter = !filter || p.status === filter
    const matchSearch = !search ||
      p._id.toLowerCase().includes(search.toLowerCase()) ||
      p.user.toLowerCase().includes(search.toLowerCase()) ||
      p.worker.toLowerCase().includes(search.toLowerCase())
    return matchFilter && matchSearch
  })

  const Badge = ({ style, label }) => (
    <span style={{ padding: '5px 12px', borderRadius: 8, fontSize: 13, fontWeight: 700, background: style.bg, color: style.color, border: `1px solid ${style.border}` }}>
      {label}
    </span>
  )

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h2 style={{ fontSize: 26, fontWeight: 800, color: '#111827', lineHeight: 1 }}>Payments</h2>
        <p style={{ fontSize: 14, color: '#9CA3AF', marginTop: 6 }}>Transaction history, commission tracking and worker payouts</p>
      </div>

      {/* Summary cards */}
      <div className="rg-3" style={{ display: 'grid', gap: 20 }}>
        {CARDS.map(({ label, value, icon: Icon, iconBg, iconColor, sub }) => (
          <div key={label} style={{ background: '#fff', borderRadius: 16, border: '1px solid #F3F4F6', padding: '22px 24px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon size={20} style={{ color: iconColor }} />
              </div>
              <ArrowUpRight size={16} style={{ color: '#10B981', marginTop: 2 }} />
            </div>
            <p style={{ fontSize: 30, fontWeight: 800, color: '#111827', lineHeight: 1 }}>{value}</p>
            <p style={{ fontSize: 15, fontWeight: 600, color: '#374151', marginTop: 6 }}>{label}</p>
            <p style={{ fontSize: 13, color: '#9CA3AF', marginTop: 3 }}>{sub}</p>
          </div>
        ))}
      </div>

      {/* Table card */}
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div style={{ padding: '18px 24px', borderBottom: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: '1 1 280px', maxWidth: 360 }}>
            <Search size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by ID, user or worker..."
              style={{ width: '100%', paddingLeft: 42, paddingRight: 16, paddingTop: 10, paddingBottom: 10, background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, outline: 'none' }}
            />
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {FILTERS.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                style={{
                  padding: '8px 16px', borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: 'pointer',
                  background: filter === key ? '#5B2EFF' : '#fff',
                  color: filter === key ? '#fff' : '#374151',
                  border: filter === key ? '1px solid #5B2EFF' : '1px solid #E5E7EB',
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                {['Payment ID', 'Booking', 'Customer', 'Worker', 'Amount', 'Commission', 'Payout', 'Method', 'Date', 'Status'].map((h) => (
                  <th key={h} style={{ padding: '14px 18px', textAlign: 'left', fontSize: 12, fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {displayed.map((p, i) => (
                <tr
                  key={p._id}
                  style={{ borderBottom: i < displayed.length - 1 ? '1px solid #F3F4F6' : 'none' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#FAFAFA'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '15px 18px' }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: '#5B2EFF', fontFamily: 'monospace', background: '#F5F3FF', padding: '4px 8px', borderRadius: 6 }}>{p._id}</span>
                  </td>
                  <td style={{ padding: '15px 18px' }}>
                    <span style={{ fontSize: 12, fontFamily: 'monospace', color: '#6B7280', background: '#F3F4F6', padding: '4px 8px', borderRadius: 6 }}>{p.booking}</span>
                  </td>
                  <td style={{ padding: '15px 18px', fontSize: 14, color: '#374151', whiteSpace: 'nowrap' }}>{p.user}</td>
                  <td style={{ padding: '15px 18px', fontSize: 14, color: '#374151', whiteSpace: 'nowrap' }}>{p.worker}</td>
                  <td style={{ padding: '15px 18px' }}>
                    <span style={{ fontSize: 15, fontWeight: 700, color: '#111827' }}>₹{p.amount}</span>
                  </td>
                  <td style={{ padding: '15px 18px' }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: '#059669' }}>₹{p.commission}</span>
                  </td>
                  <td style={{ padding: '15px 18px', fontSize: 14, color: '#374151' }}>₹{p.payout}</td>
                  <td style={{ padding: '15px 18px' }}>
                    <Badge style={METHOD_STYLE[p.method] || { bg: '#F3F4F6', color: '#6B7280', border: '#E5E7EB' }} label={p.method} />
                  </td>
                  <td style={{ padding: '15px 18px', fontSize: 14, color: '#9CA3AF', whiteSpace: 'nowrap' }}>{p.date}</td>
                  <td style={{ padding: '15px 18px' }}>
                    <Badge style={STATUS_STYLE[p.status] || { bg: '#F3F4F6', color: '#6B7280', border: '#E5E7EB' }} label={p.status.charAt(0).toUpperCase() + p.status.slice(1)} />
                  </td>
                </tr>
              ))}
              {displayed.length === 0 && (
                <tr><td colSpan={10} style={{ padding: '60px 0', textAlign: 'center', fontSize: 15, color: '#9CA3AF' }}>No payments found</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div style={{ padding: '14px 24px', borderTop: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <p style={{ fontSize: 14, color: '#9CA3AF' }}>{displayed.length} of {MOCK_PAYMENTS.length} transactions</p>
          <div style={{ display: 'flex', gap: 4 }}>
            <button style={{ width: 34, height: 34, borderRadius: 8, background: 'transparent', border: '1px solid #E5E7EB', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B7280' }}><ChevronLeft size={15} /></button>
            <button style={{ width: 34, height: 34, borderRadius: 8, background: '#5B2EFF', border: 'none', cursor: 'pointer', color: '#fff', fontSize: 14, fontWeight: 700 }}>1</button>
            <button style={{ width: 34, height: 34, borderRadius: 8, background: 'transparent', border: '1px solid #E5E7EB', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B7280' }}><ChevronRight size={15} /></button>
          </div>
        </div>
      </div>
    </div>
  )
}
