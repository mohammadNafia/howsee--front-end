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
        "group relative inline-flex h-11 items-center justify-center overflow-hidden rounded-md bg-gradient-to-r from-gray-900 to-black px-8 py-2 font-medium text-white transition-all duration-300",
        "before:absolute before:inset-0 before:rounded-md before:bg-gradient-to-r before:from-white/20 before:via-white/40 before:to-white/20 before:opacity-0 before:transition-opacity before:duration-500",
        "hover:before:opacity-100 hover:before:animate-[shimmer_2s_linear_infinite]",
        "hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-white/20",
        "active:scale-100",
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100",
        "dark:from-gray-100 dark:to-white dark:text-black",
        className
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </button>
  )
}

