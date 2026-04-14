export default function StatCard({ icon: Icon, label, value, iconColor = 'text-[#4C8BF5]' }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 text-center">
      <Icon className={`w-6 h-6 mx-auto mb-2 ${iconColor}`} />
      <div className="text-2xl font-extrabold text-gray-900">{value}</div>
      <div className="text-xs text-gray-500 font-medium mt-1">{label}</div>
    </div>
  )
}
