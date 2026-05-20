import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import { TrendingUp, Users, Briefcase, IndianRupee, ArrowUpRight } from 'lucide-react'

const MONTHLY = [
  { month: 'Jan', bookings: 210, revenue: 28000, users: 95 },
  { month: 'Feb', bookings: 280, revenue: 35000, users: 120 },
  { month: 'Mar', bookings: 340, revenue: 42000, users: 145 },
  { month: 'Apr', bookings: 310, revenue: 38000, users: 130 },
  { month: 'May', bookings: 430, revenue: 55000, users: 180 },
  { month: 'Jun', bookings: 520, revenue: 68000, users: 220 },
]

const BY_SERVICE = [
  { service: 'Electrician', bookings: 920 },
  { service: 'Plumber',     bookings: 750 },
  { service: 'Cleaning',    bookings: 680 },
  { service: 'Carpenter',   bookings: 430 },
  { service: 'AC Repair',   bookings: 380 },
  { service: 'Painter',     bookings: 280 },
]

const TOP_WORKERS = [
  { name: 'Neha Patil',    jobs: 520, rating: 4.9 },
  { name: 'Amit Verma',    jobs: 450, rating: 4.8 },
  { name: 'Sunita Sharma', jobs: 390, rating: 4.7 },
  { name: 'Rakesh Yadav',  jobs: 320, rating: 4.6 },
  { name: 'Vikas Kumar',   jobs: 180, rating: 4.4 },
]

const KPIS = [
  { label: 'Avg. Bookings / Day', value: '34',   icon: TrendingUp,  iconBg: '#F5F3FF', iconColor: '#5B2EFF', change: '+18%' },
  { label: 'New Users (Jun)',     value: '220',  icon: Users,       iconBg: '#EFF6FF', iconColor: '#2563EB', change: '+22%' },
  { label: 'Active Workers',      value: '72',   icon: Briefcase,   iconBg: '#ECFDF5', iconColor: '#059669', change: '+8%' },
  { label: 'Revenue (Jun)',       value: '₹68k', icon: IndianRupee, iconBg: '#FFF7ED', iconColor: '#EA580C', change: '+24%' },
]

const tooltipStyle = {
  contentStyle: { borderRadius: 12, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.10)', fontSize: 13, padding: '10px 14px' },
}

function ChartCard({ title, sub, children }) {
  return (
    <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', padding: '22px 24px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
      <p style={{ fontSize: 16, fontWeight: 700, color: '#111827' }}>{title}</p>
      <p style={{ fontSize: 13, color: '#9CA3AF', marginTop: 4, marginBottom: 20 }}>{sub}</p>
      {children}
    </div>
  )
}

export default function Analytics() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h2 style={{ fontSize: 26, fontWeight: 800, color: '#111827', lineHeight: 1 }}>Analytics</h2>
        <p style={{ fontSize: 14, color: '#9CA3AF', marginTop: 6 }}>Platform performance and growth overview</p>
      </div>

      {/* KPI row */}
      <div className="rg-4" style={{ display: 'grid', gap: 20 }}>
        {KPIS.map(({ label, value, icon: Icon, iconBg, iconColor, change }) => (
          <div key={label} style={{ background: '#fff', borderRadius: 16, border: '1px solid #F3F4F6', padding: '22px 24px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={20} style={{ color: iconColor }} />
              </div>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 700, color: '#059669', background: '#ECFDF5', padding: '4px 10px', borderRadius: 8, border: '1px solid #A7F3D0' }}>
                <ArrowUpRight size={12} />{change}
              </span>
            </div>
            <p style={{ fontSize: 30, fontWeight: 800, color: '#111827', lineHeight: 1 }}>{value}</p>
            <p style={{ fontSize: 14, fontWeight: 600, color: '#374151', marginTop: 6 }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div className="rg-2" style={{ display: 'grid', gap: 20 }}>
        <ChartCard title="Booking Growth" sub="Monthly bookings over 6 months">
          <ResponsiveContainer width="100%" height={230}>
            <AreaChart data={MONTHLY} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5B2EFF" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#5B2EFF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9CA3AF' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#9CA3AF' }} tickLine={false} axisLine={false} />
              <Tooltip {...tooltipStyle} />
              <Area type="monotone" dataKey="bookings" stroke="#5B2EFF" strokeWidth={2.5} fill="url(#grad1)" dot={{ fill: '#5B2EFF', r: 4 }} activeDot={{ r: 6, strokeWidth: 0 }} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Revenue Trend" sub="Monthly revenue in ₹">
          <ResponsiveContainer width="100%" height={230}>
            <LineChart data={MONTHLY} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9CA3AF' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#9CA3AF' }} tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v / 1000}k`} />
              <Tooltip {...tooltipStyle} formatter={(v) => [`₹${v.toLocaleString()}`, 'Revenue']} />
              <Line type="monotone" dataKey="revenue" stroke="#F59E0B" strokeWidth={2.5} dot={{ fill: '#F59E0B', r: 4 }} activeDot={{ r: 6, strokeWidth: 0 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Charts row 2 */}
      <div className="rg-2" style={{ display: 'grid', gap: 20 }}>
        <ChartCard title="Bookings by Service" sub="All-time totals per category">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={BY_SERVICE} layout="vertical" margin={{ top: 4, right: 16, left: 48, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 12, fill: '#9CA3AF' }} tickLine={false} axisLine={false} />
              <YAxis dataKey="service" type="category" tick={{ fontSize: 12, fill: '#6B7280' }} tickLine={false} axisLine={false} width={90} />
              <Tooltip {...tooltipStyle} />
              <Bar dataKey="bookings" fill="#5B2EFF" radius={[0, 6, 6, 0]} maxBarSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Top Workers */}
        <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', padding: '22px 24px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
          <p style={{ fontSize: 16, fontWeight: 700, color: '#111827' }}>Top Workers</p>
          <p style={{ fontSize: 13, color: '#9CA3AF', marginTop: 4, marginBottom: 20 }}>Ranked by total jobs completed</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {TOP_WORKERS.map((w, i) => (
              <div key={w.name} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#D1D5DB', width: 20, textAlign: 'center', flexShrink: 0 }}>#{i + 1}</span>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: '#F5F3FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#5B2EFF', fontSize: 14, fontWeight: 700, flexShrink: 0 }}>
                  {w.name[0]}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 14, fontWeight: 600, color: '#111827' }}>{w.name}</p>
                  <div style={{ marginTop: 6, height: 6, background: '#F3F4F6', borderRadius: 9999 }}>
                    <div style={{ height: 6, background: '#5B2EFF', borderRadius: 9999, width: `${(w.jobs / TOP_WORKERS[0].jobs) * 100}%`, transition: 'width 0.5s ease' }} />
                  </div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <p style={{ fontSize: 14, fontWeight: 700, color: '#111827' }}>{w.jobs} <span style={{ fontSize: 12, fontWeight: 400, color: '#9CA3AF' }}>jobs</span></p>
                  <p style={{ fontSize: 13, color: '#F59E0B', fontWeight: 600, marginTop: 2 }}>★ {w.rating}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
