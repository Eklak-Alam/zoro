'use client'

import { useEffect } from 'react'

export default function LenisSmoothScroll({ children }) {
  useEffect(() => {
    const initSmoothScroll = async () => {
      try {
        // Dynamically import Lenis and GSAP
        const Lenis = (await import('lenis')).default
        const gsapModule = await import('gsap')
        const ScrollTriggerModule = await import('gsap/ScrollTrigger')
        
        const gsap = gsapModule.gsap || gsapModule.default
        const ScrollTrigger = ScrollTriggerModule.ScrollTrigger || ScrollTriggerModule.default
        
        // Register ScrollTrigger plugin
        if (gsap && ScrollTrigger) {
          gsap.registerPlugin(ScrollTrigger)
        }

        // Initialize Lenis
        const lenis = new Lenis({
          duration: 1.4,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          smoothTouch: true,
          touchMultiplier: 1.2,
          wheelMultiplier: 1.1,
        })

        // Store lenis in window for GSAP access
        window.lenis = lenis

        // Sync with GSAP ScrollTrigger if available
        if (ScrollTrigger) {
          lenis.on('scroll', ScrollTrigger.update)

          gsap.ticker.add((time) => {
            lenis.raf(time * 1000)
          })

          gsap.ticker.lagSmoothing(0)
        }

        // Cleanup function
        return () => {
          lenis.destroy()
        }
      } catch (error) {
        console.log('Smooth scroll initialization error:', error)
      }
    }

    initSmoothScroll()
  }, [])

  return (
    <div className="lenis">
      {children}
    </div>
  )
}