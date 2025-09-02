import { LoadingSpinner } from "@/components/loading-page"

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center space-y-4">
        <LoadingSpinner size="lg" />
        <p className="text-slate-600">Loading page...</p>
      </div>
    </div>
  )
}
