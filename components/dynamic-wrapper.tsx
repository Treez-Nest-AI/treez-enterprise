"use client"

import dynamic from "next/dynamic"
import { Suspense } from "react"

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
          <div className="h-8 w-8 rounded-full bg-emerald-600" />
          <span className="font-semibold tracking-tight">Treez Enterprise</span>
          <nav className="flex items-center gap-1">
            <div className="h-6 w-16 bg-gray-200 rounded animate-pulse" />
            <div className="h-6 w-16 bg-gray-200 rounded animate-pulse" />
            <div className="h-6 w-16 bg-gray-200 rounded animate-pulse" />
            <div className="h-6 w-16 bg-gray-200 rounded animate-pulse" />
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
        <div className="h-32 bg-gray-100 rounded animate-pulse" />
      </div>
    </footer>
  )
})
