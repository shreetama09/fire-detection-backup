"use client"

interface ActivationOverlayProps {
  onActivate: () => void
}

export default function ActivationOverlay({ onActivate }: ActivationOverlayProps) {
  return (
    <div className="fixed inset-0 bg-slate-900/95 backdrop-blur-sm z-50 flex items-center justify-center transition-opacity duration-500">
      <div className="bg-slate-800 border border-red-600/50 p-8 rounded-xl shadow-2xl text-center max-w-sm">
        <h3 className="text-2xl font-extrabold text-red-400 mb-4">EDGE VISION INITIATED</h3>
        <p className="text-sm text-gray-300 mb-6">
          Click 'Activate' to acknowledge the emergency protocol and enable <strong>real-time audio alerts</strong> and
          simulation updates.
        </p>
        <button
          onClick={onActivate}
          className="px-8 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-extrabold text-white shadow-lg shadow-red-900/50 transition-colors duration-200 uppercase tracking-wider"
        >
          Activate
        </button>
      </div>
    </div>
  )
}
