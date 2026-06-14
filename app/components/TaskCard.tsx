interface Task {
  _id: string
  title: string
  description: string
  completed: boolean
}

interface Props {
  task: Task
  onToggle: (task: Task) => void
  onDelete: (id: string) => void
}

export default function TaskCard({ task, onToggle, onDelete }: Props) {
  return (
    <div className={`bg-slate-900 border rounded-2xl px-6 py-5 flex items-start gap-5 transition ${
      task.completed ? 'border-slate-800/50 opacity-50' : 'border-slate-800 hover:border-slate-600'
    }`}>

      {/* Checkbox */}
      <button
        onClick={() => onToggle(task)}
        className={`w-6 h-6 rounded-full border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition ${
          task.completed ? 'bg-green-500 border-green-500' : 'border-slate-600 hover:border-sky-500'
        }`}
      >
        {task.completed && <span className="text-white text-xs font-bold">✓</span>}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className={`text-base font-medium ${
          task.completed ? 'line-through text-slate-500' : 'text-white'
        }`}>
          {task.title}
        </p>
        {task.description && (
          <p className="text-slate-500 text-sm mt-1">{task.description}</p>
        )}
      </div>

      {/* Delete */}
      <button
        onClick={() => onDelete(task._id)}
        className="text-slate-600 hover:text-red-400 transition flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-400/10"
      >
        ✕
      </button>
    </div>
  )
}