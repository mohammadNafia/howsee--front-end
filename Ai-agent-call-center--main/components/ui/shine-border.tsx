"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface ShineBorderProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  borderWidth?: number
  borderColor?: string
  innerClassName?: string
}

export function ShineBorder({
  children,
  className,
  innerClassName,
  borderWidth = 1,
  borderColor = "rgba(255, 255, 255, 0.1)",
  ...props
}: ShineBorderProps) {
  return (
    <div
      className={cn("relative rounded-lg", className)}
      style={{
        padding: `${borderWidth}px`,
        background: `linear-gradient(90deg, transparent, ${borderColor}, transparent)`,
        backgroundSize: "200% 100%",
        animation: "shine-border 3s linear infinite",
      }}
      {...props}
    >
      <div className={cn("relative rounded-lg bg-background", innerClassName)}>{children}</div>
    </div>
  )
}
