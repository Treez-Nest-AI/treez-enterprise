"use client"

import { useEffect, useState } from "react"
import { LoadingPage } from "./loading-page"

interface InitialLoadingProps {
  children: React.ReactNode
  loadingMessage?: string
  minLoadingTime?: number
}

export function InitialLoading({ 
  children, 
  loadingMessage = "Welcome to Treez Enterprise...",
  minLoadingTime = 2500 
}: InitialLoadingProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    // Check if this is the initial page load
    const hasLoadedBefore = sessionStorage.getItem('treez-loaded')
    
    if (hasLoadedBefore) {
      // If already loaded before, skip loading screen
      setIsLoading(false)
      setShowContent(true)
      return
    }

    // First time loading - show loading screen
    const startTime = Date.now()
    
    const timer = setTimeout(() => {
      const elapsed = Date.now() - startTime
      const remainingTime = Math.max(0, minLoadingTime - elapsed)
      
      setTimeout(() => {
        setIsLoading(false)
        // Mark as loaded in session storage
        sessionStorage.setItem('treez-loaded', 'true')
        
        // Small delay before showing content for smooth transition
        setTimeout(() => setShowContent(true), 300)
      }, remainingTime)
    }, 100)

    return () => clearTimeout(timer)
  }, [minLoadingTime])

  if (isLoading) {
    return <LoadingPage message={loadingMessage} />
  }

  return (
    <div className={`transition-all duration-700 ease-out ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
      {children}
    </div>
  )
}
