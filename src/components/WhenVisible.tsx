import React, { useEffect, useRef, useState } from 'react'

/**
 * Mounts children only once they enter the viewport.
 * Below-fold sections stay out of the initial JS and image waterfall.
 */
export function WhenVisible({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || show) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some(
          (entry) =>
            entry.isIntersecting && entry.boundingClientRect.top < window.innerHeight - 8,
        )
        if (visible) {
          setShow(true)
          observer.disconnect()
        }
      },
      { threshold: 0.01 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [show])

  return (
    <div ref={ref} className={show ? undefined : 'min-h-6'}>
      {show ? children : null}
    </div>
  )
}
