"use client"

import { useState } from "react"
import { LoadingPage } from "@/components/loading-page"
import { Button } from "@/components/ui/button"

export default function TestLoadingPage() {
  const [showLoading, setShowLoading] = useState(false)

  const triggerLoading = () => {
    setShowLoading(true)
    setTimeout(() => {
      setShowLoading(false)
    }, 3000)
  }

  if (showLoading) {
    return <LoadingPage message="Testing loading page..." />
  }

  return (
    <main className="min-h-screen bg-white p-8">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <h1 className="text-3xl font-bold text-slate-800">Loading Test Page</h1>
        <p className="text-slate-600">
          Click the button below to test the loading page component.
        </p>
        <Button 
          onClick={triggerLoading}
          className="bg-emerald-600 hover:bg-emerald-700"
        >
          Show Loading Page (3 seconds)
        </Button>
        <div className="text-sm text-slate-500">
          This will show the full loading page with progress bar and animations.
        </div>
      </div>
    </main>
  )
}
