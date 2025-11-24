'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

export default function About() {
  const contentRef = useRef(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      // Smooth animations for all sections
      gsap.utils.toArray('.page-section').forEach((section, index) => {
        gsap.fromTo(section, 
          {
            y: 50,
            opacity: 0,
            rotationX: 5
          },
          {
            y: 0,
            opacity: 1,
            rotationX: 0,
            duration: 1.2,
            ease: "power2.out",
            delay: index * 0.15,
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              end: 'bottom 20%',
              toggleActions: 'play none none reverse'
            }
          }
        )
      })

      // Special animation for hero
      gsap.fromTo('.about-hero', 
        {
          y: 100,
          opacity: 0,
          scale: 0.95
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.5,
          ease: "power3.out"
        }
      )

    }, contentRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={contentRef} className="pt-20">
      {/* Hero Section */}
      <section className="about-hero min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-100">
        <div className="text-center px-6">
          <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6">About Us</h1>
          <p className="text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto">
            Experience the same buttery smooth scrolling on our About page. 
            Every page in your app now has premium scroll effects.
          </p>
        </div>
      </section>

      {/* Content Sections */}
      {[1, 2, 3, 4, 5, 6].map((section) => (
        <section key={section} className="page-section py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Section {section}</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-gray-900">Amazing Feature {section}</h3>
                <p className="text-gray-600 leading-relaxed">
                  This demonstrates that smooth scrolling works perfectly on all pages, not just the homepage. 
                  The buttery scroll effect is consistent throughout your entire application with beautiful animations.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li>• Smooth entrance animations</li>
                  <li>• Buttery scroll effects</li>
                  <li>• Consistent across all pages</li>
                  <li>• Mobile optimized</li>
                </ul>
              </div>
              <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl h-64 flex items-center justify-center">
                <span className="text-gray-700 font-semibold">Visual Content {section}</span>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}