interface Props {
  title: string
  description: string
  loading: boolean
  error: string
  onTitleChange: (val: string) => void
  onDescChange: (val: string) => void
  onSubmit: () => void
}

export default function TaskForm({
  title, description, loading, error,
  onTitleChange, onDescChange, onSubmit
}: Props) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 h-fit">
      <h2 className="text-white text-xl font-semibold mb-6">New Task Add Karo</h2>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-lg text-sm mb-5">
          {error}
        </div>
      )}

      <div className="flex flex-col gap-4">
        <div>
          <label className="text-slate-400 text-sm font-medium mb-2 block">Task Title</label>
          <input
            type="text"
            value={title}
            onChange={e => onTitleChange(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && onSubmit()}
            placeholder="Kya karna hai..."
            className="w-full bg-slate-800 border border-slate-700 text-white placeholder-slate-500 rounded-xl px-4 py-4 text-sm outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition"
          />
        </div>
        <div>
          <label className="text-slate-400 text-sm font-medium mb-2 block">Description</label>
          <input
            type="text"
            value={description}
            onChange={e => onDescChange(e.target.value)}
            placeholder="Optional details..."
            className="w-full bg-slate-800 border border-slate-700 text-white placeholder-slate-500 rounded-xl px-4 py-4 text-sm outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition"
          />
        </div>
        <button
          onClick={onSubmit}
          disabled={loading}
          className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold py-4 rounded-xl transition disabled:opacity-50 text-base mt-2"
        >
          {loading ? 'Adding...' : '+ Add Task'}
        </button>
      </div>
    </div>
  )
}