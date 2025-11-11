"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect, useRef } from "react"

export interface Person {
  id: number
  name: string
  x: number
  y: number
  status: "safe" | "evacuating" | "needs_rescue"
  route: number | null
}

export interface Route {
  id: number
  name: string
  path: [number, number][]
  status: "active" | "optimal"
  capacity: number
}

export interface Hazard {
  id: number
  x: number
  y: number
  radius: number
  intensity: number
  spreading: boolean
}

export interface Alert {
  id: number
  message: string
  time: string
}

interface SimulationContextType {
  peopleData: Person[]
  routesData: Route[]
  hazardsData: Hazard[]
  alertsData: Alert[]
  userInteracted: boolean
  setUserInteracted: (value: boolean) => void
}

const SimulationContext = createContext<SimulationContextType | undefined>(undefined)

export function SimulationProvider({ children }: { children: React.ReactNode }) {
  const [peopleData, setPeopleData] = useState<Person[]>([
    { id: 1, name: "Person A", x: 150, y: 200, status: "evacuating", route: 1 },
    { id: 2, name: "Person B", x: 300, y: 150, status: "safe", route: null },
    { id: 3, name: "Person C", x: 450, y: 300, status: "needs_rescue", route: 2 },
    { id: 4, name: "Person D", x: 200, y: 400, status: "evacuating", route: 1 },
    { id: 5, name: "Person E", x: 500, y: 200, status: "needs_rescue", route: 3 },
    { id: 6, name: "Person F", x: 350, y: 450, status: "evacuating", route: 2 },
    { id: 7, name: "Person G", x: 100, y: 350, status: "needs_rescue", route: 1 },
    { id: 8, name: "Person H", x: 550, y: 400, status: "evacuating", route: 3 },
    { id: 9, name: "Person I", x: 250, y: 250, status: "safe", route: null },
    { id: 10, name: "Person J", x: 400, y: 350, status: "needs_rescue", route: 2 },
    { id: 11, name: "Person K", x: 180, y: 320, status: "evacuating", route: 1 },
    { id: 12, name: "Person L", x: 480, y: 180, status: "needs_rescue", route: 3 },
  ])

  const [routesData] = useState<Route[]>([
    {
      id: 1,
      name: "East Exit",
      path: [
        [150, 200],
        [250, 200],
        [350, 200],
        [450, 200],
        [550, 200],
      ],
      status: "active",
      capacity: 4,
    },
    {
      id: 2,
      name: "North Exit",
      path: [
        [300, 450],
        [300, 350],
        [300, 250],
        [300, 150],
        [300, 50],
      ],
      status: "active",
      capacity: 3,
    },
    {
      id: 3,
      name: "West Exit",
      path: [
        [500, 300],
        [400, 300],
        [300, 300],
        [200, 300],
        [100, 300],
      ],
      status: "optimal",
      capacity: 5,
    },
  ])

  const [hazardsData, setHazardsData] = useState<Hazard[]>([
    { id: 1, x: 400, y: 400, radius: 80, intensity: 0.8, spreading: true },
    { id: 2, x: 200, y: 100, radius: 60, intensity: 0.6, spreading: false },
  ])

  const [alertsData, setAlertsData] = useState<Alert[]>([])
  const [userInteracted, setUserInteracted] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  // Initialize audio element
  useEffect(() => {
    const audio = new Audio(
      "data:audio/wav;base64,UklGRq4GAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAABhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIGGm98OScTgwNU6Xh7bZjHAU5k9n0zn0vBSJ1xe/gkUQKFWC37O2rWBELRp/h8r9vIgUsgs/z2Ik3CBhpvfDknE4MDVOl4e22YxwFOJPY9M19LwUidc",
    )
    audioRef.current = audio
  }, [])

  // Simulation loop
  useEffect(() => {
    const interval = setInterval(() => {
      setPeopleData((prevPeople) =>
        prevPeople.map((p) => {
          if (p.status === "evacuating") {
            const route = routesData.find((r) => r.id === p.route)
            if (route && route.path.length > 0) {
              const targetIndex = Math.floor(Math.random() * route.path.length)
              const [tx, ty] = route.path[targetIndex]

              const newX = p.x + (tx - p.x) * 0.1
              const newY = p.y + (ty - p.y) * 0.1

              if (Math.abs(newX - tx) < 5 && Math.abs(newY - ty) < 5 && targetIndex === route.path.length - 1) {
                return { ...p, status: "safe", route: null }
              }

              return { ...p, x: newX, y: newY }
            }
          }
          return p
        }),
      )

      setHazardsData((prevHazards) =>
        prevHazards.map((h) => ({
          ...h,
          intensity: Math.min(1, h.intensity + (Math.random() * 0.02 - 0.01)),
          radius: h.radius + (Math.random() * 2 - 1),
        })),
      )

      if (Math.random() < 0.05) {
        const newAlert: Alert = {
          id: Date.now(),
          message: `Hazard Intensity spike detected in sector ${String.fromCharCode(65 + Math.floor(Math.random() * 4))}`,
          time: new Date().toLocaleTimeString(),
        }
        setAlertsData((prev) => [newAlert, ...prev].slice(0, 5))

        if (userInteracted && audioRef.current) {
          try {
            audioRef.current.currentTime = 0
            audioRef.current.play()
          } catch (e) {
            console.error("Audio play failed:", e)
          }
        }
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [userInteracted, routesData])

  return (
    <SimulationContext.Provider
      value={{
        peopleData,
        routesData,
        hazardsData,
        alertsData,
        userInteracted,
        setUserInteracted,
      }}
    >
      {children}
    </SimulationContext.Provider>
  )
}

export function useSimulation() {
  const context = useContext(SimulationContext)
  if (!context) {
    throw new Error("useSimulation must be used within SimulationProvider")
  }
  return context
}
