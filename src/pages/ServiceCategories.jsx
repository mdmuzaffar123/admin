import { useState } from 'react'
import { Plus, Trash2, Save, CheckCircle, Search, Filter } from 'lucide-react'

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

export default function ServiceCategories() {
  const [services, setServices]               = useState(MOCK_SERVICES)
  const [newService, setNewService]           = useState({ name: '', basePrice: '' })
  const [adding, setAdding]                   = useState(false)
  const [commission, setCommission]           = useState('10')
  const [commissionSaved, setCommissionSaved] = useState(false)
  const [serviceCommissions, setServiceCommissions] = useState({
    's1': '10', 's2': '10', 's3': '10', 's4': '10', 's5': '10', 's6': '10', 's7': '10'
  })
  const [selectedService, setSelectedService] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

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

  const updateServiceCommission = (serviceId, rate) => {
    setServiceCommissions(prev => ({ ...prev, [serviceId]: rate }))
  }

  const applyCommissionToAll = () => {
    const newCommissions = {}
    services.forEach(s => {
      newCommissions[s._id] = commission
    })
    setServiceCommissions(newCommissions)
    setCommissionSaved(true)
    setTimeout(() => setCommissionSaved(false), 2500)
  }

  const calculateEarnings = (basePrice, commissionRate) => {
    return (basePrice * commissionRate / 100).toFixed(2)
  }

  const filteredServices = services.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterStatus === 'all' ? true : (filterStatus === 'active' ? s.active : !s.active)
    return matchesSearch && matchesFilter
  })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h2 style={{ fontSize: 26, fontWeight: 800, color: '#111827', lineHeight: 1 }}>Service Categories</h2>
        <p style={{ fontSize: 14, color: '#9CA3AF', marginTop: 6 }}>Manage service categories, pricing, and commission rates</p>
      </div>

      {/* Commission Rate */}
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', padding: '24px 28px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <h3 style={{ fontSize: 17, fontWeight: 700, color: '#111827', marginBottom: 6 }}>Commission Management</h3>
        <p style={{ fontSize: 14, color: '#9CA3AF', marginBottom: 20 }}>Set commission rates for each service category</p>

        {/* Global Commission Rate */}
        <div style={{ background: '#F9FAFB', borderRadius: 12, padding: '20px', marginBottom: 24, border: '1px solid #F3F4F6', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20, alignItems: 'end' }}>
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 8 }}>Global Commission Rate</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ position: 'relative' }}>
                <input
                  type="number"
                  min="1"
                  max="50"
                  value={commission}
                  onChange={(e) => setCommission(e.target.value)}
                  style={{ width: 100, paddingLeft: 14, paddingRight: 32, paddingTop: 10, paddingBottom: 10, background: '#fff', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 16, fontWeight: 700, color: '#111827', outline: 'none' }}
                />
                <span style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', fontSize: 14, color: '#9CA3AF', fontWeight: 700 }}>%</span>
              </div>
              <button
                onClick={applyCommissionToAll}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px', borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer', border: 'none',
                  background: '#5B2EFF', color: '#fff',
                }}
              >
                Apply to All
              </button>
            </div>
          </div>

          <div style={{ textAlign: 'center', borderLeft: '1px solid #E5E7EB', paddingLeft: 20 }}>
            <p style={{ fontSize: 12, color: '#9CA3AF', fontWeight: 500, marginBottom: 8 }}>Average Rate</p>
            <p style={{ fontSize: 24, fontWeight: 800, color: '#5B2EFF' }}>
              {(Object.values(serviceCommissions).reduce((a, b) => a + Number(b), 0) / Object.keys(serviceCommissions).length).toFixed(1)}%
            </p>
          </div>

          <div style={{ textAlign: 'center', borderLeft: '1px solid #E5E7EB', paddingLeft: 20 }}>
            <p style={{ fontSize: 12, color: '#9CA3AF', fontWeight: 500, marginBottom: 8 }}>Active Services</p>
            <p style={{ fontSize: 24, fontWeight: 800, color: '#059669' }}>
              {services.filter(s => s.active).length}/{services.length}
            </p>
          </div>
        </div>

        {/* Search & Filter */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <div style={{ position: 'relative', flex: 1, maxWidth: 300 }}>
            <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
            <input
              type="text"
              placeholder="Search services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ width: '100%', paddingLeft: 36, paddingRight: 12, paddingTop: 10, paddingBottom: 10, background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 13, outline: 'none' }}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#F9FAFB', borderRadius: 10, border: '1px solid #E5E7EB', padding: '8px 12px' }}>
            <Filter size={16} style={{ color: '#6B7280' }} />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              style={{ background: 'transparent', border: 'none', fontSize: 13, fontWeight: 600, color: '#374151', outline: 'none', cursor: 'pointer' }}
            >
              <option value="all">All Services</option>
              <option value="active">Active Only</option>
              <option value="inactive">Inactive Only</option>
            </select>
          </div>
        </div>

        {/* Service Rate List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filteredServices.length === 0 ? (
            <p style={{ textAlign: 'center', padding: '20px', color: '#9CA3AF', fontSize: 14 }}>No services found</p>
          ) : (
            filteredServices.map((service) => {
              const rate = serviceCommissions[service._id] || commission
              const earnings = calculateEarnings(service.basePrice, rate)
              return (
                <div
                  key={service._id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '14px 16px',
                    background: '#F9FAFB',
                    borderRadius: 12,
                    border: '1px solid #E5E7EB',
                    transition: 'all 200ms ease',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#F0F9FF'; e.currentTarget.style.borderColor = '#BFDBFE' }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#F9FAFB'; e.currentTarget.style.borderColor = '#E5E7EB' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: '#5B2EFF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 14 }}>
                      {service.name[0]}
                    </div>
                    <div>
                      <p style={{ fontSize: 14, fontWeight: 600, color: '#111827' }}>{service.name}</p>
                      <p style={{ fontSize: 12, color: '#9CA3AF', marginTop: 2 }}>Base: ₹{service.basePrice}/hr</p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{ textAlign: 'center' }}>
                      <p style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 500, marginBottom: 4 }}>Commission</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <input
                          type="number"
                          min="1"
                          max="50"
                          value={rate}
                          onChange={(e) => updateServiceCommission(service._id, e.target.value)}
                          style={{ width: 60, paddingLeft: 8, paddingRight: 8, paddingTop: 6, paddingBottom: 6, background: '#fff', border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 13, fontWeight: 700, color: '#111827', outline: 'none', textAlign: 'center' }}
                        />
                        <span style={{ fontSize: 12, fontWeight: 700, color: '#9CA3AF' }}>%</span>
                      </div>
                    </div>

                    <div style={{ textAlign: 'center', minWidth: 80 }}>
                      <p style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 500, marginBottom: 4 }}>Per Booking</p>
                      <p style={{ fontSize: 14, fontWeight: 700, color: '#059669' }}>₹{earnings}</p>
                    </div>

                    <div style={{ textAlign: 'center', minWidth: 70 }}>
                      <p style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 500, marginBottom: 4 }}>Status</p>
                      <span style={{ fontSize: 12, fontWeight: 700, color: service.active ? '#059669' : '#9CA3AF' }}>
                        {service.active ? 'Active' : 'Off'}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>

      {/* Service Categories */}
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div style={{ padding: '20px 28px', borderBottom: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: 17, fontWeight: 700, color: '#111827' }}>All Services</h3>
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
    </div>
  )
}
