interface KPICardsProps {
  rescue: number
  evacuating: number
  safe: number
  routes: number
}

export default function KPICards({ rescue, evacuating, safe, routes }: KPICardsProps) {
  const cards = [
    {
      id: "rescue",
      label: "Needs Rescue",
      count: rescue,
      sublabel: "Immediate Priority",
      icon: "⚡",
      color: "from-red-950/50 to-red-900/30 border-red-800/30 shadow-red-950/50",
      textColor: "text-red-400",
      bgIcon: "bg-red-600/20",
      textIcon: "text-red-400",
    },
    {
      id: "evacuating",
      label: "Evacuating",
      count: evacuating,
      sublabel: "Movement in Progress",
      icon: "👥",
      color: "from-blue-950/50 to-blue-900/30 border-blue-800/30 shadow-blue-950/50",
      textColor: "text-blue-400",
      bgIcon: "bg-blue-600/20",
      textIcon: "text-blue-400",
    },
    {
      id: "safe",
      label: "Safe",
      count: safe,
      sublabel: "Location Secured",
      icon: "✓",
      color: "from-green-950/50 to-green-900/30 border-green-800/30 shadow-green-950/50",
      textColor: "text-green-400",
      bgIcon: "bg-green-600/20",
      textIcon: "text-green-400",
    },
    {
      id: "routes",
      label: "Active Routes",
      count: routes,
      sublabel: "Paths Operational",
      icon: "🏠",
      color: "from-orange-950/50 to-orange-900/30 border-orange-800/30 shadow-orange-950/50",
      textColor: "text-orange-400",
      bgIcon: "bg-orange-600/20",
      textIcon: "text-orange-400",
    },
  ]

  return (
    <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {cards.map((card) => (
        <div
          key={card.id}
          className={`bg-gradient-to-br ${card.color} border rounded-xl p-5 shadow-2xl transition-all hover:scale-[1.02] duration-300 backdrop-blur`}
        >
          <div className="flex items-start justify-between">
            <div>
              <div className={`text-sm ${card.textColor.replace("400", "300")} mb-1`}>{card.label}</div>
              <div className={`text-4xl font-extrabold ${card.textColor}`}>{card.count}</div>
              <div className={`text-xs ${card.textColor.replace("400", "300")}/60 mt-1`}>{card.sublabel}</div>
            </div>
            <div className={`p-3 ${card.bgIcon} rounded-full`}>
              <div className={`w-6 h-6 ${card.textIcon} text-2xl flex items-center justify-center`}>{card.icon}</div>
            </div>
          </div>
        </div>
      ))}
    </section>
  )
}
