import { useState } from 'react'
import { Plus, Trash2, Save, CheckCircle } from 'lucide-react'

const MOCK_SERVICES = [
  { _id: 's1', name: 'Electrician',     basePrice: 250, active: true },
  { _id: 's2', name: 'Plumber',         basePrice: 300, active: true },
  { _id: 's3', name: 'Carpenter',       basePrice: 280, active: true },
  { _id: 's4', name: 'Cleaning',        basePrice: 150, active: true },
  { _id: 's5', name: 'Painter',         basePrice: 350, active: true },
  { _id: 's6', name: 'AC Repair',       basePrice: 400, active: true },
  { _id: 's7', name: 'Appliance Repair',basePrice: 350, active: false },
]

const SVC_COLORS = [
  { bg: '#FFF7ED', color: '#EA580C' },
  { bg: '#EFF6FF', color: '#2563EB' },
  { bg: '#ECFDF5', color: '#059669' },
  { bg: '#F0F9FF', color: '#0284C7' },
  { bg: '#FDF2F8', color: '#C026D3' },
  { bg: '#F5F3FF', color: '#5B2EFF' },
  { bg: '#F5F3FF', color: '#7C3AED' },
]

const INFO = [
  { label: 'Platform Name', value: 'Fixora' },
  { label: 'Version',       value: '1.0.0' },
  { label: 'Support Email', value: 'support@fixora.com' },
  { label: 'Support Phone', value: '+91 98765 43210' },
]

export default function Settings() {
  const [services, setServices]               = useState(MOCK_SERVICES)
  const [newService, setNewService]           = useState({ name: '', basePrice: '' })
  const [commission, setCommission]           = useState('10')
  const [commissionSaved, setCommissionSaved] = useState(false)
  const [adding, setAdding]                   = useState(false)

  const addService = () => {
    if (!newService.name.trim() || !newService.basePrice) return
    setServices((prev) => [
      ...prev,
      { _id: `s${Date.now()}`, name: newService.name.trim(), basePrice: Number(newService.basePrice), active: true },
    ])
    setNewService({ name: '', basePrice: '' })
    setAdding(false)
  }

  const deleteService = (id) => setServices((prev) => prev.filter((s) => s._id !== id))
  const toggleActive  = (id) => setServices((prev) => prev.map((s) => s._id === id ? { ...s, active: !s.active } : s))

  const saveCommission = () => {
    setCommissionSaved(true)
    setTimeout(() => setCommissionSaved(false), 2500)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 860 }}>
      <div>
        <h2 style={{ fontSize: 26, fontWeight: 800, color: '#111827', lineHeight: 1 }}>Settings</h2>
        <p style={{ fontSize: 14, color: '#9CA3AF', marginTop: 6 }}>Configure platform preferences and service categories</p>
      </div>

      {/* Commission Rate */}
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', padding: '24px 28px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <h3 style={{ fontSize: 17, fontWeight: 700, color: '#111827', marginBottom: 6 }}>Commission Rate</h3>
        <p style={{ fontSize: 14, color: '#9CA3AF', marginBottom: 20 }}>Percentage deducted from each booking as platform fee</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative' }}>
            <input
              type="number"
              min="1"
              max="50"
              value={commission}
              onChange={(e) => setCommission(e.target.value)}
              style={{ width: 130, paddingLeft: 20, paddingRight: 40, paddingTop: 12, paddingBottom: 12, background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 12, fontSize: 20, fontWeight: 800, color: '#111827', outline: 'none' }}
            />
            <span style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', fontSize: 16, color: '#9CA3AF', fontWeight: 700 }}>%</span>
          </div>
          <button
            onClick={saveCommission}
            style={{
              display: 'flex', alignItems: 'center', gap: 8, padding: '12px 24px', borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: 'pointer', border: 'none',
              background: commissionSaved ? '#10B981' : '#5B2EFF',
              color: '#fff',
            }}
          >
            {commissionSaved ? <CheckCircle size={16} /> : <Save size={16} />}
            {commissionSaved ? 'Saved!' : 'Save Changes'}
          </button>
          <p style={{ fontSize: 14, color: '#9CA3AF' }}>
            Current: <strong style={{ color: '#374151' }}>{commission}% per booking</strong>
          </p>
        </div>
      </div>

      {/* Service Categories */}
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div style={{ padding: '20px 28px', borderBottom: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: 17, fontWeight: 700, color: '#111827' }}>Service Categories</h3>
            <p style={{ fontSize: 14, color: '#9CA3AF', marginTop: 4 }}>
              {services.filter((s) => s.active).length} active · {services.length} total
            </p>
          </div>
          <button
            onClick={() => setAdding((v) => !v)}
            style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 18px', background: '#5B2EFF', color: '#fff', borderRadius: 10, fontSize: 14, fontWeight: 700, border: 'none', cursor: 'pointer' }}
          >
            <Plus size={15} />
            Add Service
          </button>
        </div>

        {adding && (
          <div style={{ padding: '20px 28px', borderBottom: '1px solid #F3F4F6', background: '#F9FAFB' }}>
            <p style={{ fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 12 }}>New Service</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <input
                value={newService.name}
                onChange={(e) => setNewService((p) => ({ ...p, name: e.target.value }))}
                placeholder="Service name (e.g. Welder)"
                style={{ flex: '1 1 200px', padding: '12px 16px', background: '#fff', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, outline: 'none' }}
              />
              <div style={{ position: 'relative', width: 160 }}>
                <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 14, color: '#9CA3AF', fontWeight: 500 }}>₹</span>
                <input
                  type="number"
                  value={newService.basePrice}
                  onChange={(e) => setNewService((p) => ({ ...p, basePrice: e.target.value }))}
                  placeholder="Base price/hr"
                  style={{ width: '100%', paddingLeft: 30, paddingRight: 12, paddingTop: 12, paddingBottom: 12, background: '#fff', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, outline: 'none' }}
                />
              </div>
              <button onClick={addService} style={{ padding: '12px 20px', background: '#5B2EFF', color: '#fff', borderRadius: 10, fontSize: 14, fontWeight: 700, border: 'none', cursor: 'pointer' }}>
                Add
              </button>
              <button onClick={() => setAdding(false)} style={{ padding: '12px 20px', background: '#F3F4F6', color: '#374151', borderRadius: 10, fontSize: 14, fontWeight: 600, border: 'none', cursor: 'pointer' }}>
                Cancel
              </button>
            </div>
          </div>
        )}

        <div>
          {services.map((s, i) => {
            const c = SVC_COLORS[i % SVC_COLORS.length]
            return (
              <div
                key={s._id}
                style={{ padding: '16px 28px', display: 'flex', alignItems: 'center', gap: 16, borderBottom: i < services.length - 1 ? '1px solid #F3F4F6' : 'none' }}
                onMouseEnter={e => e.currentTarget.style.background = '#FAFAFA'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{ width: 42, height: 42, borderRadius: 12, background: c.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: c.color, fontSize: 15, fontWeight: 700, flexShrink: 0 }}>
                  {s.name[0]}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 15, fontWeight: 600, color: '#111827' }}>{s.name}</p>
                  <p style={{ fontSize: 13, color: '#9CA3AF', marginTop: 3 }}>Base price: ₹{s.basePrice}/hr</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  {/* Toggle switch */}
                  <button
                    onClick={() => toggleActive(s._id)}
                    style={{
                      position: 'relative', width: 44, height: 24, borderRadius: 9999,
                      background: s.active ? '#5B2EFF' : '#D1D5DB',
                      border: 'none', cursor: 'pointer', flexShrink: 0,
                      transition: 'background 200ms ease',
                    }}
                  >
                    <span style={{
                      position: 'absolute', top: 3, left: s.active ? 23 : 3,
                      width: 18, height: 18, borderRadius: '50%', background: '#fff',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                      transition: 'left 200ms ease',
                    }} />
                  </button>
                  <span style={{ fontSize: 13, fontWeight: 700, color: s.active ? '#059669' : '#9CA3AF', width: 56 }}>
                    {s.active ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <button
                  onClick={() => deleteService(s._id)}
                  style={{ width: 34, height: 34, borderRadius: 8, background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#D1D5DB' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#FEF2F2'; e.currentTarget.style.color = '#DC2626' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#D1D5DB' }}
                  title="Remove service"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            )
          })}
        </div>
      </div>

      {/* Platform Info */}
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', padding: '24px 28px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <h3 style={{ fontSize: 17, fontWeight: 700, color: '#111827', marginBottom: 20 }}>Platform Information</h3>
        <div className="rg-2" style={{ display: 'grid', gap: 16 }}>
          {INFO.map(({ label, value }) => (
            <div key={label} style={{ background: '#F9FAFB', borderRadius: 12, padding: '14px 18px' }}>
              <p style={{ fontSize: 12, color: '#9CA3AF', fontWeight: 500, marginBottom: 6 }}>{label}</p>
              <p style={{ fontSize: 15, fontWeight: 700, color: '#111827' }}>{value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
