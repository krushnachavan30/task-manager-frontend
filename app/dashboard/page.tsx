'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'

interface Task {
  _id: string
  title: string
  description: string
  completed: boolean
}

interface User {
  name: string
  email: string
}

export default function Dashboard() {
  const router = useRouter()
  const [tasks, setTasks] = useState<Task[]>([])
  const [user, setUser] = useState<User | null>(null)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    if (!token) { router.push('/login'); return }
    if (userData) setUser(JSON.parse(userData))
    fetchTasks(token)
  }, [])

  const fetchTasks = async (token: string) => {
    try {
      const res = await axios.get('http://localhost:5000/api/tasks', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setTasks(res.data)
    } catch (err) { console.log(err) }
  }

  const createTask = async () => {
    if (!title.trim()) return
    setLoading(true)
    setError('')
    try {
      const token = localStorage.getItem('token')
      const res = await axios.post(
        'http://localhost:5000/api/tasks',
        { title, description },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setTasks([res.data, ...tasks])
      setTitle('')
      setDescription('')
    } catch {
      setError('Task create nahi hua, dobara try karo')
    } finally {
      setLoading(false)
    }
  }

  const toggleComplete = async (task: Task) => {
    try {
      const token = localStorage.getItem('token')
      const res = await axios.put(
        `http://localhost:5000/api/tasks/${task._id}`,
        { completed: !task.completed },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setTasks(tasks.map(t => t._id === task._id ? res.data : t))
    } catch (err) { console.log(err) }
  }

  const deleteTask = async (id: string) => {
    try {
      const token = localStorage.getItem('token')
      await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setTasks(tasks.filter(t => t._id !== id))
    } catch (err) { console.log(err) }
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/login')
  }

  const completedCount = tasks.filter(t => t.completed).length
  const pendingCount = tasks.length - completedCount

  return (
    <div className="min-h-screen bg-slate-950">

      {/* Navbar - Bada */}
      {/* Navbar */}
<nav style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #0f3460 50%, #0a4a5c 100%)' }}
  className="border-b border-slate-700/50 px-10 py-5">
  <div className="max-w-6xl mx-auto flex justify-between items-center">
    <div className="flex items-center gap-3">
      <div className="w-11 h-11 bg-sky-500 rounded-xl flex items-center justify-center">
        <span className="text-white font-bold text-xl">✓</span>
      </div>
      <span className="text-white font-bold text-2xl">TaskManager</span>
    </div>
    <div className="flex items-center gap-5">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 bg-sky-500/20 border border-sky-500/30 rounded-full flex items-center justify-center">
          <span className="text-sky-400 font-bold text-base">
            {user?.name?.charAt(0).toUpperCase()}
          </span>
        </div>
        <div>
          <p className="text-white text-sm font-semibold">{user?.name}</p>
          <p className="text-slate-400 text-xs">{user?.email}</p>
        </div>
      </div>
      <button
        onClick={logout}
        className="border border-slate-600 hover:border-red-500/50 hover:text-red-400 text-slate-300 px-6 py-3 rounded-full text-sm font-medium transition"
      >
        Logout
      </button>
    </div>
  </div>
</nav>

      <div className="max-w-6xl mx-auto px-10 py-10">

        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-white mb-2">
            Good day, {user?.name?.split(' ')[0]} 👋
          </h1>
          <p className="text-slate-400 text-lg">Aaj ke tasks manage karo</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mb-10">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">
            <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-5">Total Tasks</p>
            <p className="text-5xl font-bold text-white">{tasks.length}</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">
            <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-3">Completed</p>
            <p className="text-5xl font-bold text-green-400">{completedCount}</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">
            <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-3">Pending</p>
            <p className="text-5xl font-bold text-orange-400">{pendingCount}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Add Task Form - Bada */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 lg:col-span-1 h-fit">
            <h2 className="text-white text-xl font-semibold mb-10">New Task Add Karo</h2>

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-lg text-sm mb-10">
                {error}
              </div>
            )}

            <div className="flex flex-col gap-4">
              <div>
                <label className="text-slate-400 text-sm font-medium mb-2 block">Task Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && createTask()}
                  placeholder="Kya karna hai..."
                  className="w-full bg-slate-800 border border-slate-700 text-white placeholder-slate-500 rounded-xl px-6 py-6 text-sm outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition"
                />
              </div>
              <div>
                <label className="text-slate-400 text-sm font-medium mb-2 block">Description</label>
                <input
                  type="text"
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Optional details..."
                  className="w-full bg-slate-800 border border-slate-700 text-white placeholder-slate-500 rounded-xl px-6 py-6 text-sm outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition"
                />
              </div>
              <button
                onClick={createTask}
                disabled={loading}
                className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold py-4 rounded-xl transition disabled:opacity-50 text-base mt-2"
              >
                {loading ? 'Adding...' : '+ Add Task'}
              </button>
            </div>
          </div>

          {/* Task List */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white text-xl font-semibold">
                Tasks
                {tasks.length > 0 && (
                  <span className="ml-3 bg-slate-800 text-slate-400 text-sm px-3 py-1 rounded-full">
                    {tasks.length}
                  </span>
                )}
              </h2>
              {completedCount > 0 && (
                <span className="text-slate-500 text-sm">{completedCount}/{tasks.length} completed</span>
              )}
            </div>

            {tasks.length === 0 ? (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-16 text-center">
                <p className="text-5xl mb-4">📋</p>
                <p className="text-slate-300 text-lg font-medium">Koi task nahi hai</p>
                <p className="text-slate-600 text-sm mt-2">Left side se apna pehla task add karo</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {tasks.map(task => (
                  <div
                    key={task._id}
                    className={`bg-slate-900 border rounded-2xl px-6 py-5 flex items-start gap-5 transition ${
                      task.completed
                        ? 'border-slate-800/50 opacity-50'
                        : 'border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    {/* Checkbox */}
                    <button
                      onClick={() => toggleComplete(task)}
                      className={`w-6 h-6 rounded-full border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition ${
                        task.completed
                          ? 'bg-green-500 border-green-500'
                          : 'border-slate-600 hover:border-sky-500'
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
                      onClick={() => deleteTask(task._id)}
                      className="text-slate-600 hover:text-red-400 transition flex-shrink-0 text-base w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-400/10"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}