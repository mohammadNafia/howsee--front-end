"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"

const Spline = dynamic(
  () => import("@splinetool/react-spline"),
  { ssr: false }
)

interface SplineWrapperProps {
  scene: string
  className?: string
}

export default function SplineWrapper({ scene, className }: SplineWrapperProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className={`flex h-full w-full items-center justify-center bg-muted ${className || ""}`}>
        <div className="text-muted-foreground">Loading 3D model...</div>
      </div>
    )
  }

  return (
    <div className={`relative h-full w-full ${className || ""}`}>
      <Spline scene={scene} className="h-full w-full" />
    </div>
  )
}
