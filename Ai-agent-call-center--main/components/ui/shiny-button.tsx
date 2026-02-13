"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface ShinyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
}

export function ShinyButton({ children, className, ...props }: ShinyButtonProps) {
  return (
    <button
      className={cn(
        "group relative inline-flex items-center justify-center overflow-hidden rounded-lg bg-gradient-to-r from-primary via-primary to-primary-600 px-8 py-3 font-semibold text-white transition-all duration-300",
        "before:absolute before:inset-0 before:rounded-lg before:bg-gradient-to-r before:from-white/0 before:via-white/30 before:to-white/0 before:opacity-0 before:transition-opacity before:duration-500",
        "hover:before:opacity-100 hover:before:animate-[shimmer_2s_linear_infinite]",
        "hover:scale-105 hover:shadow-[0_0_30px_rgba(1,153,102,0.5)] hover:shadow-primary/50",
        "active:scale-100",
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        className
      )}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  )
}

