import Link from "next/link";

export default function Home() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background:
          "linear-gradient(135deg, #1a1a2e 0%, #0f3460 50%, #0a4a5c 100%)",
      }}
    >
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 lg:px-12 py-5 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">✓</span>
          </div>
          <span className="text-white font-bold text-2xl">TaskManager</span>
        </div>
        <Link
          href="/login"
          className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-3 rounded-full text-sm font-semibold transition"
        >
          Sign In
        </Link>
      </nav>

      {/* Hero */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center py-20">
        {/* Main Heading */}
        <h1 className="text-6xl font-bold text-white mb-6 leading-tight max-w-3xl">
          Manage your tasks
          <br />
          <span className="text-sky-400">smarter & faster</span>
        </h1>

        <p className="text-slate-400 text-xl mb-16 max-w-xl leading-relaxed">
          Simple, powerful task management. Stay organized, focused, and get
          things done every day.
        </p>

        {/* CTA Buttons */}
        <div className="flex items-center gap-6 my-16">
          <Link
            href="/register"
            className="bg-sky-500 hover:bg-sky-600 text-white w-72 h-14 rounded-full font-semibold text-sm transition shadow-lg shadow-sky-500/25 flex items-center justify-center "
          >
            Get Started Free
          </Link>

          <Link
            href="/login"
            className="border border-white/30 hover:border-white/60 text-white w-72 h-14 rounded-full font-semibold text-sm transition flex items-center justify-center"
          >
            Sign In
          </Link>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-3 gap-8 max-w-5xl w-full">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-10 text-left">
            <div className="text-2xl mb-5">⚡</div>
            <h3 className="text-white font-semibold text-xl mb-3">
              Fast & Simple
            </h3>
            <p className="text-slate-400 text-base leading-relaxed">
              Tasks add karo seconds mein, koi complexity nahi. Ekdum clean
              experience.
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-10 text-left">
            <div className="text-2xl mb-5">🔒</div>
            <h3 className="text-white font-semibold text-xl mb-3">
              Secure Auth
            </h3>
            <p className="text-slate-400 text-base leading-relaxed">
              JWT based authentication ke saath tumhara data puri tarah safe
              rahega.
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-10 text-left">
            <div className="text-2xl mb-5">📊</div>
            <h3 className="text-white font-semibold text-xl mb-3">
              Track Progress
            </h3>
            <p className="text-slate-400 text-base leading-relaxed">
              Completed aur pending tasks ka poora hisaab ek hi jagah dekho.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center py-6 border-t border-white/10">
        <p className="text-slate-500 text-sm">Built with Next.js & Node.js</p>
      </div>
    </div>
  );
}
