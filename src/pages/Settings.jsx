import { useState } from 'react'
import { Plus, Trash2, Edit2, Lock, Mail, Phone, Shield, Eye, EyeOff } from 'lucide-react'

const INFO = [
  { label: 'Platform Name', value: 'Fixora' },
  { label: 'Version',       value: '1.0.0' },
  { label: 'Support Email', value: 'support@fixora.com' },
  { label: 'Support Phone', value: '+91 98765 43210' },
]

const MOCK_ADMINS = [
  { _id: 'admin1', name: 'John Doe', email: 'john@fixora.com', role: 'Super Admin', status: 'active', joinedDate: '2025-01-15' },
  { _id: 'admin2', name: 'Sarah Smith', email: 'sarah@fixora.com', role: 'Admin', status: 'active', joinedDate: '2025-02-20' },
  { _id: 'admin3', name: 'Mike Johnson', email: 'mike@fixora.com', role: 'Moderator', status: 'inactive', joinedDate: '2025-03-10' },
]

const ROLE_PERMISSIONS = {
  'Super Admin': { users: true, workers: true, bookings: true, payments: true, reports: true, settings: true, admins: true },
  'Admin': { users: true, workers: true, bookings: true, payments: true, reports: true, settings: false, admins: false },
  'Moderator': { users: true, workers: false, bookings: true, payments: false, reports: false, settings: false, admins: false },
}

export default function Settings() {
  const [admins, setAdmins] = useState(MOCK_ADMINS)
  const [showAddAdmin, setShowAddAdmin] = useState(false)
  const [newAdmin, setNewAdmin] = useState({ name: '', email: '', role: 'Moderator' })
  const [editingAdmin, setEditingAdmin] = useState(null)
  const [selectedAdminPerms, setSelectedAdminPerms] = useState(null)
  const [notificationEmail, setNotificationEmail] = useState('admin@fixora.com')
  const [maintenanceMode, setMaintenanceMode] = useState(false)
  const [autoBackup, setAutoBackup] = useState(true)

  const addAdmin = () => {
    if (!newAdmin.name.trim() || !newAdmin.email.trim()) return
    setAdmins(prev => [
      ...prev,
      { _id: `admin${Date.now()}`, ...newAdmin, status: 'active', joinedDate: new Date().toISOString().split('T')[0] }
    ])
    setNewAdmin({ name: '', email: '', role: 'Moderator' })
    setShowAddAdmin(false)
  }

  const deleteAdmin = (id) => {
    setAdmins(prev => prev.filter(a => a._id !== id))
  }

  const toggleAdminStatus = (id) => {
    setAdmins(prev => prev.map(a => a._id === id ? { ...a, status: a.status === 'active' ? 'inactive' : 'active' } : a))
  }

  const updateAdminRole = (id, newRole) => {
    setAdmins(prev => prev.map(a => a._id === id ? { ...a, role: newRole } : a))
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h2 style={{ fontSize: 26, fontWeight: 800, color: '#111827', lineHeight: 1 }}>Settings</h2>
        <p style={{ fontSize: 14, color: '#9CA3AF', marginTop: 6 }}>Manage platform configuration, admins, and system settings</p>
      </div>

      {/* Admin Management */}
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div style={{ padding: '20px 28px', borderBottom: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: 17, fontWeight: 700, color: '#111827' }}>Admin Management</h3>
            <p style={{ fontSize: 14, color: '#9CA3AF', marginTop: 4 }}>
              {admins.filter(a => a.status === 'active').length} active · {admins.length} total
            </p>
          </div>
          <button
            onClick={() => setShowAddAdmin(!showAddAdmin)}
            style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 18px', background: '#5B2EFF', color: '#fff', borderRadius: 10, fontSize: 14, fontWeight: 700, border: 'none', cursor: 'pointer' }}
          >
            <Plus size={15} />
            Add Admin
          </button>
        </div>

        {showAddAdmin && (
          <div style={{ padding: '20px 28px', borderBottom: '1px solid #F3F4F6', background: '#F9FAFB' }}>
            <p style={{ fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 12 }}>New Admin User</p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 12 }}>
              <input
                type="text"
                placeholder="Full Name"
                value={newAdmin.name}
                onChange={(e) => setNewAdmin(prev => ({ ...prev, name: e.target.value }))}
                style={{ flex: '1 1 200px', padding: '10px 12px', background: '#fff', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 13, outline: 'none' }}
              />
              <input
                type="email"
                placeholder="Email Address"
                value={newAdmin.email}
                onChange={(e) => setNewAdmin(prev => ({ ...prev, email: e.target.value }))}
                style={{ flex: '1 1 200px', padding: '10px 12px', background: '#fff', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 13, outline: 'none' }}
              />
              <select
                value={newAdmin.role}
                onChange={(e) => setNewAdmin(prev => ({ ...prev, role: e.target.value }))}
                style={{ flex: '1 1 150px', padding: '10px 12px', background: '#fff', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 13, outline: 'none', cursor: 'pointer' }}
              >
                <option value="Super Admin">Super Admin</option>
                <option value="Admin">Admin</option>
                <option value="Moderator">Moderator</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                onClick={addAdmin}
                style={{ padding: '10px 18px', background: '#5B2EFF', color: '#fff', borderRadius: 10, fontSize: 13, fontWeight: 600, border: 'none', cursor: 'pointer' }}
              >
                Create Admin
              </button>
              <button
                onClick={() => setShowAddAdmin(false)}
                style={{ padding: '10px 18px', background: '#F3F4F6', color: '#374151', borderRadius: 10, fontSize: 13, fontWeight: 600, border: 'none', cursor: 'pointer' }}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div>
          {admins.map((admin, i) => (
            <div
              key={admin._id}
              style={{ padding: '16px 28px', display: 'flex', alignItems: 'center', gap: 16, borderBottom: i < admins.length - 1 ? '1px solid #F3F4F6' : 'none' }}
              onMouseEnter={e => e.currentTarget.style.background = '#FAFAFA'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <div style={{ width: 44, height: 44, borderRadius: 10, background: '#5B2EFF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 16, flexShrink: 0 }}>
                {admin.name[0]}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 14, fontWeight: 600, color: '#111827' }}>{admin.name}</p>
                <p style={{ fontSize: 12, color: '#9CA3AF', marginTop: 2 }}>{admin.email}</p>
                <p style={{ fontSize: 11, color: '#9CA3AF', marginTop: 4 }}>Joined: {admin.joinedDate}</p>
              </div>

              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 500, marginBottom: 6 }}>Role</p>
                <select
                  value={admin.role}
                  onChange={(e) => updateAdminRole(admin._id, e.target.value)}
                  style={{ padding: '6px 10px', background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 12, fontWeight: 600, color: '#374151', cursor: 'pointer', outline: 'none' }}
                >
                  <option value="Super Admin">Super Admin</option>
                  <option value="Admin">Admin</option>
                  <option value="Moderator">Moderator</option>
                </select>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <button
                  onClick={() => setSelectedAdminPerms(selectedAdminPerms === admin._id ? null : admin._id)}
                  style={{ width: 34, height: 34, borderRadius: 8, background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B7280' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#F3F4F6'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  title="View Permissions"
                >
                  <Shield size={16} />
                </button>

                <button
                  onClick={() => toggleAdminStatus(admin._id)}
                  style={{
                    position: 'relative', width: 44, height: 24, borderRadius: 9999,
                    background: admin.status === 'active' ? '#5B2EFF' : '#D1D5DB',
                    border: 'none', cursor: 'pointer', flexShrink: 0,
                    transition: 'background 200ms ease',
                  }}
                >
                  <span style={{
                    position: 'absolute', top: 3, left: admin.status === 'active' ? 23 : 3,
                    width: 18, height: 18, borderRadius: '50%', background: '#fff',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                    transition: 'left 200ms ease',
                  }} />
                </button>

                <button
                  onClick={() => deleteAdmin(admin._id)}
                  style={{ width: 34, height: 34, borderRadius: 8, background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#D1D5DB' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#FEF2F2'; e.currentTarget.style.color = '#DC2626' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#D1D5DB' }}
                  title="Remove admin"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {selectedAdminPerms && (
          <div style={{ padding: '20px 28px', background: '#F9FAFB', borderTop: '1px solid #F3F4F6' }}>
            <p style={{ fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 12 }}>Permissions for {admins.find(a => a._id === selectedAdminPerms)?.name}</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
              {Object.entries(ROLE_PERMISSIONS[admins.find(a => a._id === selectedAdminPerms)?.role] || {}).map(([perm, allowed]) => (
                <div key={perm} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', background: '#fff', borderRadius: 8, border: '1px solid #E5E7EB' }}>
                  <div style={{ width: 16, height: 16, borderRadius: 4, background: allowed ? '#059669' : '#D1D5DB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {allowed && <span style={{ color: '#fff', fontWeight: 700, fontSize: 12 }}>✓</span>}
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 500, color: '#374151', textTransform: 'capitalize' }}>{perm.replace(/([A-Z])/g, ' $1').trim()}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* System Settings */}
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', padding: '24px 28px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <h3 style={{ fontSize: 17, fontWeight: 700, color: '#111827', marginBottom: 20 }}>System Settings</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
          {/* Maintenance Mode */}
          <div style={{ padding: '16px', background: '#F9FAFB', borderRadius: 12, border: '1px solid #F3F4F6' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <p style={{ fontSize: 14, fontWeight: 600, color: '#111827' }}>Maintenance Mode</p>
              <button
                onClick={() => setMaintenanceMode(!maintenanceMode)}
                style={{
                  position: 'relative', width: 44, height: 24, borderRadius: 9999,
                  background: maintenanceMode ? '#DC2626' : '#D1D5DB',
                  border: 'none', cursor: 'pointer',
                  transition: 'background 200ms ease',
                }}
              >
                <span style={{
                  position: 'absolute', top: 3, left: maintenanceMode ? 23 : 3,
                  width: 18, height: 18, borderRadius: '50%', background: '#fff',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                  transition: 'left 200ms ease',
                }} />
              </button>
            </div>
            <p style={{ fontSize: 12, color: '#9CA3AF' }}>Take platform offline for maintenance</p>
          </div>

          {/* Auto Backup */}
          <div style={{ padding: '16px', background: '#F9FAFB', borderRadius: 12, border: '1px solid #F3F4F6' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <p style={{ fontSize: 14, fontWeight: 600, color: '#111827' }}>Automatic Backup</p>
              <button
                onClick={() => setAutoBackup(!autoBackup)}
                style={{
                  position: 'relative', width: 44, height: 24, borderRadius: 9999,
                  background: autoBackup ? '#059669' : '#D1D5DB',
                  border: 'none', cursor: 'pointer',
                  transition: 'background 200ms ease',
                }}
              >
                <span style={{
                  position: 'absolute', top: 3, left: autoBackup ? 23 : 3,
                  width: 18, height: 18, borderRadius: '50%', background: '#fff',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                  transition: 'left 200ms ease',
                }} />
              </button>
            </div>
            <p style={{ fontSize: 12, color: '#9CA3AF' }}>Daily backup at 2:00 AM IST</p>
          </div>

          {/* Notification Email */}
          <div style={{ padding: '16px', background: '#F9FAFB', borderRadius: 12, border: '1px solid #F3F4F6' }}>
            <p style={{ fontSize: 14, fontWeight: 600, color: '#111827', marginBottom: 10 }}>Alert Email</p>
            <input
              type="email"
              value={notificationEmail}
              onChange={(e) => setNotificationEmail(e.target.value)}
              style={{ width: '100%', padding: '8px 12px', background: '#fff', border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 13, outline: 'none' }}
            />
            <p style={{ fontSize: 11, color: '#9CA3AF', marginTop: 8 }}>Critical alerts sent to this email</p>
          </div>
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
