"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface RainbowButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
}

export function RainbowButton({ children, className, ...props }: RainbowButtonProps) {
  // Separate layout classes (like w-full) from button-specific classes
  const layoutClasses = className?.match(/\b(w-full|w-auto|w-\[.*?\])\b/g)?.join(" ") || ""
  const buttonClasses = className?.replace(/\b(w-full|w-auto|w-\[.*?\])\b/g, "").trim() || ""
  
  return (
    <div className={cn("relative inline-block rounded-md p-[2px] bg-gradient-to-r from-white/40 via-white/70 to-white/40 bg-[length:200%_100%] animate-[shimmer_2s_linear_infinite]", layoutClasses)}>
      <button
        className={cn(
          "group relative inline-flex h-10 w-full items-center justify-center rounded-md bg-black px-6 py-2 font-medium text-white transition-all duration-300",
          "before:absolute before:inset-0 before:rounded-md before:bg-gradient-to-r before:from-white/10 before:via-white/30 before:to-white/10 before:opacity-0 before:transition-opacity before:duration-500",
          "hover:before:opacity-100 hover:before:animate-[shimmer_2s_linear_infinite]",
          "hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]",
          "active:scale-100",
          "dark:bg-white dark:text-black",
          buttonClasses
        )}
        {...props}
      >
        <span className="relative z-10">{children}</span>
      </button>
    </div>
  )
}

