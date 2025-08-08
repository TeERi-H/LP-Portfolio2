'use client'

import { useEffect } from 'react'

// Simplified analytics without external dependencies
function initializeBasicAnalytics() {
  if (typeof window === 'undefined') return

  // Basic Google Analytics setup
  const GA_ID = process.env.NEXT_PUBLIC_GA_ID
  if (GA_ID) {
    const script = document.createElement('script')
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
    script.async = true
    document.head.appendChild(script)

    ;(window as any).dataLayer = (window as any).dataLayer || []
    function gtag(...args: any[]) {
      ;(window as any).dataLayer.push(args)
    }

    gtag('js', new Date())
    gtag('config', GA_ID, {
      anonymize_ip: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    })
  }
}

export function ClientAnalytics() {
  useEffect(() => {
    // Initialize basic analytics
    initializeBasicAnalytics()

    // Web Vitals tracking
    const trackWebVitals = async () => {
      try {
        const webVitals = await import('web-vitals')
        
        webVitals.getCLS((metric) => {
          console.log('CLS:', metric.value)
        })
        
        webVitals.getFID((metric) => {
          console.log('FID:', metric.value)
        })
        
        webVitals.getFCP((metric) => {
          console.log('FCP:', metric.value)
        })
        
        webVitals.getLCP((metric) => {
          console.log('LCP:', metric.value)
        })
      } catch (error) {
        console.log('Web Vitals not available')
      }
    }

    trackWebVitals()
  }, [])

  return null
}