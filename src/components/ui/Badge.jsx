const variants = {
  success: 'bg-green-50 text-green-700 border-green-100',
  warning: 'bg-yellow-50 text-yellow-700 border-yellow-100',
  error: 'bg-red-50 text-red-700 border-red-100',
  info: 'bg-blue-50 text-blue-700 border-blue-100',
  purple: 'bg-purple-50 text-purple-700 border-purple-100',
  gray: 'bg-gray-50 text-gray-600 border-gray-200',
}

const statusMap = {
  active: 'success', approved: 'success', completed: 'success', paid: 'success',
  pending: 'warning', in_progress: 'info', accepted: 'info',
  rejected: 'error', cancelled: 'error', failed: 'error', blocked: 'error',
  admin: 'purple', worker: 'info', user: 'gray',
}

export default function Badge({ label, variant }) {
  const v = variant || statusMap[label?.toLowerCase()] || 'gray'
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize ${variants[v]}`}>
      {label}
    </span>
  )
}
