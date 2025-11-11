export default function Header({ alertLevel }: { alertLevel: string }) {
  return (
    <header className="border-b border-red-800/50 bg-slate-950/70 backdrop-blur sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-600 rounded-xl shadow-lg shadow-red-900/50">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 18.657A8 8 0 006.343 7.343S7 9 9 10c-2 3-4 4.5-4 4.5A1.5 1.5 0 005 17h14a1.5 1.5 0 001.06-2.56c0 0-2-1.5-4-4.5 2-1 3-3.657 3-3.657zM18 10a8 8 0 11-16 0 8 8 0 0116 0z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-extrabold bg-gradient-to-r from-red-500 to-orange-400 bg-clip-text text-transparent tracking-tight">
                Edge Vision Evacuation
              </h1>
              <p className="text-xs text-gray-400 mt-0.5">Real-time Emergency Response System</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <div className="text-xs text-gray-400">System Alert Level</div>
              <div className="text-lg font-extrabold text-red-400 uppercase tracking-wider">{alertLevel}</div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-red-600/20 border border-red-600/30 rounded-full shadow-inner shadow-red-900/50">
              <svg className="w-4 h-4 text-red-400 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
              <span className="text-sm font-bold text-red-400">LIVE FEED</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
