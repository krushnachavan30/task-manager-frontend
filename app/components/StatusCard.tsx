interface Props {
  label: string
  value: number
  color: string
}

export default function StatsCard({ label, value, color }: Props) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">
      <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-3">{label}</p>
      <p className={`text-5xl font-bold ${color}`}>{value}</p>
    </div>
  )
}