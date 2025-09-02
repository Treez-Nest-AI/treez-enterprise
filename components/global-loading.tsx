"use client"

import { useEffect, useState } from "react"
import { LoadingPage } from "./loading-page"

export function GlobalLoading() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate initial app loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000) // 2 seconds initial load

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <LoadingPage message="Initializing Treez Enterprise..." />
  }

  return null
}
