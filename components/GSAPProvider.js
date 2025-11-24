'use client'

import { createContext, useContext, useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const GSAPContext = createContext(null)

export function useGSAP() {
  const context = useContext(GSAPContext)
  if (!context) {
    throw new Error('useGSAP must be used within a GSAPProvider')
  }
  return context
}

export default function GSAPProvider({ children }) {
  const root = useRef(null)

  useEffect(() => {
    // Sync GSAP ScrollTrigger with Lenis
    const syncLenisWithScrollTrigger = () => {
      const lenis = window.lenis
      if (lenis && ScrollTrigger) {
        ScrollTrigger.scrollerProxy('[data-lenis-root]', {
          scrollTop(value) {
            return arguments.length 
              ? lenis.scrollTo(value, { immediate: true })
              : lenis.scroll
          },
          getBoundingClientRect() {
            return {
              top: 0,
              left: 0,
              width: window.innerWidth,
              height: window.innerHeight
            }
          },
          pinType: 'transform'
        })

        lenis.on('scroll', ScrollTrigger.update)

        // Add ScrollTrigger to Lenis's RAF
        gsap.ticker.add((time) => {
          lenis.raf(time * 1000)
        })
        
        gsap.ticker.lagSmoothing(0)
      }
    }

    // Wait for Lenis to be available
    const checkLenis = setInterval(() => {
      if (window.lenis) {
        syncLenisWithScrollTrigger()
        clearInterval(checkLenis)
      }
    }, 100)

    return () => {
      clearInterval(checkLenis)
      // Cleanup ScrollTrigger
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <GSAPContext.Provider value={null}>
      <div ref={root} data-lenis-root>
        {children}
      </div>
    </GSAPContext.Provider>
  )
}