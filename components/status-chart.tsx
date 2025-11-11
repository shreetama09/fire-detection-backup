"use client"

interface StatusChartProps {
  rescue: number
  evacuating: number
  safe: number
}

export default function StatusChart({ rescue, evacuating, safe }: StatusChartProps) {
  const total = rescue + evacuating + safe
  const rescuePercent = total > 0 ? (rescue / total) * 100 : 0
  const evacuatingPercent = total > 0 ? (evacuating / total) * 100 : 0
  const safePercent = total > 0 ? (safe / total) * 100 : 0

  const rescueDash = (rescuePercent / 100) * 251
  const evacuatingDash = (evacuatingPercent / 100) * 251
  const safeDash = (safePercent / 100) * 251

  return (
    <section className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-6 shadow-xl backdrop-blur">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-3 text-orange-300">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M11 3.055A9.001 9.001 0 1120.945 13H11V3.055z"
          />
        </svg>
        Personnel Risk Distribution
      </h2>
      <p className="text-sm text-gray-400 mb-6">
        Proportional risk overview of evacuation progress and resource allocation.
      </p>

      <div className="flex items-center justify-center gap-12">
        <div className="relative w-48 h-48">
          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90 transform">
            {/* Background circle */}
            <circle cx="50" cy="50" r="40" fill="none" stroke="#1e293b" strokeWidth="8" />

            {/* Rescue (red) */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="#ef4444"
              strokeWidth="8"
              strokeDasharray={`${rescueDash} 251`}
            />

            {/* Evacuating (blue) */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="8"
              strokeDasharray={`${evacuatingDash} 251`}
              strokeDashoffset={-rescueDash}
            />

            {/* Safe (green) */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="#10b981"
              strokeWidth="8"
              strokeDasharray={`${safeDash} 251`}
              strokeDashoffset={-(rescueDash + evacuatingDash)}
            />
          </svg>

          {/* Center text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">{total}</div>
              <div className="text-xs text-gray-400">Personnel</div>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-sm text-gray-300">Needs Rescue</span>
            </div>
            <div className="text-2xl font-bold text-red-400">{rescue}</div>
            <div className="text-xs text-gray-400">{rescuePercent.toFixed(1)}%</div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-sm text-gray-300">Evacuating</span>
            </div>
            <div className="text-2xl font-bold text-blue-400">{evacuating}</div>
            <div className="text-xs text-gray-400">{evacuatingPercent.toFixed(1)}%</div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-sm text-gray-300">Safe</span>
            </div>
            <div className="text-2xl font-bold text-green-400">{safe}</div>
            <div className="text-xs text-gray-400">{safePercent.toFixed(1)}%</div>
          </div>
        </div>
      </div>
    </section>
  )
}
