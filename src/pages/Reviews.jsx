import { useState } from 'react'
import { Star, Eye, EyeOff, Search, ChevronLeft, ChevronRight } from 'lucide-react'

const MOCK_REVIEWS = [
  { _id: 'r1', user: 'Rahul Sharma', worker: 'Amit Verma',    service: 'Electrician',      rating: 5, comment: 'Excellent work! Very professional and punctual. Fixed all wiring issues perfectly.', date: '19 May 2026', visible: true },
  { _id: 'r2', user: 'Priya Singh',  worker: 'Rakesh Yadav',  service: 'Plumber',          rating: 4, comment: 'Good service, fixed the leakage quickly. Will hire again.',                         date: '18 May 2026', visible: true },
  { _id: 'r3', user: 'Mohit Jain',   worker: 'Sunita Sharma', service: 'Cleaning',         rating: 5, comment: 'Absolutely fantastic! The house is spotless. Highly recommended.',                 date: '18 May 2026', visible: true },
  { _id: 'r4', user: 'Anita Verma',  worker: 'Vikas Kumar',   service: 'Carpenter',        rating: 3, comment: 'Decent work but took longer than expected. Final result is acceptable.',            date: '17 May 2026', visible: true },
  { _id: 'r5', user: 'Suresh Patel', worker: 'Pawan Singh',   service: 'Painter',          rating: 2, comment: 'Not satisfied with the finish. Had to redo some portions myself.',                 date: '17 May 2026', visible: false },
  { _id: 'r6', user: 'Kavita Mehta', worker: 'Neha Patil',    service: 'AC Repair',        rating: 5, comment: 'Neha is an expert! AC is running perfectly now. Very satisfied.',                  date: '16 May 2026', visible: true },
  { _id: 'r7', user: 'Arjun Reddy',  worker: 'Sanjay Singh',  service: 'Appliance Repair', rating: 4, comment: 'Washing machine fixed. Good knowledge of appliances.',                             date: '16 May 2026', visible: true },
]

function Stars({ rating }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={14}
          style={{ color: n <= rating ? '#F59E0B' : '#E5E7EB', fill: n <= rating ? '#F59E0B' : '#E5E7EB' }}
        />
      ))}
    </div>
  )
}

const RATING_FILTERS = [0, 5, 4, 3, 2, 1]

export default function Reviews() {
  const [search, setSearch]             = useState('')
  const [filterRating, setFilterRating] = useState(0)
  const [reviews, setReviews]           = useState(MOCK_REVIEWS)

  const displayed = reviews.filter((r) => {
    const matchSearch = !search ||
      r.user.toLowerCase().includes(search.toLowerCase()) ||
      r.worker.toLowerCase().includes(search.toLowerCase()) ||
      r.service.toLowerCase().includes(search.toLowerCase())
    const matchRating = !filterRating || r.rating === filterRating
    return matchSearch && matchRating
  })

  const toggleVisibility = (id) => {
    setReviews((prev) => prev.map((r) => r._id === id ? { ...r, visible: !r.visible } : r))
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: '#111827', lineHeight: 1 }}>Reviews</h2>
          <p style={{ fontSize: 14, color: '#9CA3AF', marginTop: 6 }}>{reviews.length} total customer reviews</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 14, color: '#9CA3AF', fontWeight: 500 }}>Filter:</span>
          {RATING_FILTERS.map((r) => (
            <button
              key={r}
              onClick={() => setFilterRating(r)}
              style={{
                padding: '8px 16px', borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: 'pointer',
                background: filterRating === r ? '#5B2EFF' : '#fff',
                color: filterRating === r ? '#fff' : '#374151',
                border: filterRating === r ? '1px solid #5B2EFF' : '1px solid #E5E7EB',
              }}
            >
              {r === 0 ? 'All' : `${r}★`}
            </button>
          ))}
        </div>
      </div>

      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div style={{ padding: '18px 24px', borderBottom: '1px solid #F3F4F6' }}>
          <div style={{ position: 'relative', maxWidth: 360 }}>
            <Search size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by user, worker or service..."
              style={{ width: '100%', paddingLeft: 42, paddingRight: 16, paddingTop: 10, paddingBottom: 10, background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, outline: 'none' }}
            />
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                {['Customer', 'Worker', 'Service', 'Rating', 'Review', 'Date', 'Visibility', 'Action'].map((h) => (
                  <th key={h} style={{ padding: '14px 20px', textAlign: 'left', fontSize: 12, fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {displayed.map((r, i) => (
                <tr
                  key={r._id}
                  style={{ borderBottom: i < displayed.length - 1 ? '1px solid #F3F4F6' : 'none' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#FAFAFA'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '16px 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 10, background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563EB', fontSize: 14, fontWeight: 700, flexShrink: 0 }}>
                        {r.user[0]}
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 600, color: '#111827', whiteSpace: 'nowrap' }}>{r.user}</span>
                    </div>
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 10, background: '#F5F3FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#5B2EFF', fontSize: 14, fontWeight: 700, flexShrink: 0 }}>
                        {r.worker[0]}
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 600, color: '#111827', whiteSpace: 'nowrap' }}>{r.worker}</span>
                    </div>
                  </td>
                  <td style={{ padding: '16px 20px', fontSize: 14, color: '#374151', whiteSpace: 'nowrap' }}>{r.service}</td>
                  <td style={{ padding: '16px 20px' }}>
                    <Stars rating={r.rating} />
                    <p style={{ fontSize: 12, color: '#9CA3AF', marginTop: 4 }}>{r.rating} / 5</p>
                  </td>
                  <td style={{ padding: '16px 20px', minWidth: 240, maxWidth: 300 }}>
                    <p style={{ fontSize: 14, color: '#374151', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.5 }}>
                      {r.comment}
                    </p>
                  </td>
                  <td style={{ padding: '16px 20px', fontSize: 14, color: '#9CA3AF', whiteSpace: 'nowrap' }}>{r.date}</td>
                  <td style={{ padding: '16px 20px' }}>
                    <span style={{
                      padding: '5px 12px', borderRadius: 8, fontSize: 13, fontWeight: 700,
                      ...(r.visible
                        ? { background: '#ECFDF5', color: '#059669', border: '1px solid #A7F3D0' }
                        : { background: '#F3F4F6', color: '#9CA3AF', border: '1px solid #E5E7EB' })
                    }}>
                      {r.visible ? 'Visible' : 'Hidden'}
                    </span>
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                    <button
                      onClick={() => toggleVisibility(r._id)}
                      title={r.visible ? 'Hide review' : 'Show review'}
                      style={{ width: 34, height: 34, borderRadius: 8, background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9CA3AF' }}
                      onMouseEnter={e => { e.currentTarget.style.background = r.visible ? '#FEF2F2' : '#ECFDF5'; e.currentTarget.style.color = r.visible ? '#DC2626' : '#059669' }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#9CA3AF' }}
                    >
                      {r.visible ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </td>
                </tr>
              ))}
              {displayed.length === 0 && (
                <tr><td colSpan={8} style={{ padding: '60px 0', textAlign: 'center', fontSize: 15, color: '#9CA3AF' }}>No reviews found</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div style={{ padding: '14px 24px', borderTop: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <p style={{ fontSize: 14, color: '#9CA3AF' }}>{displayed.length} of {reviews.length} reviews</p>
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
