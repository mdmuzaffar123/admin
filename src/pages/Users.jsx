import { useState } from 'react'
import { Search, Ban, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react'

const MOCK = [
  { _id: '1', name: 'Rahul Sharma', phone: '9812345678', email: 'rahul@email.com', bookings: 12, wallet: 1250, isActive: true,  joined: '12 Jan 2024' },
  { _id: '2', name: 'Priya Singh',  phone: '9823456789', email: 'priya@email.com',  bookings: 8,  wallet: 800,  isActive: true,  joined: '22 Feb 2024' },
  { _id: '3', name: 'Mohit Jain',   phone: '9834567890', email: 'mohit@email.com',  bookings: 5,  wallet: 300,  isActive: true,  joined: '5 Mar 2024' },
  { _id: '4', name: 'Anita Verma',  phone: '9845678901', email: 'anita@email.com',  bookings: 19, wallet: 2100, isActive: false, joined: '18 Mar 2024' },
  { _id: '5', name: 'Suresh Patel', phone: '9856789012', email: 'suresh@email.com', bookings: 3,  wallet: 150,  isActive: true,  joined: '2 Apr 2024' },
  { _id: '6', name: 'Kavita Mehta', phone: '9867890123', email: 'kavita@email.com', bookings: 27, wallet: 3400, isActive: true,  joined: '14 Apr 2024' },
  { _id: '7', name: 'Arjun Reddy',  phone: '9878901234', email: 'arjun@email.com',  bookings: 1,  wallet: 0,    isActive: true,  joined: '30 Apr 2024' },
]

const HEADERS = ['User', 'Phone', 'Bookings', 'Wallet Balance', 'Joined', 'Status', 'Action']

export default function Users() {
  const [search, setSearch] = useState('')
  const [users, setUsers]   = useState(MOCK)

  const displayed = users.filter((u) =>
    !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.phone.includes(search)
  )

  const toggleBlock = (id) => setUsers((prev) => prev.map((u) => u._id === id ? { ...u, isActive: !u.isActive } : u))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h2 style={{ fontSize: 26, fontWeight: 800, color: '#111827', lineHeight: 1 }}>Users</h2>
        <p style={{ fontSize: 14, color: '#9CA3AF', marginTop: 6 }}>{users.length} registered customers</p>
      </div>

      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div style={{ padding: '18px 24px', borderBottom: '1px solid #F3F4F6' }}>
          <div style={{ position: 'relative', maxWidth: 360 }}>
            <Search size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or phone..."
              style={{ width: '100%', paddingLeft: 42, paddingRight: 16, paddingTop: 10, paddingBottom: 10, background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, outline: 'none' }} />
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                {HEADERS.map((h) => (
                  <th key={h} style={{ padding: '14px 20px', textAlign: 'left', fontSize: 12, fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {displayed.map((u, i) => (
                <tr key={u._id} style={{ borderBottom: i < displayed.length - 1 ? '1px solid #F3F4F6' : 'none' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#FAFAFA'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '16px 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ width: 40, height: 40, borderRadius: 12, background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563EB', fontSize: 15, fontWeight: 700, flexShrink: 0 }}>
                        {u.name[0]}
                      </div>
                      <div>
                        <p style={{ fontSize: 15, fontWeight: 600, color: '#111827' }}>{u.name}</p>
                        <p style={{ fontSize: 13, color: '#9CA3AF', marginTop: 2 }}>{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '16px 20px', fontSize: 14, color: '#374151' }}>{u.phone}</td>
                  <td style={{ padding: '16px 20px', fontSize: 15, fontWeight: 700, color: '#111827' }}>{u.bookings}</td>
                  <td style={{ padding: '16px 20px', fontSize: 15, fontWeight: 600, color: '#374151' }}>₹{u.wallet.toLocaleString()}</td>
                  <td style={{ padding: '16px 20px', fontSize: 14, color: '#9CA3AF' }}>{u.joined}</td>
                  <td style={{ padding: '16px 20px' }}>
                    <span style={{
                      padding: '5px 12px', borderRadius: 8, fontSize: 13, fontWeight: 700,
                      ...(u.isActive
                        ? { background: '#ECFDF5', color: '#059669', border: '1px solid #A7F3D0' }
                        : { background: '#FEF2F2', color: '#DC2626', border: '1px solid #FECACA' })
                    }}>
                      {u.isActive ? 'Active' : 'Blocked'}
                    </span>
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                    <button onClick={() => toggleBlock(u._id)} title={u.isActive ? 'Block user' : 'Unblock user'}
                      style={{ width: 34, height: 34, borderRadius: 8, background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9CA3AF', transition: 'all 150ms' }}
                      onMouseEnter={e => { e.currentTarget.style.background = u.isActive ? '#FEF2F2' : '#ECFDF5'; e.currentTarget.style.color = u.isActive ? '#DC2626' : '#059669' }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#9CA3AF' }}
                    >
                      {u.isActive ? <Ban size={15} /> : <CheckCircle size={15} />}
                    </button>
                  </td>
                </tr>
              ))}
              {displayed.length === 0 && (
                <tr><td colSpan={7} style={{ padding: '60px 0', textAlign: 'center', fontSize: 15, color: '#9CA3AF' }}>No users found</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div style={{ padding: '14px 24px', borderTop: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <p style={{ fontSize: 14, color: '#9CA3AF' }}>{displayed.length} of {users.length} users</p>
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
