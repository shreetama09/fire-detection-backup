import type { Person } from "@/contexts/simulation-context"

interface PeopleStatusProps {
  people: Person[]
}

export default function PeopleStatus({ people }: PeopleStatusProps) {
  const getStatusColors = (status: string) => {
    switch (status) {
      case "safe":
        return { bg: "bg-green-600/20", text: "text-green-400" }
      case "evacuating":
        return { bg: "bg-blue-600/20", text: "text-blue-400" }
      case "needs_rescue":
        return { bg: "bg-red-600/20", text: "text-red-400" }
      default:
        return { bg: "bg-gray-600/20", text: "text-gray-400" }
    }
  }

  const sorted = [...people].sort((a, b) => b.status.localeCompare(a.status))

  return (
    <section className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-6 shadow-xl backdrop-blur">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-3 text-blue-300">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14c-1.463 0-2.873.307-4 1-1.127.693-2.537 1-4 1V19h16v-3c-1.463 0-2.873-.307-4-1-1.127-.693-2.537-1-4-1z"
          />
        </svg>
        Detailed Personnel Status
      </h2>
      <p className="text-sm text-gray-400 mb-4">
        A quick-reference list for individual status checks. Personnel with the "Needs Rescue" status are highlighted in
        red.
      </p>
      <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
        {sorted.map((person) => {
          const colors = getStatusColors(person.status)
          const statusText = person.status.replace("_", " ")

          return (
            <div
              key={person.id}
              className="flex items-center justify-between bg-slate-900/50 rounded-lg p-2 border border-slate-800 transition-all duration-100 hover:bg-slate-700/50"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-2.5 h-2.5 rounded-full ${colors.bg.replace("/20", "/70")} border border-current ${person.status === "evacuating" || person.status === "needs_rescue" ? "animate-pulse" : ""}`}
                />
                <span className="text-sm text-gray-300 font-medium">{person.name}</span>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full uppercase font-bold ${colors.bg} ${colors.text}`}>
                {statusText}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
