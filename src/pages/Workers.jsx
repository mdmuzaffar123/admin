import { useState } from 'react'
import {
  CheckCircle, XCircle, Star, ShieldCheck, Search,
  ChevronLeft, ChevronRight, X, Pencil, Plus, UserPlus,
} from 'lucide-react'

const SERVICE_OPTIONS = ['Electrician', 'Plumber', 'Carpenter', 'Cleaning', 'Painter', 'AC Repair', 'Appliance Repair', 'House Keeper']

const INIT_WORKERS = [
  { _id: '1', name: 'Amit Verma',    phone: '9876543210', email: 'amit@fixora.com',    location: 'Sector 12, Noida',       services: ['Electrician'],                    rating: 4.8, reviews: 126, jobs: 450, trust: 92, price: 250, status: 'approved', exp: 5, available: true,  joined: '12 Jan 2024', bio: 'Certified electrician with 5+ years of residential and commercial wiring experience.' },
  { _id: '2', name: 'Rakesh Yadav',  phone: '9876543211', email: 'rakesh@fixora.com',  location: 'Indirapuram, Ghaziabad', services: ['Plumber'],                        rating: 4.6, reviews: 98,  jobs: 320, trust: 85, price: 300, status: 'approved', exp: 7, available: true,  joined: '22 Feb 2024', bio: 'Expert plumber specialising in pipe fitting, leak repair, and bathroom installations.' },
  { _id: '3', name: 'Sanjay Singh',  phone: '9876543212', email: 'sanjay@fixora.com',  location: 'Vasundhara, Ghaziabad',  services: ['Electrician', 'Appliance Repair'], rating: 4.5, reviews: 76,  jobs: 210, trust: 78, price: 200, status: 'pending',  exp: 3, available: false, joined: '5 Mar 2024',  bio: 'Multi-skilled technician handling electrical faults and home appliance servicing.' },
  { _id: '4', name: 'Vikas Kumar',   phone: '9876543213', email: 'vikas@fixora.com',   location: 'Raj Nagar Ext, GZB',     services: ['Carpenter'],                      rating: 4.4, reviews: 59,  jobs: 180, trust: 74, price: 280, status: 'pending',  exp: 4, available: true,  joined: '18 Mar 2024', bio: 'Skilled carpenter for furniture making, repairs, and custom woodwork.' },
  { _id: '5', name: 'Sunita Sharma', phone: '9876543214', email: 'sunita@fixora.com',  location: 'Crossings Republik',     services: ['Cleaning', 'House Keeper'],        rating: 4.7, reviews: 112, jobs: 390, trust: 88, price: 150, status: 'approved', exp: 6, available: true,  joined: '2 Apr 2024',  bio: 'Professional home cleaning expert with attention to detail and 6 years of experience.' },
  { _id: '6', name: 'Pawan Singh',   phone: '9876543215', email: 'pawan@fixora.com',   location: 'Sector 62, Noida',       services: ['Painter'],                        rating: 4.3, reviews: 45,  jobs: 130, trust: 70, price: 350, status: 'rejected', exp: 2, available: false, joined: '14 Apr 2024', bio: 'Residential painter with experience in interior and exterior paint jobs.' },
  { _id: '7', name: 'Neha Patil',    phone: '9876543216', email: 'neha@fixora.com',    location: 'Sector 18, Noida',       services: ['AC Repair', 'Appliance Repair'],  rating: 4.9, reviews: 201, jobs: 520, trust: 96, price: 400, status: 'approved', exp: 8, available: true,  joined: '30 Apr 2024', bio: 'Top-rated AC technician and appliance repair specialist with 8 years of field experience.' },
]

const STATUS_STYLE = {
  approved: { background: '#ECFDF5', color: '#059669', border: '1px solid #A7F3D0' },
  pending:  { background: '#FFFBEB', color: '#D97706', border: '1px solid #FDE68A' },
  rejected: { background: '#FEF2F2', color: '#DC2626', border: '1px solid #FECACA' },
}

const TRUST_COLOR = (t) => t >= 80 ? '#059669' : t >= 60 ? '#D97706' : '#DC2626'
const FILTER_KEYS = ['', 'pending', 'approved', 'rejected']

const BLANK_FORM = { name: '', phone: '', email: '', location: '', services: [], exp: '', price: '', bio: '', available: true }

/* ─── Profile view modal ─── */
function ProfileModal({ w, onClose, onEdit }) {
  if (!w) return null
  const trustColor = TRUST_COLOR(w.trust)
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(3px)' }} onClick={onClose}>
      <div style={{ background: '#fff', borderRadius: 16, width: '100%', maxWidth: 460, maxHeight: '88vh', display: 'flex', flexDirection: 'column', boxShadow: '0 8px 32px rgba(0,0,0,0.14)', overflow: 'hidden' }} onClick={e => e.stopPropagation()}>

        {/* Fixed header */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
          <div style={{ width: 46, height: 46, borderRadius: 12, background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 800, color: '#374151', flexShrink: 0 }}>
            {w.name[0]}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 16, fontWeight: 700, color: '#111827', lineHeight: 1.2 }}>{w.name}</p>
            <p style={{ fontSize: 13, color: '#6B7280', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{w.services.join(' · ')}</p>
          </div>
          <span style={{ padding: '4px 10px', borderRadius: 6, fontSize: 12, fontWeight: 700, textTransform: 'capitalize', flexShrink: 0, ...STATUS_STYLE[w.status] }}>{w.status}</span>
          <button onClick={onClose} style={{ width: 30, height: 30, borderRadius: 7, background: '#F9FAFB', border: '1px solid #E5E7EB', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B7280', flexShrink: 0 }}><X size={13} /></button>
        </div>

        {/* Scrollable body */}
        <div style={{ overflowY: 'auto', flex: 1, padding: '16px 20px' }}>

          {/* 4 stat boxes */}
          <div className="rg-4" style={{ display: 'grid', gap: 10, marginBottom: 16 }}>
            {[
              { label: 'Rating',  value: w.rating },
              { label: 'Jobs',    value: w.jobs },
              { label: 'Exp.',    value: `${w.exp}y` },
              { label: '₹/hr',    value: `₹${w.price}` },
            ].map(({ label, value }) => (
              <div key={label} style={{ textAlign: 'center', padding: '10px 6px', background: '#F9FAFB', borderRadius: 10, border: '1px solid #F3F4F6' }}>
                <p style={{ fontSize: 17, fontWeight: 800, color: '#111827', lineHeight: 1 }}>{value}</p>
                <p style={{ fontSize: 11, color: '#9CA3AF', marginTop: 4, fontWeight: 500 }}>{label}</p>
              </div>
            ))}
          </div>

          {/* Details table */}
          <div style={{ border: '1px solid #F3F4F6', borderRadius: 10, overflow: 'hidden', marginBottom: 14 }}>
            {[
              { label: 'Phone',       value: w.phone },
              { label: 'Email',       value: w.email },
              { label: 'Location',    value: w.location },
              { label: 'Joined',      value: w.joined },
              { label: 'Availability',value: w.available ? 'Available' : 'Not available' },
            ].map(({ label, value }, i, arr) => (
              <div key={label} style={{ display: 'flex', padding: '9px 14px', borderBottom: i < arr.length - 1 ? '1px solid #F3F4F6' : 'none', background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}>
                <span style={{ width: 110, fontSize: 13, color: '#9CA3AF', fontWeight: 500, flexShrink: 0 }}>{label}</span>
                <span style={{ fontSize: 13, color: '#111827', fontWeight: 500 }}>{value}</span>
              </div>
            ))}
          </div>

          {/* Services */}
          <div style={{ marginBottom: 14 }}>
            <p style={{ fontSize: 11, fontWeight: 600, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 8 }}>Services</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {w.services.map((s) => (
                <span key={s} style={{ padding: '4px 12px', background: '#F3F4F6', color: '#374151', fontSize: 13, fontWeight: 500, borderRadius: 6 }}>{s}</span>
              ))}
            </div>
          </div>

          {/* Trust score */}
          <div style={{ marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.07em' }}>Trust Score</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: trustColor }}>{w.trust} / 100</span>
            </div>
            <div style={{ height: 6, background: '#F3F4F6', borderRadius: 9999 }}>
              <div style={{ height: 6, borderRadius: 9999, width: `${w.trust}%`, background: trustColor }} />
            </div>
          </div>

          {/* Bio */}
          <div style={{ padding: '10px 14px', background: '#F9FAFB', borderRadius: 10, border: '1px solid #F3F4F6', marginBottom: 4 }}>
            <p style={{ fontSize: 11, fontWeight: 600, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 5 }}>About</p>
            <p style={{ fontSize: 13, color: '#374151', lineHeight: 1.6 }}>{w.bio}</p>
          </div>
        </div>

        {/* Fixed footer actions */}
        <div style={{ padding: '12px 20px', borderTop: '1px solid #F3F4F6', display: 'flex', gap: 8, flexShrink: 0 }}>
          <button
            onClick={() => onEdit(w)}
            style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, padding: '10px 0', background: '#5B2EFF', color: '#fff', border: 'none', borderRadius: 9, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}
          >
            <Pencil size={14} /> Edit Details
          </button>
          {w.status === 'pending' && (
            <>
              <button onClick={() => null} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, padding: '10px 0', background: '#059669', color: '#fff', border: 'none', borderRadius: 9, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
                <ShieldCheck size={14} /> Approve
              </button>
              <button onClick={() => null} style={{ padding: '10px 16px', background: '#FEF2F2', color: '#DC2626', border: '1px solid #FECACA', borderRadius: 9, fontSize: 14, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                <XCircle size={14} /> Reject
              </button>
            </>
          )}
          {w.status !== 'pending' && (
            <button onClick={onClose} style={{ padding: '10px 20px', background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 9, fontSize: 14, fontWeight: 600, color: '#374151', cursor: 'pointer' }}>
              Close
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

/* ─── Add / Edit form modal ─── */
function WorkerFormModal({ mode, initial, onClose, onSave }) {
  const [form, setForm] = useState(initial || BLANK_FORM)
  const set = (key, val) => setForm(p => ({ ...p, [key]: val }))

  const toggleService = (s) => {
    setForm(p => ({
      ...p,
      services: p.services.includes(s) ? p.services.filter(x => x !== s) : [...p.services, s],
    }))
  }

  const handleSave = () => {
    if (!form.name.trim() || !form.phone.trim() || !form.services.length) return
    onSave(form)
  }

  const Field = ({ label, children }) => (
    <div style={{ marginBottom: 14 }}>
      <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>{label}</label>
      {children}
    </div>
  )

  const inputStyle = { width: '100%', padding: '9px 12px', background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 14, color: '#111827', outline: 'none', boxSizing: 'border-box' }

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(3px)' }} onClick={onClose}>
      <div style={{ background: '#fff', borderRadius: 16, width: '100%', maxWidth: 460, maxHeight: '90vh', display: 'flex', flexDirection: 'column', boxShadow: '0 8px 32px rgba(0,0,0,0.14)', overflow: 'hidden' }} onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 9, background: '#F5F3FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {mode === 'add' ? <UserPlus size={15} style={{ color: '#5B2EFF' }} /> : <Pencil size={14} style={{ color: '#5B2EFF' }} />}
            </div>
            <div>
              <p style={{ fontSize: 15, fontWeight: 700, color: '#111827' }}>{mode === 'add' ? 'Add New Worker' : 'Edit Worker'}</p>
              <p style={{ fontSize: 12, color: '#9CA3AF', marginTop: 1 }}>{mode === 'add' ? 'Create a worker account manually' : `Editing ${initial?.name}`}</p>
            </div>
          </div>
          <button onClick={onClose} style={{ width: 30, height: 30, borderRadius: 7, background: '#F9FAFB', border: '1px solid #E5E7EB', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B7280' }}><X size={13} /></button>
        </div>

        {/* Scrollable form body */}
        <div style={{ overflowY: 'auto', flex: 1, padding: '18px 20px' }}>
          <div className="rg-2" style={{ display: 'grid', gap: '0 12px' }}>
            <Field label="Full Name *">
              <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Rajesh Kumar" style={inputStyle} />
            </Field>
            <Field label="Phone Number *">
              <input value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="10-digit number" style={inputStyle} />
            </Field>
            <Field label="Email Address">
              <input value={form.email} onChange={e => set('email', e.target.value)} placeholder="email@example.com" style={inputStyle} />
            </Field>
            <Field label="Location">
              <input value={form.location} onChange={e => set('location', e.target.value)} placeholder="City / Area" style={inputStyle} />
            </Field>
            <Field label="Experience (years)">
              <input type="number" min="0" value={form.exp} onChange={e => set('exp', e.target.value)} placeholder="e.g. 3" style={inputStyle} />
            </Field>
            <Field label="Base Rate (₹/hr)">
              <input type="number" min="0" value={form.price} onChange={e => set('price', e.target.value)} placeholder="e.g. 250" style={inputStyle} />
            </Field>
          </div>

          <Field label="Services Offered *">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
              {SERVICE_OPTIONS.map((s) => {
                const active = form.services.includes(s)
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleService(s)}
                    style={{
                      padding: '6px 13px', borderRadius: 7, fontSize: 13, fontWeight: 500, cursor: 'pointer',
                      background: active ? '#5B2EFF' : '#F3F4F6',
                      color: active ? '#fff' : '#374151',
                      border: active ? '1px solid #5B2EFF' : '1px solid #E5E7EB',
                    }}
                  >
                    {s}
                  </button>
                )
              })}
            </div>
          </Field>

          <Field label="About / Bio">
            <textarea
              value={form.bio}
              onChange={e => set('bio', e.target.value)}
              placeholder="Short description about the worker..."
              rows={3}
              style={{ ...inputStyle, resize: 'none', lineHeight: 1.5 }}
            />
          </Field>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <button
              type="button"
              onClick={() => set('available', !form.available)}
              style={{ position: 'relative', width: 40, height: 22, borderRadius: 9999, background: form.available ? '#5B2EFF' : '#D1D5DB', border: 'none', cursor: 'pointer', transition: 'background 200ms', flexShrink: 0 }}
            >
              <span style={{ position: 'absolute', top: 3, left: form.available ? 21 : 3, width: 16, height: 16, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.2)', transition: 'left 200ms' }} />
            </button>
            <span style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>Mark as available</span>
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding: '12px 20px', borderTop: '1px solid #F3F4F6', display: 'flex', gap: 8, flexShrink: 0 }}>
          <button onClick={onClose} style={{ padding: '10px 20px', background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 9, fontSize: 14, fontWeight: 600, color: '#374151', cursor: 'pointer' }}>
            Cancel
          </button>
          <button
            onClick={handleSave}
            style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, padding: '10px 0', background: '#5B2EFF', color: '#fff', border: 'none', borderRadius: 9, fontSize: 14, fontWeight: 700, cursor: 'pointer' }}
          >
            {mode === 'add' ? <><Plus size={14} /> Create Worker</> : <><CheckCircle size={14} /> Save Changes</>}
          </button>
        </div>
      </div>
    </div>
  )
}

/* ─── Main page ─── */
export default function Workers() {
  const [filter, setFilter]     = useState('')
  const [search, setSearch]     = useState('')
  const [workers, setWorkers]   = useState(INIT_WORKERS)
  const [viewing, setViewing]   = useState(null)
  const [formMode, setFormMode] = useState(null)  // 'add' | 'edit'
  const [editTarget, setEditTarget] = useState(null)

  const displayed = workers.filter((w) => {
    const matchFilter = !filter || w.status === filter
    const matchSearch = !search || w.name.toLowerCase().includes(search.toLowerCase()) || w.phone.includes(search)
    return matchFilter && matchSearch
  })

  const openEdit = (w) => {
    setViewing(null)
    setEditTarget(w)
    setFormMode('edit')
  }

  const openAdd = () => {
    setEditTarget(null)
    setFormMode('add')
  }

  const saveWorker = (form) => {
    if (formMode === 'add') {
      const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
      setWorkers(prev => [...prev, {
        ...form,
        _id: String(Date.now()),
        exp: Number(form.exp) || 0,
        price: Number(form.price) || 0,
        rating: 0, reviews: 0, jobs: 0, trust: 60,
        status: 'approved',
        joined: today,
      }])
    } else {
      setWorkers(prev => prev.map(w => w._id === editTarget._id ? { ...w, ...form, exp: Number(form.exp), price: Number(form.price) } : w))
    }
    setFormMode(null)
    setEditTarget(null)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Top bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: '#111827', lineHeight: 1 }}>Workers</h2>
          <p style={{ fontSize: 14, color: '#9CA3AF', marginTop: 6 }}>{workers.length} registered service professionals</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {FILTER_KEYS.map((s) => (
            <button key={s} onClick={() => setFilter(s)} style={{
              padding: '9px 18px', borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: 'pointer',
              background: filter === s ? '#5B2EFF' : '#fff',
              color: filter === s ? '#fff' : '#374151',
              border: filter === s ? '1px solid #5B2EFF' : '1px solid #E5E7EB',
            }}>
              {s ? s.charAt(0).toUpperCase() + s.slice(1) : 'All'}
            </button>
          ))}
        </div>
      </div>

      {/* Table card */}
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        {/* Search + Add Worker */}
        <div style={{ padding: '16px 24px', borderBottom: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ position: 'relative', maxWidth: 340, flex: 1 }}>
            <Search size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or phone..."
              style={{ width: '100%', paddingLeft: 42, paddingRight: 16, paddingTop: 10, paddingBottom: 10, background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, outline: 'none' }}
            />
          </div>
          <button
            onClick={openAdd}
            style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 18px', background: '#5B2EFF', color: '#fff', border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: 'pointer', flexShrink: 0 }}
            onMouseEnter={e => e.currentTarget.style.background = '#4520CC'}
            onMouseLeave={e => e.currentTarget.style.background = '#5B2EFF'}
          >
            <Plus size={15} /> Add Worker
          </button>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                {['Worker', 'Services', 'Rating', 'Jobs Done', 'Trust Score', 'Rate / hr', 'Status', 'Edit'].map((h) => (
                  <th key={h} style={{ padding: '13px 20px', textAlign: 'left', fontSize: 12, fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {displayed.map((w, i) => (
                <tr
                  key={w._id}
                  onClick={() => setViewing(w)}
                  style={{ borderBottom: i < displayed.length - 1 ? '1px solid #F3F4F6' : 'none', cursor: 'pointer' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#F9FAFB'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '15px 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ width: 40, height: 40, borderRadius: 11, background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#374151', fontSize: 15, fontWeight: 700, flexShrink: 0 }}>
                        {w.name[0]}
                      </div>
                      <div>
                        <p style={{ fontSize: 14, fontWeight: 600, color: '#111827' }}>{w.name}</p>
                        <p style={{ fontSize: 13, color: '#9CA3AF', marginTop: 1 }}>{w.phone}</p>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '15px 20px' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                      {w.services.slice(0, 2).map((s) => (
                        <span key={s} style={{ padding: '3px 9px', background: '#F3F4F6', color: '#374151', fontSize: 12, fontWeight: 500, borderRadius: 5 }}>{s}</span>
                      ))}
                    </div>
                  </td>
                  <td style={{ padding: '15px 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Star size={13} style={{ color: '#F59E0B', fill: '#F59E0B' }} />
                      <span style={{ fontSize: 14, fontWeight: 700, color: '#111827' }}>{w.rating}</span>
                      <span style={{ fontSize: 12, color: '#9CA3AF' }}>({w.reviews})</span>
                    </div>
                  </td>
                  <td style={{ padding: '15px 20px', fontSize: 14, fontWeight: 700, color: '#111827' }}>{w.jobs}</td>
                  <td style={{ padding: '15px 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ flex: 1, height: 5, background: '#F3F4F6', borderRadius: 3, minWidth: 56 }}>
                        <div style={{ height: 5, borderRadius: 3, width: `${w.trust}%`, background: TRUST_COLOR(w.trust) }} />
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 700, color: TRUST_COLOR(w.trust), minWidth: 24 }}>{w.trust}</span>
                    </div>
                  </td>
                  <td style={{ padding: '15px 20px', fontSize: 14, fontWeight: 600, color: '#374151' }}>₹{w.price}</td>
                  <td style={{ padding: '15px 20px' }}>
                    <span style={{ padding: '4px 10px', borderRadius: 7, fontSize: 12, fontWeight: 700, textTransform: 'capitalize', ...STATUS_STYLE[w.status] }}>
                      {w.status}
                    </span>
                  </td>
                  <td style={{ padding: '15px 20px' }} onClick={e => e.stopPropagation()}>
                    <button
                      onClick={() => openEdit(w)}
                      title="Edit worker"
                      style={{ width: 32, height: 32, borderRadius: 8, background: '#F9FAFB', border: '1px solid #E5E7EB', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B7280' }}
                      onMouseEnter={e => { e.currentTarget.style.background = '#F5F3FF'; e.currentTarget.style.color = '#5B2EFF'; e.currentTarget.style.borderColor = '#DDD6FE' }}
                      onMouseLeave={e => { e.currentTarget.style.background = '#F9FAFB'; e.currentTarget.style.color = '#6B7280'; e.currentTarget.style.borderColor = '#E5E7EB' }}
                    >
                      <Pencil size={13} />
                    </button>
                  </td>
                </tr>
              ))}
              {displayed.length === 0 && (
                <tr><td colSpan={8} style={{ padding: '60px 0', textAlign: 'center', fontSize: 15, color: '#9CA3AF' }}>No workers found</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div style={{ padding: '13px 24px', borderTop: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <p style={{ fontSize: 14, color: '#9CA3AF' }}>{displayed.length} of {workers.length} workers</p>
          <div style={{ display: 'flex', gap: 4 }}>
            <button style={{ width: 34, height: 34, borderRadius: 8, background: 'transparent', border: '1px solid #E5E7EB', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B7280' }}><ChevronLeft size={15} /></button>
            <button style={{ width: 34, height: 34, borderRadius: 8, background: '#5B2EFF', border: 'none', cursor: 'pointer', color: '#fff', fontSize: 14, fontWeight: 700 }}>1</button>
            <button style={{ width: 34, height: 34, borderRadius: 8, background: 'transparent', border: '1px solid #E5E7EB', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B7280' }}><ChevronRight size={15} /></button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <ProfileModal w={viewing} onClose={() => setViewing(null)} onEdit={openEdit} />
      {formMode && (
        <WorkerFormModal
          mode={formMode}
          initial={formMode === 'edit' ? editTarget : null}
          onClose={() => { setFormMode(null); setEditTarget(null) }}
          onSave={saveWorker}
        />
      )}
    </div>
  )
}
