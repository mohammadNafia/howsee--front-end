"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface VideoTextProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export function VideoText({ children, className, ...props }: VideoTextProps) {
  return (
    <div
      className={cn(
        "relative inline-block bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent bg-[length:200%_auto] animate-[shiny-button_3s_linear_infinite]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

