"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

interface LoadingPageProps {
  message?: string
  showProgress?: boolean
}

export function LoadingPage({ message = "Loading...", showProgress = true }: LoadingPageProps) {
  const [progress, setProgress] = useState(0)
  const [dots, setDots] = useState("")

  useEffect(() => {
    // Animate progress bar
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + Math.random() * 15
      })
    }, 150)

    // Animate loading dots
    const dotsInterval = setInterval(() => {
      setDots(prev => {
        if (prev === "...") return ""
        return prev + "."
      })
    }, 500)

    return () => {
      clearInterval(progressInterval)
      clearInterval(dotsInterval)
    }
  }, [])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-emerald-50" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.1),transparent_50%)]" />
      </div>

      {/* Main Loading Content */}
      <div className="relative z-10 flex flex-col items-center space-y-8 px-4">
        {/* Logo Container */}
        <div className="relative">
          {/* Animated Background Circle */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-emerald-600 animate-pulse-slow scale-110 opacity-20" />
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-500 via-emerald-600 to-emerald-700 animate-spin-slow scale-105 opacity-30" />
          
          {/* Logo */}
          <div className="relative z-10 rounded-full bg-white p-6 shadow-2xl border-4 border-emerald-100">
            <div className="relative">
              <Image
                src="/logo.png"
                alt="Treez Enterprise Logo"
                width={80}
                height={80}
                className="h-16 w-16 sm:h-20 sm:w-20 animate-float"
                priority
              />
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-full bg-emerald-400 opacity-20 animate-pulse blur-sm" />
            </div>
          </div>
        </div>

        {/* Company Name */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 animate-fade-in-up">
            Treez Enterprise
          </h1>
          <p className="text-sm sm:text-base text-slate-600 animate-fade-in-up animation-delay-200">
            Software Development & Real Estate Solutions
          </p>
        </div>

        {/* Loading Message */}
        <div className="text-center space-y-4">
          <p className="text-lg font-medium text-slate-700 animate-fade-in-up animation-delay-400">
            {message}{dots}
          </p>
          
          {/* Progress Bar */}
          {showProgress && (
            <div className="w-64 sm:w-80 space-y-2 animate-fade-in-up animation-delay-600">
              <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>Loading</span>
                <span>{Math.round(Math.min(progress, 100))}%</span>
              </div>
            </div>
          )}
        </div>

        {/* Loading Animation */}
        <div className="flex space-x-2 animate-fade-in-up animation-delay-800">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-3 w-3 rounded-full bg-emerald-500 animate-bounce"
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          ))}
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-emerald-300 rounded-full opacity-30 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
    </div>
  )
}

// Compact loading component for smaller areas
export function LoadingSpinner({ size = "md", className = "" }: { size?: "sm" | "md" | "lg", className?: string }) {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-6 w-6", 
    lg: "h-8 w-8"
  }

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className={`${sizeClasses[size]} border-2 border-emerald-200 border-t-emerald-600 rounded-full animate-spin`} />
    </div>
  )
}

// Skeleton loading component
export function SkeletonLoader({ className = "" }: { className?: string }) {
  return (
    <div className={`animate-pulse bg-slate-200 rounded ${className}`} />
  )
}
