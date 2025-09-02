"use client"

import { useEffect, useState } from "react"
import { LoadingPage } from "./loading-page"

interface PageLoadingWrapperProps {
  children: React.ReactNode
  loadingMessage?: string
  minLoadingTime?: number
}

export function PageLoadingWrapper({ 
  children, 
  loadingMessage = "Preparing your experience...",
  minLoadingTime = 2000 
}: PageLoadingWrapperProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const startTime = Date.now()
    
    // Ensure minimum loading time for better UX
    const timer = setTimeout(() => {
      const elapsed = Date.now() - startTime
      const remainingTime = Math.max(0, minLoadingTime - elapsed)
      
      setTimeout(() => {
        setIsLoading(false)
        // Small delay before showing content for smooth transition
        setTimeout(() => setShowContent(true), 200)
      }, remainingTime)
    }, 100)

    return () => clearTimeout(timer)
  }, [minLoadingTime])

  if (isLoading) {
    return <LoadingPage message={loadingMessage} />
  }

  return (
    <div className={`transition-all duration-500 ease-in-out ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
      {children}
    </div>
  )
}

// Hook for manual loading control
export function usePageLoading() {
  const [isLoading, setIsLoading] = useState(false)
  const [loadingMessage, setLoadingMessage] = useState("Loading...")

  const startLoading = (message?: string) => {
    setLoadingMessage(message || "Loading...")
    setIsLoading(true)
  }

  const stopLoading = () => {
    setIsLoading(false)
  }

  return {
    isLoading,
    loadingMessage,
    startLoading,
    stopLoading
  }
}
