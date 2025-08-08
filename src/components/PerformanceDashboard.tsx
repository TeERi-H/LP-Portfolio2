'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Activity, Zap, Eye, Clock, TrendingUp } from 'lucide-react'

interface WebVitalsMetrics {
  fcp?: number
  lcp?: number
  fid?: number
  cls?: number
  ttfb?: number
}

interface PerformanceMetrics {
  webVitals: WebVitalsMetrics
  resourceTiming: PerformanceResourceTiming[]
  navigationTiming: PerformanceNavigationTiming | null
  memoryUsage: any
  networkInfo: any
}

export function PerformanceDashboard() {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    webVitals: {},
    resourceTiming: [],
    navigationTiming: null,
    memoryUsage: null,
    networkInfo: null
  })
  
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Show dashboard only in development or when ?debug=performance is in URL
    const showDashboard = process.env.NODE_ENV === 'development' || 
      new URLSearchParams(window.location.search).has('debug') && 
      new URLSearchParams(window.location.search).get('debug') === 'performance'
    
    setIsVisible(showDashboard)

    if (!showDashboard) return

    // Load web-vitals dynamically
    import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
      getCLS((metric) => {
        setMetrics(prev => ({
          ...prev,
          webVitals: { ...prev.webVitals, cls: metric.value }
        }))
      })

      getFID((metric) => {
        setMetrics(prev => ({
          ...prev,
          webVitals: { ...prev.webVitals, fid: metric.value }
        }))
      })

      getFCP((metric) => {
        setMetrics(prev => ({
          ...prev,
          webVitals: { ...prev.webVitals, fcp: metric.value }
        }))
      })

      getLCP((metric) => {
        setMetrics(prev => ({
          ...prev,
          webVitals: { ...prev.webVitals, lcp: metric.value }
        }))
      })

      getTTFB((metric) => {
        setMetrics(prev => ({
          ...prev,
          webVitals: { ...prev.webVitals, ttfb: metric.value }
        }))
      })
    })

    // Collect other performance metrics
    if ('performance' in window) {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming
      const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[]
      
      setMetrics(prev => ({
        ...prev,
        navigationTiming: navigation,
        resourceTiming: resources
      }))

      // Memory usage (Chrome only)
      if ('memory' in performance) {
        setMetrics(prev => ({
          ...prev,
          memoryUsage: (performance as any).memory
        }))
      }

      // Network information
      if ('connection' in navigator) {
        setMetrics(prev => ({
          ...prev,
          networkInfo: (navigator as any).connection
        }))
      }
    }
  }, [])

  if (!isVisible) return null

  const getScoreColor = (score: number, thresholds: { good: number; needs_improvement: number }) => {
    if (score <= thresholds.good) return 'bg-green-500'
    if (score <= thresholds.needs_improvement) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  const getScoreBadge = (score: number, thresholds: { good: number; needs_improvement: number }) => {
    if (score <= thresholds.good) return <Badge className="bg-green-500">Good</Badge>
    if (score <= thresholds.needs_improvement) return <Badge className="bg-yellow-500">Needs Improvement</Badge>
    return <Badge className="bg-red-500">Poor</Badge>
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 w-96 max-h-[80vh] overflow-y-auto">
      <Card className="bg-white/95 backdrop-blur-sm shadow-2xl border border-gray-200">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Activity className="w-5 h-5 text-blue-600" />
            Performance Dashboard
          </CardTitle>
          <CardDescription className="text-sm text-gray-600">
            Real-time performance metrics
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Core Web Vitals */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-500" />
              Core Web Vitals
            </h3>
            
            {/* LCP - Largest Contentful Paint */}
            {metrics.webVitals.lcp && (
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-medium">LCP</span>
                  {getScoreBadge(metrics.webVitals.lcp, { good: 2500, needs_improvement: 4000 })}
                </div>
                <div className="flex justify-between text-xs text-gray-600">
                  <span>Largest Contentful Paint</span>
                  <span>{Math.round(metrics.webVitals.lcp)}ms</span>
                </div>
                <Progress 
                  value={Math.min((metrics.webVitals.lcp / 4000) * 100, 100)} 
                  className="h-2"
                />
              </div>
            )}

            {/* FID - First Input Delay */}
            {metrics.webVitals.fid && (
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-medium">FID</span>
                  {getScoreBadge(metrics.webVitals.fid, { good: 100, needs_improvement: 300 })}
                </div>
                <div className="flex justify-between text-xs text-gray-600">
                  <span>First Input Delay</span>
                  <span>{Math.round(metrics.webVitals.fid)}ms</span>
                </div>
                <Progress 
                  value={Math.min((metrics.webVitals.fid / 300) * 100, 100)} 
                  className="h-2"
                />
              </div>
            )}

            {/* CLS - Cumulative Layout Shift */}
            {metrics.webVitals.cls !== undefined && (
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-medium">CLS</span>
                  {getScoreBadge(metrics.webVitals.cls, { good: 0.1, needs_improvement: 0.25 })}
                </div>
                <div className="flex justify-between text-xs text-gray-600">
                  <span>Cumulative Layout Shift</span>
                  <span>{metrics.webVitals.cls.toFixed(3)}</span>
                </div>
                <Progress 
                  value={Math.min((metrics.webVitals.cls / 0.25) * 100, 100)} 
                  className="h-2"
                />
              </div>
            )}

            {/* FCP - First Contentful Paint */}
            {metrics.webVitals.fcp && (
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-medium">FCP</span>
                  {getScoreBadge(metrics.webVitals.fcp, { good: 1800, needs_improvement: 3000 })}
                </div>
                <div className="flex justify-between text-xs text-gray-600">
                  <span>First Contentful Paint</span>
                  <span>{Math.round(metrics.webVitals.fcp)}ms</span>
                </div>
                <Progress 
                  value={Math.min((metrics.webVitals.fcp / 3000) * 100, 100)} 
                  className="h-2"
                />
              </div>
            )}
          </div>

          {/* Navigation Timing */}
          {metrics.navigationTiming && (
            <div className="space-y-3">
              <h3 className="font-semibold text-sm flex items-center gap-2">
                <Clock className="w-4 h-4 text-green-500" />
                Navigation Timing
              </h3>
              
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="space-y-1">
                  <span className="text-gray-600">DNS Lookup</span>
                  <span className="font-mono">
                    {Math.round(metrics.navigationTiming.domainLookupEnd - metrics.navigationTiming.domainLookupStart)}ms
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="text-gray-600">TCP Connect</span>
                  <span className="font-mono">
                    {Math.round(metrics.navigationTiming.connectEnd - metrics.navigationTiming.connectStart)}ms
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="text-gray-600">Server Response</span>
                  <span className="font-mono">
                    {Math.round(metrics.navigationTiming.responseEnd - metrics.navigationTiming.requestStart)}ms
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="text-gray-600">DOM Ready</span>
                  <span className="font-mono">
                    {Math.round(metrics.navigationTiming.domContentLoadedEventEnd - metrics.navigationTiming.navigationStart)}ms
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Memory Usage (Chrome only) */}
          {metrics.memoryUsage && (
            <div className="space-y-2">
              <h3 className="font-semibold text-sm flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-purple-500" />
                Memory Usage
              </h3>
              
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">Used JS Heap</span>
                  <span className="font-mono">
                    {Math.round(metrics.memoryUsage.usedJSHeapSize / 1024 / 1024)}MB
                  </span>
                </div>
                <Progress 
                  value={(metrics.memoryUsage.usedJSHeapSize / metrics.memoryUsage.totalJSHeapSize) * 100} 
                  className="h-2"
                />
                <div className="text-xs text-gray-600">
                  Total: {Math.round(metrics.memoryUsage.totalJSHeapSize / 1024 / 1024)}MB
                </div>
              </div>
            </div>
          )}

          {/* Network Information */}
          {metrics.networkInfo && (
            <div className="space-y-2">
              <h3 className="font-semibold text-sm flex items-center gap-2">
                <Eye className="w-4 h-4 text-blue-500" />
                Network Info
              </h3>
              
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-gray-600 block">Connection Type</span>
                  <span className="font-medium">{metrics.networkInfo.effectiveType || 'Unknown'}</span>
                </div>
                <div>
                  <span className="text-gray-600 block">Downlink</span>
                  <span className="font-medium">{metrics.networkInfo.downlink || 0} Mbps</span>
                </div>
              </div>
            </div>
          )}

          {/* Resource Count */}
          <div className="pt-2 border-t border-gray-200">
            <div className="flex justify-between text-xs text-gray-600">
              <span>Resources Loaded</span>
              <span className="font-medium">{metrics.resourceTiming.length}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Helper components
const Card = ({ children, className, ...props }: any) => (
  <div className={`rounded-lg border ${className}`} {...props}>
    {children}
  </div>
)

const CardHeader = ({ children, className, ...props }: any) => (
  <div className={`p-4 ${className}`} {...props}>
    {children}
  </div>
)

const CardTitle = ({ children, className, ...props }: any) => (
  <h3 className={`font-semibold leading-none tracking-tight ${className}`} {...props}>
    {children}
  </h3>
)

const CardDescription = ({ children, className, ...props }: any) => (
  <p className={`text-muted-foreground ${className}`} {...props}>
    {children}
  </p>
)

const CardContent = ({ children, className, ...props }: any) => (
  <div className={`p-4 pt-0 ${className}`} {...props}>
    {children}
  </div>
)

const Badge = ({ children, className, ...props }: any) => (
  <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium text-white ${className}`} {...props}>
    {children}
  </span>
)

const Progress = ({ value, className, ...props }: any) => (
  <div className={`bg-gray-200 rounded-full ${className}`} {...props}>
    <div 
      className="bg-blue-500 rounded-full transition-all duration-300 ease-out"
      style={{ width: `${Math.min(Math.max(value, 0), 100)}%` }}
    />
  </div>
)