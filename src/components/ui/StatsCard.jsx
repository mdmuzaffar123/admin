export default function StatsCard({ title, value, subtitle, icon: Icon, color = 'purple', trend }) {
  const colors = {
    purple: { bg: 'bg-purple-100', text: 'text-purple-600', grad: 'from-[#5B2EFF] to-[#7C3AED]' },
    blue: { bg: 'bg-blue-100', text: 'text-blue-600', grad: 'from-blue-500 to-blue-600' },
    green: { bg: 'bg-green-100', text: 'text-green-600', grad: 'from-emerald-500 to-green-600' },
    orange: { bg: 'bg-orange-100', text: 'text-orange-600', grad: 'from-orange-500 to-amber-600' },
    red: { bg: 'bg-red-100', text: 'text-red-600', grad: 'from-red-500 to-red-600' },
  }
  const c = colors[color] || colors.purple

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${c.grad} flex items-center justify-center shadow-md`}>
          <Icon size={20} className="text-white" />
        </div>
        {trend !== undefined && (
          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${trend >= 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
            {trend >= 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <p className="text-gray-500 text-xs font-medium mb-1">{title}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
    </div>
  )
}
