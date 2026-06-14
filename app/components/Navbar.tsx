import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-12 py-5 border-b border-white/10">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-sm">✓</span>
        </div>
        <span className="text-white font-bold text-2xl">TaskManager</span>
      </div>
      <Link href="/login"
        className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-3 rounded-full text-sm font-semibold transition">
        Sign In
      </Link>
    </nav>
  )
}