"use client"

import { useEffect, useState } from "react"

interface SplineWrapperProps {
  scene: string
  className?: string
}

export default function SplineWrapper({ scene, className }: SplineWrapperProps) {
  const [mounted, setMounted] = useState(false)
  const [SplineComponent, setSplineComponent] = useState<React.ComponentType<any> | null>(null)

  useEffect(() => {
    // Only load on client side
    if (typeof window !== "undefined") {
      setMounted(true)
      // Dynamically import Spline only on client
      import("@splinetool/react-spline")
        .then((mod) => {
          setSplineComponent(() => mod.default)
        })
        .catch((err) => {
          console.error("Failed to load Spline:", err)
        })
    }
  }, [])

  // Don't render Spline during SSR or before component is loaded
  if (!mounted || typeof window === "undefined" || !SplineComponent) {
    return (
      <div className={`flex h-full w-full items-center justify-center bg-muted ${className || ""}`}>
        <div className="text-muted-foreground">Loading 3D model...</div>
      </div>
    )
  }

  return (
    <div className={`relative h-full w-full ${className || ""}`}>
      <SplineComponent scene={scene} className="h-full w-full" />
    </div>
  )
}
