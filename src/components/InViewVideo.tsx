import React, { useEffect, useRef } from 'react'

type InViewVideoProps = {
  src: string
  poster?: string
  className?: string
  /** Hero may use metadata. Every other video stays none until it is on screen. */
  preload?: 'none' | 'metadata'
  /** Wait for the window load event so the file does not compete with first paint. */
  afterLoad?: boolean
}

export const InViewVideo = React.forwardRef<HTMLVideoElement, InViewVideoProps>(
  function InViewVideo({ src, poster, className, preload = 'none', afterLoad = false }, forwardedRef) {
    const localRef = useRef<HTMLVideoElement | null>(null)

    const setRefs = (node: HTMLVideoElement | null) => {
      localRef.current = node
      if (typeof forwardedRef === 'function') forwardedRef(node)
      else if (forwardedRef) forwardedRef.current = node
    }

    useEffect(() => {
      const el = localRef.current
      if (!el) return
      let cancelled = false

      const attach = () => {
        if (cancelled || !el.isConnected) return
        if (el.getAttribute('src') !== src) el.src = src
        el.play().catch(() => {
          // Autoplay can still be rejected; the poster remains visible.
        })
      }

      const onIntersect: IntersectionObserverCallback = (entries) => {
        const visible = entries.some(
          (entry) =>
            entry.isIntersecting && entry.boundingClientRect.top < window.innerHeight - 8,
        )
        if (!visible) {
          el.pause()
          return
        }
        if (afterLoad && document.readyState !== 'complete') {
          window.addEventListener('load', attach, { once: true })
        } else {
          attach()
        }
      }

      const observer = new IntersectionObserver(onIntersect, { threshold: 0.01 })
      observer.observe(el)
      return () => {
        cancelled = true
        observer.disconnect()
        window.removeEventListener('load', attach)
      }
    }, [src, afterLoad])

    return (
      <video
        ref={setRefs}
        poster={poster}
        preload={preload}
        muted
        loop
        playsInline
        className={className}
      />
    )
  },
)
