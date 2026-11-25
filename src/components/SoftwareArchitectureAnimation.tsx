import React, { useEffect, useRef } from 'react'
import lottie, { AnimationItem } from 'lottie-web'

interface SoftwareArchitectureAnimationProps {
  className?: string
  loop?: boolean
  autoplay?: boolean
}

export const SoftwareArchitectureAnimation: React.FC<SoftwareArchitectureAnimationProps> = ({
  className = '',
  loop = true,
  autoplay = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const animRef = useRef<AnimationItem | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Initialize Lottie Web with the downloaded Webflow animation JSON
    try {
      animRef.current = lottie.loadAnimation({
        container: containerRef.current,
        renderer: 'svg',
        loop,
        autoplay,
        path: '/lottie/software-architecture.json',
        rendererSettings: {
          preserveAspectRatio: 'xMidYMid meet',
          progressiveLoad: true,
          className: 'w-full h-full object-contain',
        },
      })
    } catch (e) {
      console.error('Failed to load Lottie animation:', e)
    }

    return () => {
      if (animRef.current) {
        animRef.current.destroy()
        animRef.current = null
      }
    }
  }, [loop, autoplay])

  return (
    <div
      ref={containerRef}
      role="img"
      className={`div-block-231 w-full h-full flex items-center justify-center [&_svg]:w-full [&_svg]:h-full [&_svg]:max-h-full ${className}`}
      data-animation-type="lottie"
      data-src="/lottie/software-architecture.json"
      aria-label="Enterprise Software Architecture 3D Stack"
    />
  )
}

export default SoftwareArchitectureAnimation
