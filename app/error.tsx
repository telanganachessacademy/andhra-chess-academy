"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Crown, RefreshCw, Home } from "lucide-react"
import Link from "next/link"

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#001F3F] to-[#003366] chess-pattern flex items-center justify-center p-6">
      <div className="text-center max-w-md">
        <Crown className="h-16 w-16 text-primary mx-auto mb-6" />
        <h1 className="text-4xl font-bold text-white mb-4">Oops!</h1>
        <h2 className="text-xl font-semibold text-white mb-4">Something went wrong</h2>
        <p className="text-white/70 mb-8">
          We encountered an unexpected error. Don't worry, our team has been notified and we're working to fix it.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => reset()}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Try Again
          </Button>
          <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 bg-transparent" asChild>
            <Link href="/">
              <Home className="h-4 w-4 mr-2" />
              Go Home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
