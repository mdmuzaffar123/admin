import { useQuery } from '@tanstack/react-query'
import {
  Users, Briefcase, CalendarCheck, IndianRupee,
  TrendingUp, Clock, ArrowUpRight, ArrowDownRight,
} from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell,
} from 'recharts'
import { adminApi } from '../services/api' 

const MOCK = {
  stats: { totalUsers: 1247, totalWorkers: 89, totalBookings: 3842, totalRevenue: 384200, pendingWorkers: 7, totalPayout: 345800 },
  daily: [
    { _id: 'Mon', count: 28 }, { _id: 'Tue', count: 42 }, { _id: 'Wed', count: 35 },
    { _id: 'Thu', count: 58 }, { _id: 'Fri', count: 71 }, { _id: 'Sat', count: 89 }, { _id: 'Sun', count: 64 },
  ],
  revenue: [
    { _id: 'Jan', revenue: 28000 }, { _id: 'Feb', revenue: 35000 }, { _id: 'Mar', revenue: 42000 },
    { _id: 'Apr', revenue: 38000 }, { _id: 'May', revenue: 55000 }, { _id: 'Jun', revenue: 68000 },
  ],
  status: [
    { _id: 'Completed', count: 2840 }, { _id: 'Pending', count: 480 },
    { _id: 'In Progress', count: 320 }, { _id: 'Cancelled', count: 202 },
  ],
  recent: [
    { id: 'FX-3842', service: 'Electrician', user: 'Rahul Sharma',  worker: 'Amit Verma',    amount: 250, status: 'completed',   time: '10 min ago' },
    { id: 'FX-3841', service: 'Plumber',      user: 'Priya Singh',   worker: 'Rakesh Yadav',  amount: 300, status: 'in_progress', time: '25 min ago' },
    { id: 'FX-3840', service: 'Cleaning',     user: 'Mohit Jain',    worker: 'Sunita Sharma', amount: 200, status: 'accepted',    time: '1 hr ago' },
    { id: 'FX-3839', service: 'Carpenter',    user: 'Anita Verma',   worker: 'Vikas Kumar',   amount: 450, status: 'pending',     time: '2 hr ago' },
    { id: 'FX-3838', service: 'Painter',      user: 'Suresh Patel',  worker: 'Pawan Singh',   amount: 600, status: 'completed',   time: '3 hr ago' },
  ],
}

const PIE_COLORS = ['#5B2EFF', '#F59E0B', '#3B82F6', '#EF4444']

const STATUS_STYLE = {
  completed:   { background: '#ECFDF5', color: '#059669' },
  in_progress: { background: '#EFF6FF', color: '#2563EB' },
  accepted:    { background: '#F5F3FF', color: '#7C3AED' },
  pending:     { background: '#FFFBEB', color: '#D97706' },
  cancelled:   { background: '#FEF2F2', color: '#DC2626' },
}

const STAT_COLORS = {
  purple: { bg: '#F5F3FF', icon: '#7C3AED', border: '#EDE9FE' },
  blue:   { bg: '#EFF6FF', icon: '#2563EB', border: '#DBEAFE' },
  green:  { bg: '#ECFDF5', icon: '#059669', border: '#D1FAE5' },
  orange: { bg: '#FFF7ED', icon: '#EA580C', border: '#FED7AA' },
}

function StatCard({ title, value, icon: Icon, color, trend, subtitle }) {
  const c = STAT_COLORS[color] || STAT_COLORS.purple
  return (
    <div style={{
      background: '#fff', borderRadius: 16,
      padding: '24px 24px 20px',
      border: '1px solid #F3F4F6',
      boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
        <div style={{
          width: 48, height: 48, borderRadius: 14,
          background: c.bg, border: `1px solid ${c.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={22} style={{ color: c.icon }} />
        </div>
        {trend !== undefined && (
          <span style={{
            display: 'flex', alignItems: 'center', gap: 4,
            fontSize: 13, fontWeight: 700,
            padding: '5px 10px', borderRadius: 8,
            background: trend >= 0 ? '#ECFDF5' : '#FEF2F2',
            color: trend >= 0 ? '#059669' : '#DC2626',
          }}>
            {trend >= 0 ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
            {Math.abs(trend)}%
          </span>
        )}
      </div>
      <p style={{ fontSize: 32, fontWeight: 800, color: '#111827', lineHeight: 1, letterSpacing: '-0.5px' }}>{value}</p>
      <p style={{ fontSize: 15, fontWeight: 600, color: '#374151', marginTop: 6 }}>{title}</p>
      {subtitle && <p style={{ fontSize: 13, color: '#9CA3AF', marginTop: 3 }}>{subtitle}</p>}
    </div>
  )
}

const TT = {
  contentStyle: {
    borderRadius: 12, border: 'none',
    boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
    fontSize: 13, padding: '10px 14px',
  },
  cursor: { fill: 'rgba(91,46,255,0.04)' },
}

export default function Dashboard() {
  const { data } = useQuery({
    queryKey: ['dashboard'],
    queryFn: () => adminApi.getDashboard().then((r) => r.data),
    refetchInterval: 60000,
  })

  const stats    = data?.stats || MOCK.stats
  const daily    = data?.dailyBookings?.length ? data.dailyBookings : MOCK.daily
  const revenue  = data?.monthlyRevenue?.length ? data.monthlyRevenue : MOCK.revenue
  const byStatus = data?.bookingsByStatus?.length ? data.bookingsByStatus : MOCK.status

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Stat cards */}
      <div className="rg-4" style={{ display: 'grid', gap: 20 }}>
        <StatCard title="Total Users"  value={stats.totalUsers?.toLocaleString()}   icon={Users}         color="purple" trend={12} subtitle="vs last month" />
        <StatCard title="Workers"      value={stats.totalWorkers?.toLocaleString()}  icon={Briefcase}     color="blue"   trend={8}  subtitle={`${stats.pendingWorkers || 7} pending approval`} />
        <StatCard title="Bookings"     value={stats.totalBookings?.toLocaleString()} icon={CalendarCheck} color="green"  trend={23} subtitle="All time" />
        <StatCard title="Revenue"      value={`₹${(stats.totalRevenue || MOCK.stats.totalRevenue).toLocaleString()}`} icon={IndianRupee} color="orange" trend={15} subtitle="Platform commission" />
      </div>

      {/* Charts row 1 */}
      <div className="rg-2-1" style={{ display: 'grid', gap: 20 }}>
        {/* Area */}
        <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #F3F4F6', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
            <div>
              <p style={{ fontSize: 17, fontWeight: 700, color: '#111827' }}>Booking Trend</p>
              <p style={{ fontSize: 13, color: '#9CA3AF', marginTop: 4 }}>Last 7 days</p>
            </div>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: '#059669', background: '#ECFDF5', padding: '6px 12px', borderRadius: 8 }}>
              <TrendingUp size={13} /> +23% this week
            </span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={daily} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5B2EFF" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#5B2EFF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
              <XAxis dataKey="_id" tick={{ fontSize: 12, fill: '#9CA3AF' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#9CA3AF' }} tickLine={false} axisLine={false} />
              <Tooltip {...TT} />
              <Area type="monotone" dataKey="count" stroke="#5B2EFF" strokeWidth={2.5} fill="url(#ag)" dot={{ fill: '#5B2EFF', r: 4 }} activeDot={{ r: 6, strokeWidth: 0 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pie */}
        <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #F3F4F6', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
          <p style={{ fontSize: 17, fontWeight: 700, color: '#111827' }}>Booking Status</p>
          <p style={{ fontSize: 13, color: '#9CA3AF', marginTop: 4, marginBottom: 16 }}>By status distribution</p>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={byStatus} dataKey="count" nameKey="_id" cx="50%" cy="50%" outerRadius={74} innerRadius={44} paddingAngle={3}>
                {byStatus.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 10, border: 'none', fontSize: 13 }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
            {byStatus.map((s, i) => (
              <div key={s._id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: PIE_COLORS[i % PIE_COLORS.length], display: 'inline-block' }} />
                  <span style={{ fontSize: 13, color: '#6B7280' }}>{s._id}</span>
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#111827' }}>{s.count.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="rg-1-2" style={{ display: 'grid', gap: 20 }}>
        {/* Bar */}
        <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #F3F4F6', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
          <p style={{ fontSize: 17, fontWeight: 700, color: '#111827' }}>Monthly Revenue</p>
          <p style={{ fontSize: 13, color: '#9CA3AF', marginTop: 4, marginBottom: 16 }}>Last 6 months</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={revenue} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
              <XAxis dataKey="_id" tick={{ fontSize: 12, fill: '#9CA3AF' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#9CA3AF' }} tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v / 1000}k`} />
              <Tooltip {...TT} formatter={(v) => [`₹${v.toLocaleString()}`, 'Revenue']} />
              <Bar dataKey="revenue" fill="#5B2EFF" radius={[6, 6, 0, 0]} maxBarSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent */}
        <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #F3F4F6', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <p style={{ fontSize: 17, fontWeight: 700, color: '#111827' }}>Recent Bookings</p>
              <p style={{ fontSize: 13, color: '#9CA3AF', marginTop: 4 }}>Latest platform activity</p>
            </div>
            <button style={{ fontSize: 14, fontWeight: 600, color: '#5B2EFF', background: 'none', border: 'none', cursor: 'pointer' }}>View all</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {MOCK.recent.map((b) => (
              <div key={b.id} style={{
                display: 'flex', alignItems: 'center', gap: 14,
                padding: '12px 14px', borderRadius: 12,
                transition: 'background 150ms',
                cursor: 'default',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#F9FAFB'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{
                  width: 38, height: 38, borderRadius: 10,
                  background: '#F5F3FF', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <CalendarCheck size={16} style={{ color: '#5B2EFF' }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: '#111827' }}>{b.service}</span>
                    <span style={{ fontSize: 12, color: '#9CA3AF', fontFamily: 'monospace' }}>{b.id}</span>
                  </div>
                  <p style={{ fontSize: 13, color: '#6B7280', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {b.user} → {b.worker}
                  </p>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <p style={{ fontSize: 15, fontWeight: 700, color: '#111827' }}>₹{b.amount}</p>
                  <span style={{
                    fontSize: 12, fontWeight: 600,
                    padding: '2px 8px', borderRadius: 6,
                    ...(STATUS_STYLE[b.status] || { background: '#F3F4F6', color: '#6B7280' }),
                  }}>
                    {b.status.replace('_', ' ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick stats */}
      <div className="rg-4" style={{ display: 'grid', gap: 20 }}>
        {[
          { label: 'Pending Approvals', value: stats.pendingWorkers || 7,                                                    icon: Clock,        bg: '#FFFBEB', color: '#D97706' },
          { label: 'Total Payout',      value: `₹${(stats.totalPayout || MOCK.stats.totalPayout).toLocaleString()}`,         icon: IndianRupee,  bg: '#ECFDF5', color: '#059669' },
          { label: 'Active Workers',    value: stats.totalWorkers || MOCK.stats.totalWorkers,                                 icon: Briefcase,    bg: '#EFF6FF', color: '#2563EB' },
          { label: 'Commission Rate',   value: '10%',                                                                         icon: TrendingUp,   bg: '#F5F3FF', color: '#7C3AED' },
        ].map(({ label, value, icon: Icon, bg, color }) => (
          <div key={label} style={{
            background: '#fff', borderRadius: 14,
            padding: '18px 20px', border: '1px solid #F3F4F6',
            display: 'flex', alignItems: 'center', gap: 14,
            boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
          }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon size={18} style={{ color }} />
            </div>
            <div>
              <p style={{ fontSize: 12, color: '#9CA3AF', fontWeight: 500, lineHeight: 1 }}>{label}</p>
              <p style={{ fontSize: 22, fontWeight: 800, color: '#111827', marginTop: 5, lineHeight: 1 }}>{value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
