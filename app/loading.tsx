import { Crown } from "lucide-react"

export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#001F3F] to-[#003366] chess-pattern flex items-center justify-center">
      <div className="text-center">
        <Crown className="h-16 w-16 text-primary mx-auto mb-4 animate-pulse" />
        <h2 className="text-2xl font-semibold text-white mb-2">Loading...</h2>
        <p className="text-white/70">Please wait while we prepare your chess experience</p>
        <div className="mt-6 flex justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </div>
    </div>
  )
}
