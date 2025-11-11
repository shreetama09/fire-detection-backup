import type { Alert } from "@/contexts/simulation-context"

interface AlertsFeedProps {
  alerts: Alert[]
}

export default function AlertsFeed({ alerts }: AlertsFeedProps) {
  return (
    <section className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-6 shadow-xl backdrop-blur">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-3 text-red-300">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.772-1.333-2.686-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
        Recent Alerts Feed
      </h2>
      <p className="text-sm text-gray-400 mb-4">
        This real-time log captures <strong>system-detected events</strong> like new hazard detections or critical
        status changes.
      </p>
      <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
        {alerts.length === 0 ? (
          <div className="text-gray-500 text-sm text-center py-4">No recent alerts</div>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.id}
              className="bg-red-950/40 border border-red-900/30 rounded-lg p-3 transition-all duration-300 hover:bg-red-800/40"
            >
              <div className="flex items-start gap-2">
                <svg
                  className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.772-1.333-2.686-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-red-200">{alert.message}</p>
                  <p className="text-xs text-red-400/70 mt-1">{alert.time}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  )
}
