"use client"

import dynamic from "next/dynamic"
import { Suspense } from "react"
import { LoadingSpinner, SkeletonLoader } from "./loading-page"

interface DynamicWrapperProps {
  children: React.ReactNode
  fallback?: React.ReactNode
}

export function DynamicWrapper({ children, fallback = null }: DynamicWrapperProps) {
  return (
    <Suspense fallback={fallback}>
      {children}
    </Suspense>
  )
}

// Dynamic imports for components that might cause hydration issues
export const DynamicNavbar = dynamic(() => import("./site-navbar").then(mod => ({ default: mod.SiteNavbar })), {
  ssr: false,
  loading: () => (
    <header className="w-full border-b bg-white/80 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-emerald-600 animate-pulse" />
            <span className="font-semibold tracking-tight text-slate-800">Treez Enterprise</span>
          </div>
          <nav className="flex items-center gap-4">
            <SkeletonLoader className="h-6 w-16" />
            <SkeletonLoader className="h-6 w-16" />
            <SkeletonLoader className="h-6 w-16" />
            <SkeletonLoader className="h-6 w-16" />
          </nav>
        </div>
      </div>
    </header>
  )
})

export const DynamicFooter = dynamic(() => import("./site-footer").then(mod => ({ default: mod.SiteFooter })), {
  ssr: false,
  loading: () => (
    <footer className="w-full border-t bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="space-y-4">
          <SkeletonLoader className="h-8 w-48" />
          <SkeletonLoader className="h-4 w-96" />
          <div className="flex gap-4 mt-6">
            <SkeletonLoader className="h-10 w-24" />
            <SkeletonLoader className="h-10 w-24" />
            <SkeletonLoader className="h-10 w-24" />
          </div>
        </div>
      </div>
    </footer>
  )
})
