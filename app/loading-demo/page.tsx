"use client"

import { useState } from "react"
import { LoadingPage, LoadingSpinner, SkeletonLoader } from "@/components/loading-page"
import { PageLoadingWrapper } from "@/components/page-loading-wrapper"
import { Button } from "@/components/ui/button"

export default function LoadingDemoPage() {
  const [showFullPageLoading, setShowFullPageLoading] = useState(false)
  const [showSpinner, setShowSpinner] = useState(false)

  return (
    <PageLoadingWrapper loadingMessage="Loading demo page...">
      <main className="min-h-screen bg-white p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-3xl font-bold text-slate-800">Loading Components Demo</h1>
            <p className="text-slate-600">Test different loading states for Treez Enterprise</p>
          </div>

          {/* Full Page Loading Demo */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold">Full Page Loading</h2>
            <Button 
              onClick={() => {
                setShowFullPageLoading(true)
                setTimeout(() => setShowFullPageLoading(false), 3000)
              }}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              Show Full Page Loading (3s)
            </Button>
            {showFullPageLoading && (
              <LoadingPage message="Demo loading in progress..." />
            )}
          </section>

          {/* Spinner Demo */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold">Loading Spinners</h2>
            <div className="flex gap-4 items-center">
              <Button 
                onClick={() => {
                  setShowSpinner(true)
                  setTimeout(() => setShowSpinner(false), 2000)
                }}
                variant="outline"
              >
                Toggle Spinner
              </Button>
              {showSpinner && <LoadingSpinner size="lg" />}
            </div>
            <div className="flex gap-4 items-center">
              <span>Small:</span>
              <LoadingSpinner size="sm" />
              <span>Medium:</span>
              <LoadingSpinner size="md" />
              <span>Large:</span>
              <LoadingSpinner size="lg" />
            </div>
          </section>

          {/* Skeleton Demo */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold">Skeleton Loaders</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <SkeletonLoader className="h-12 w-12 rounded-full" />
                <div className="space-y-2">
                  <SkeletonLoader className="h-4 w-48" />
                  <SkeletonLoader className="h-3 w-32" />
                </div>
              </div>
              <div className="space-y-2">
                <SkeletonLoader className="h-4 w-full" />
                <SkeletonLoader className="h-4 w-3/4" />
                <SkeletonLoader className="h-4 w-1/2" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <SkeletonLoader className="h-20 w-full" />
                <SkeletonLoader className="h-20 w-full" />
                <SkeletonLoader className="h-20 w-full" />
              </div>
            </div>
          </section>

          {/* Card with Loading States */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold">Card with Loading States</h2>
            <div className="border rounded-lg p-6 space-y-4">
              <div className="flex items-center gap-3">
                <SkeletonLoader className="h-8 w-8 rounded-full" />
                <SkeletonLoader className="h-6 w-32" />
              </div>
              <SkeletonLoader className="h-4 w-full" />
              <SkeletonLoader className="h-4 w-2/3" />
              <div className="flex gap-2">
                <SkeletonLoader className="h-8 w-20" />
                <SkeletonLoader className="h-8 w-20" />
              </div>
            </div>
          </section>
        </div>
      </main>
    </PageLoadingWrapper>
  )
}
