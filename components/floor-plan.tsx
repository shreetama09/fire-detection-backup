"use client"

import { useEffect, useRef } from "react"
import type { Person, Route, Hazard } from "@/contexts/simulation-context"

interface FloorPlanProps {
  people: Person[]
  routes: Route[]
  hazards: Hazard[]
}

export default function FloorPlan({ people, routes, hazards }: FloorPlanProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const getStatusColors = (status: string) => {
    switch (status) {
      case "safe":
        return "#10b981"
      case "evacuating":
        return "#3b82f6"
      case "needs_rescue":
        return "#ef4444"
      case "optimal":
        return "#10b981"
      default:
        return "#6b7280"
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const width = canvas.width
    const height = canvas.height

    ctx.fillStyle = "#0f172a"
    ctx.fillRect(0, 0, width, height)

    ctx.strokeStyle = "#1e293b"
    ctx.lineWidth = 1
    for (let i = 0; i < width; i += 50) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, height)
      ctx.stroke()
    }
    for (let i = 0; i < height; i += 50) {
      ctx.beginPath()
      ctx.moveTo(0, i)
      ctx.lineTo(width, i)
      ctx.stroke()
    }

    hazards.forEach((hazard) => {
      const gradient = ctx.createRadialGradient(hazard.x, hazard.y, 0, hazard.x, hazard.y, hazard.radius)
      gradient.addColorStop(0, `rgba(239, 68, 68, ${hazard.intensity})`)
      gradient.addColorStop(0.5, `rgba(239, 68, 68, ${hazard.intensity * 0.5})`)
      gradient.addColorStop(1, "rgba(239, 68, 68, 0)")

      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(hazard.x, hazard.y, hazard.radius, 0, Math.PI * 2)
      ctx.fill()

      ctx.strokeStyle = `rgba(239, 68, 68, ${hazard.intensity * 0.8})`
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(hazard.x, hazard.y, hazard.radius * 0.8, 0, Math.PI * 2)
      ctx.stroke()
    })

    routes.forEach((route) => {
      ctx.strokeStyle = route.status === "optimal" ? getStatusColors("safe") : getStatusColors("evacuating")
      ctx.lineWidth = 4
      ctx.setLineDash([10, 5])
      ctx.beginPath()
      route.path.forEach((point, i) => {
        if (i === 0) {
          ctx.moveTo(point[0], point[1])
        } else {
          ctx.lineTo(point[0], point[1])
        }
      })
      ctx.stroke()
      ctx.setLineDash([])

      if (route.path.length > 0) {
        const lastPoint = route.path[route.path.length - 1]
        ctx.fillStyle = route.status === "optimal" ? getStatusColors("safe") : getStatusColors("evacuating")
        ctx.beginPath()
        ctx.arc(lastPoint[0], lastPoint[1], 8, 0, Math.PI * 2)
        ctx.fill()
      }
    })

    people.forEach((person) => {
      const color = getStatusColors(person.status)

      ctx.fillStyle = color
      ctx.beginPath()
      ctx.arc(person.x, person.y, 8, 0, Math.PI * 2)
      ctx.fill()

      const pulseRadius = 12 + (Date.now() % 1000) / 100
      ctx.strokeStyle = color
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(person.x, person.y, pulseRadius, 0, Math.PI * 2)
      ctx.stroke()

      ctx.fillStyle = "#ffffff"
      ctx.font = "12px Inter"
      ctx.fillText(person.name, person.x + 12, person.y - 5)
    })

    const animationFrame = requestAnimationFrame(() => {})
  }, [people, routes, hazards])

  return (
    <section className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-6 shadow-xl backdrop-blur">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-3 text-blue-300">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
          />
        </svg>
        Live Floor Plan & Asset Tracking
      </h2>
      <p className="text-sm text-gray-400 mb-4">
        This section provides a real-time, spatial view of the emergency. It shows the{" "}
        <strong>dynamic location of personnel</strong>, <strong>active and optimal evacuation routes</strong>, and the{" "}
        <strong>spread of hazards</strong>.
      </p>
      <div className="bg-slate-900 rounded-lg overflow-hidden border-2 border-slate-700 shadow-inner">
        <canvas ref={canvasRef} width={600} height={500} className="w-full" />
      </div>
    </section>
  )
}
