import type { Route, Person } from "@/contexts/simulation-context"

interface RoutesPanelProps {
  routes: Route[]
  people: Person[]
}

export default function RoutesPanel({ routes, people }: RoutesPanelProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "optimal":
        return { bg: "bg-green-600/20", text: "text-green-400", bar: "#10b981" }
      case "active":
        return { bg: "bg-blue-600/20", text: "text-blue-400", bar: "#3b82f6" }
      default:
        return { bg: "bg-gray-600/20", text: "text-gray-400", bar: "#6b7280" }
    }
  }

  return (
    <section className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-6 shadow-xl backdrop-blur">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-3 text-green-300">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m5.618-4.418A9.002 9.002 0 0012 3c-4.419 0-8 3.582-8 8s3.581 8 8 8 8-3.582 8-8zm-2 0a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        Evacuation Route Metrics
      </h2>
      <p className="text-sm text-gray-400 mb-4">
        Details on all active evacuation paths, including their <strong>capacity</strong> and{" "}
        <strong>current utilization</strong>.
      </p>
      <div className="space-y-3">
        {routes.map((route) => {
          const currentUsage = people.filter((p) => p.route === route.id).length
          const usagePercent = (currentUsage / route.capacity) * 100
          const colors = getStatusColor(route.status)
          const statusText = route.status.charAt(0).toUpperCase() + route.status.slice(1)

          return (
            <div
              key={route.id}
              className={`border rounded-xl p-4 shadow-inner ${colors.bg.replace("/20", "/30")} border-slate-700`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`font-bold ${colors.text}`}>
                  Route {route.id}: {route.name}
                </span>
                <span className={`text-xs px-2 py-1 rounded-full uppercase font-bold ${colors.bg} ${colors.text}`}>
                  {statusText}
                </span>
              </div>
              <div className="text-xs text-gray-400 mb-2">
                <span>
                  Usage: {currentUsage} / {route.capacity} (Capacity)
                </span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2.5">
                <div
                  className="h-2.5 rounded-full transition-all duration-500"
                  style={{ width: `${usagePercent}%`, backgroundColor: colors.bar }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
