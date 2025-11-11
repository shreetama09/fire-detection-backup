"use client"

import Header from "@/components/header"
import KPICards from "@/components/kpi-cards"
import FloorPlan from "@/components/floor-plan"
import StatusChart from "@/components/status-chart"
import AlertsFeed from "@/components/alerts-feed"
import RoutesPanel from "@/components/routes-panel"
import PeopleStatus from "@/components/people-status"
import ActivationOverlay from "@/components/activation-overlay"
import { SimulationProvider, useSimulation } from "@/contexts/simulation-context"

function DashboardContent() {
  const { peopleData, routesData, hazardsData, alertsData, userInteracted, setUserInteracted } = useSimulation()

  const needsRescue = peopleData.filter((p) => p.status === "needs_rescue")
  const evacuating = peopleData.filter((p) => p.status === "evacuating")
  const safe = peopleData.filter((p) => p.status === "safe")

  return (
    <>
      <Header alertLevel="HIGH" />

      <main className="max-w-7xl mx-auto px-6 py-8">
        <KPICards
          rescue={needsRescue.length}
          evacuating={evacuating.length}
          safe={safe.length}
          routes={routesData.length}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <FloorPlan people={peopleData} routes={routesData} hazards={hazardsData} />
            <StatusChart rescue={needsRescue.length} evacuating={evacuating.length} safe={safe.length} />
          </div>

          <div className="lg:col-span-1 space-y-6">
            <AlertsFeed alerts={alertsData} />
            <RoutesPanel routes={routesData} people={peopleData} />
            <PeopleStatus people={peopleData} />
          </div>
        </div>
      </main>

      {!userInteracted && <ActivationOverlay onActivate={() => setUserInteracted(true)} />}
    </>
  )
}

export default function Page() {
  return (
    <SimulationProvider>
      <DashboardContent />
    </SimulationProvider>
  )
}
