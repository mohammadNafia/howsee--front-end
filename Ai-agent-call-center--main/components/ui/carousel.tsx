"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface CarouselProps {
  children: React.ReactNode
  className?: string
  autoplay?: boolean
  interval?: number
  indicators?: boolean
}

export function Carousel({ children, className, autoplay = true, interval = 6000, indicators = true }: CarouselProps) {
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const [isHovered, setIsHovered] = React.useState(false)
  const childrenArray = React.Children.toArray(children)
  const totalItems = childrenArray.length

  const goToPrevious = React.useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? totalItems - 1 : prev - 1))
  }, [totalItems])

  const goToNext = React.useCallback(() => {
    setCurrentIndex((prev) => (prev === totalItems - 1 ? 0 : prev + 1))
  }, [totalItems])

  React.useEffect(() => {
    if (!autoplay || totalItems <= 1) return
    const id = window.setInterval(() => {
      if (!isHovered) {
        goToNext()
      }
    }, interval)
    return () => window.clearInterval(id)
  }, [autoplay, goToNext, interval, isHovered, totalItems])

  return (
    <div
      className={cn("relative w-full", className)}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
    >
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-black/20 shadow-2xl">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ 
            transform: `translateX(-${currentIndex * 100}%)`,
            transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        >
          {childrenArray.map((child, index) => (
            <div key={index} className="min-w-full">
              {child}
            </div>
          ))}
        </div>
      </div>
      {totalItems > 1 && (
        <>
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background"
            onClick={goToPrevious}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background"
            onClick={goToNext}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </>
      )}
      {indicators && totalItems > 1 && (
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
          {childrenArray.map((_, indicatorIndex) => (
            <button
              key={`indicator-${indicatorIndex}`}
              onClick={() => setCurrentIndex(indicatorIndex)}
              className={cn(
                "h-2.5 rounded-full transition-all",
                indicatorIndex === currentIndex ? "w-10 bg-white" : "w-2 bg-white/40"
              )}
              aria-label={`Go to slide ${indicatorIndex + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
